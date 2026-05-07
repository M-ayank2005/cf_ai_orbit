import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { Message } from 'shared'
import { Orbit, User } from 'lucide-react'

export function MessageItem({ message }: { message: Message }) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-4 p-4 rounded-2xl ${isUser ? '' : 'bg-white/[0.02] border border-white/[0.05]'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${isUser ? 'bg-gradient-to-br from-gray-700 to-gray-900' : 'bg-gradient-to-br from-indigo-500 to-purple-600'}`}>
        {isUser ? <User className="w-5 h-5 text-gray-300" /> : <Orbit className="w-5 h-5 text-white" />}
      </div>
      <div className="flex-1 min-w-0 prose prose-invert max-w-none">
        <ReactMarkdown
          components={{
            code({node, inline, className, children, ...props}: any) {
              const match = /language-(\w+)/.exec(className || '')
              return !inline && match ? (
                <div className="relative group rounded-xl overflow-hidden my-4 border border-white/10">
                  <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10 text-xs text-gray-400 font-mono">
                    <span>{match[1]}</span>
                    <button 
                      onClick={() => navigator.clipboard.writeText(String(children))}
                      className="hover:text-white transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                  <SyntaxHighlighter
                    {...props}
                    children={String(children).replace(/\n$/, '')}
                    style={vscDarkPlus as any}
                    language={match[1]}
                    PreTag="div"
                    customStyle={{ margin: 0, padding: '1rem', background: '#0a0a0a' }}
                  />
                </div>
              ) : (
                <code {...props} className="bg-white/10 px-1.5 py-0.5 rounded-md text-sm font-mono text-indigo-300">
                  {children}
                </code>
              )
            }
          }}
        >
          {message.content}
        </ReactMarkdown>
      </div>
    </div>
  )
}
