import { DurableObject } from "cloudflare:workers";
import { Message } from "shared";
import { SYSTEM_PROMPT, TOOLS } from "ai/prompts";

export class ChatSession extends DurableObject {
  sessions: Map<WebSocket, any>;
  env: any;
  messages: Message[];

  constructor(state: DurableObjectState, env: any) {
    super(state, env);
    this.env = env;
    this.sessions = new Map();
    this.messages = [];
    
    // We would normally load messages from state.storage here
    // state.blockConcurrencyWhile(async () => {
    //   this.messages = await state.storage.get("messages") || [];
    // });
  }

  async fetch(request: Request) {
    const upgradeHeader = request.headers.get("Upgrade");
    if (!upgradeHeader || upgradeHeader !== "websocket") {
      return new Response("Expected Upgrade: websocket", { status: 426 });
    }

    const [client, server] = Object.values(new WebSocketPair());

    this.ctx.acceptWebSocket(server);
    this.sessions.set(server, {});

    // Send initial history
    server.send(JSON.stringify({ type: "history", data: this.messages }));

    return new Response(null, {
      status: 101,
      webSocket: client,
    });
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer) {
    try {
      const data = JSON.parse(message as string);
      
      if (data.type === "chat") {
        const userMessage: Message = {
          id: crypto.randomUUID(),
          role: "user",
          content: data.content,
          timestamp: Date.now()
        };
        
        this.messages.push(userMessage);
        
        // Broadcast user message to all connected clients
        this.broadcast({ type: "message", data: userMessage });

        // Trigger AI response stream
        await this.handleAIResponse(ws);
      }
    } catch (e) {
      console.error(e);
      ws.send(JSON.stringify({ type: "error", data: "Invalid message format" }));
    }
  }

  async handleAIResponse(ws: WebSocket) {
    try {
      const ai = this.env.AI;
      const history = this.messages.map(m => ({ role: m.role, content: m.content }));
      
      const stream = await ai.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...history
        ],
        stream: true,
        // tools: TOOLS // Note: we can add tools if using standard format, but native CF AI tools might have a specific schema or we do a text-based tool execution loop.
      });

      const assistantMessageId = crypto.randomUUID();
      let assistantContent = "";

      ws.send(JSON.stringify({
        type: "stream_start",
        data: { id: assistantMessageId, role: "assistant", timestamp: Date.now() }
      }));

      // In a real implementation, we parse the SSE from the AI stream
      for await (const chunk of stream) {
        if (chunk && chunk.response) {
          assistantContent += chunk.response;
          ws.send(JSON.stringify({ type: "stream_chunk", data: { id: assistantMessageId, text: chunk.response } }));
        }
      }

      const assistantMessage: Message = {
        id: assistantMessageId,
        role: "assistant",
        content: assistantContent,
        timestamp: Date.now()
      };
      
      this.messages.push(assistantMessage);
      ws.send(JSON.stringify({ type: "stream_end", data: { id: assistantMessageId } }));
      
      // Save state
      await this.ctx.storage.put("messages", this.messages);
      
    } catch (e: any) {
      console.error(e);
      ws.send(JSON.stringify({ type: "error", data: e.message || "AI Error" }));
    }
  }

  webSocketClose(ws: WebSocket, code: number, reason: string, wasClean: boolean) {
    this.sessions.delete(ws);
  }

  broadcast(message: any) {
    const msg = JSON.stringify(message);
    for (const [ws] of this.sessions) {
      ws.send(msg);
    }
  }
}
