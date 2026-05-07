import { motion } from 'framer-motion'
import { Orbit, ArrowRight, Brain, Code, Workflow, Shield, Zap, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-indigo-500/30 overflow-hidden font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full border-b border-white/5 bg-black/50 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Orbit className="w-6 h-6 text-indigo-500" />
            <span className="font-semibold text-lg tracking-tight">Orbit</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
            <Link to="/chat" className="bg-white text-black px-4 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors flex items-center gap-2">
              Launch App <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-indigo-400 mb-8">
            <Sparkles className="w-4 h-4" />
            <span>Llama 3.3 70B Powered</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent max-w-4xl">
            Intelligence at the <br /> edge of the network.
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A futuristic AI productivity and developer assistant built entirely on Cloudflare's global edge network. Experience zero-latency thinking.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/chat" className="bg-indigo-600 text-white px-8 py-4 rounded-full font-medium hover:bg-indigo-700 transition-all shadow-[0_0_40px_rgba(79,70,229,0.4)] flex items-center gap-2 text-lg">
              Start Chatting <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="bg-white/5 border border-white/10 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors text-lg">
              View Source
            </a>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Supercharged capabilities</h2>
          <p className="text-gray-400">Everything you need to build, create, and manage faster.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Brain, title: "Persistent Memory", desc: "Orbit remembers your preferences and past conversations using Cloudflare D1 and Durable Objects." },
            { icon: Code, title: "Code Analysis", desc: "Paste any code. Orbit will analyze, refactor, and explain it with deep semantic understanding." },
            { icon: Workflow, title: "Agentic Tools", desc: "Equipped with live tools like Weather, Time, Web Summarizer, and more." },
            { icon: Zap, title: "Edge Streaming", desc: "Responses are streamed globally from the edge with sub-millisecond latency." },
            { icon: Shield, title: "Private & Secure", desc: "Your data is stored securely in your own Cloudflare account with enterprise-grade encryption." },
            { icon: Orbit, title: "Vector Search", desc: "Find exact moments from past chats using Cloudflare Vectorize embeddings." },
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Orbit className="w-5 h-5" />
            <span>© 2026 cf_ai_orbit. Built for Cloudflare SDE Internship.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
