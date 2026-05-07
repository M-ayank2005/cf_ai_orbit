import { Orbit, Plus, MessageSquare, Settings } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppStore } from '../store'

export function Sidebar() {
  const { sessions, activeSessionId, setActiveSessionId } = useAppStore()

  return (
    <div className="w-64 flex-shrink-0 flex flex-col bg-[#050505] border-r border-white/5">
      <div className="h-16 flex items-center px-4 justify-between border-b border-white/5">
        <Link to="/" className="flex items-center gap-2">
          <Orbit className="w-6 h-6 text-indigo-500" />
          <span className="font-semibold tracking-tight">Orbit</span>
        </Link>
      </div>

      <div className="p-3 border-b border-white/5">
        <button 
          onClick={() => setActiveSessionId(crypto.randomUUID())}
          className="w-full flex items-center gap-2 px-3 py-2 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 rounded-lg transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-hide">
        <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
          Recent Chats
        </div>
        {sessions.length === 0 ? (
          <div className="px-3 py-2 text-sm text-gray-500">No recent chats.</div>
        ) : (
          sessions.map(session => (
            <button
              key={session.id}
              onClick={() => setActiveSessionId(session.id)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left transition-colors truncate ${
                activeSessionId === session.id 
                  ? 'bg-white/10 text-white' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
              }`}
            >
              <MessageSquare className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{session.title}</span>
            </button>
          ))
        )}
      </div>

      <div className="p-3 border-t border-white/5">
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-400 hover:bg-white/5 hover:text-gray-200 transition-colors">
          <Settings className="w-4 h-4" />
          Settings
        </button>
      </div>
    </div>
  )
}
