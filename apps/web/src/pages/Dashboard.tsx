import { useEffect } from 'react'
import { Sidebar } from '../components/Sidebar'
import { ChatArea } from '../components/ChatArea'
import { useAppStore } from '../store'

export default function Dashboard() {
  const { activeSessionId, setActiveSessionId } = useAppStore()

  // On mount, if no active session, create one
  useEffect(() => {
    if (!activeSessionId) {
      // In a real app we'd fetch from API
      // fetch('/sessions', { method: 'POST' }).then(res => res.json()).then(data => setActiveSessionId(data.id))
      setActiveSessionId(crypto.randomUUID())
    }
  }, [activeSessionId, setActiveSessionId])

  return (
    <div className="flex h-screen bg-[#0A0A0A] text-white overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col relative border-l border-white/5">
        <ChatArea />
      </div>
    </div>
  )
}
