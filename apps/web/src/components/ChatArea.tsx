import { useState, useRef, useEffect } from 'react'
import { Send, Mic, Paperclip, Loader2 } from 'lucide-react'
import { useAppStore } from '../store'
import { MessageItem } from './MessageItem'

export function ChatArea() {
  const { messages, addMessage, isStreaming, setStreaming } = useAppStore()
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isStreaming])

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return
    
    const userMsg = {
      id: crypto.randomUUID(),
      role: 'user' as const,
      content: input,
      timestamp: Date.now()
    }
    addMessage(userMsg)
    setInput('')
    setStreaming(true)

    // Simulate AI response stream locally if we don't have WebSocket hooked up
    setTimeout(() => {
      const aiMsgId = crypto.randomUUID()
      let content = ''
      const fullContent = 'I am Orbit, running locally. Connecting to Cloudflare Workers is pending in local mock mode. How can I assist you with your code today?'
      
      const interval = setInterval(() => {
        if (content.length >= fullContent.length) {
          clearInterval(interval)
          setStreaming(false)
          return
        }
        content += fullContent.charAt(content.length)
        useAppStore.setState(state => {
          const exists = state.messages.find(m => m.id === aiMsgId)
          if (!exists) {
            return { messages: [...state.messages, { id: aiMsgId, role: 'assistant', content, timestamp: Date.now() }] }
          }
          return {
            messages: state.messages.map(m => m.id === aiMsgId ? { ...m, content } : m)
          }
        })
      }, 30)
    }, 500)
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0A0A0A] relative">
      <div className="absolute top-0 w-full h-16 bg-gradient-to-b from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
      
      <div className="flex-1 overflow-y-auto px-4 md:px-24 pt-16 pb-32">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-3xl bg-indigo-500/10 flex items-center justify-center mb-6">
              <img src="/vite.svg" alt="Orbit" className="w-8 h-8 opacity-80" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">How can I help you today?</h2>
            <p className="text-gray-400">
              I can analyze code, summarize web pages, recall previous memories, or just chat.
            </p>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map(msg => (
              <MessageItem key={msg.id} message={msg} />
            ))}
            {isStreaming && (
              <div className="flex items-center gap-2 text-gray-500 text-sm p-4">
                <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                <span>Orbit is thinking...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="absolute bottom-0 w-full bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] to-transparent pt-10 pb-6 px-4 md:px-24">
        <div className="max-w-3xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
          <div className="relative flex items-end gap-2 bg-[#1A1A1A] border border-white/10 rounded-2xl p-2 shadow-2xl focus-within:border-indigo-500/50 transition-colors">
            <button className="p-3 text-gray-400 hover:text-white transition-colors rounded-xl hover:bg-white/5">
              <Paperclip className="w-5 h-5" />
            </button>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSend()
                }
              }}
              placeholder="Ask Orbit anything..."
              className="flex-1 max-h-48 min-h-[44px] bg-transparent resize-none outline-none py-3 text-sm"
              rows={1}
            />
            <button className="p-3 text-gray-400 hover:text-white transition-colors rounded-xl hover:bg-white/5">
              <Mic className="w-5 h-5" />
            </button>
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isStreaming}
              className="p-3 bg-white text-black hover:bg-gray-200 disabled:opacity-50 disabled:hover:bg-white transition-colors rounded-xl flex items-center justify-center"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <div className="text-center mt-2 text-xs text-gray-500">
            Orbit can make mistakes. Consider verifying important information.
          </div>
        </div>
      </div>
    </div>
  )
}
