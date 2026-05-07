import { Hono } from 'hono';
import { cors } from 'hono/cors';

type Bindings = {
  AI: any;
  DB: D1Database;
  VECTORIZE: VectorizeIndex;
  CHAT_SESSION: DurableObjectNamespace;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use('*', cors());

app.get('/', (c) => c.text('Orbit AI API is running'));

// Endpoint to start/connect to a chat session
app.get('/chat/:id', async (c) => {
  const id = c.req.param('id');
  const upgradeHeader = c.req.header('Upgrade');
  
  if (upgradeHeader !== 'websocket') {
    return c.text('Expected Upgrade: websocket', 426);
  }

  // Use Durable Objects for the session
  const doId = c.env.CHAT_SESSION.idFromName(id);
  const stub = c.env.CHAT_SESSION.get(doId);
  
  return stub.fetch(c.req.raw);
});

// Endpoint to list past sessions from D1
app.get('/sessions', async (c) => {
  try {
    const { results } = await c.env.DB.prepare('SELECT * FROM sessions ORDER BY updated_at DESC LIMIT 50').all();
    return c.json({ sessions: results });
  } catch (e: any) {
    return c.json({ error: e.message }, 500);
  }
});

// Create new session
app.post('/sessions', async (c) => {
  try {
    const id = crypto.randomUUID();
    const title = "New Conversation";
    await c.env.DB.prepare('INSERT INTO sessions (id, title) VALUES (?, ?)')
      .bind(id, title)
      .run();
    return c.json({ id, title });
  } catch (e: any) {
    return c.json({ error: e.message }, 500);
  }
});

export default {
  fetch: app.fetch,
};

// Export Durable Object class
export { ChatSession } from './ChatSession';
