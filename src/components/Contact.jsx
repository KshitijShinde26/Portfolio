import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Phone, Mail, Code } from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 1800);
  };

  return (
    <section id="contact" className="relative py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Section Title */}
      <div className="text-left mb-16">
        <h2 className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span>//</span> 06. Gateway Connection
        </h2>
        <h3 className="text-3xl sm:text-4xl font-bold text-white">
          Get In Touch
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
        
        {/* Left Side: Contact details & links (5 cols) */}
        <div className="lg:col-span-5 text-left space-y-8">
          <div>
            <h4 className="text-lg font-bold text-white mb-3">Let's build together.</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              I am seeking internship opportunities to design smart full-stack features and machine learning integrations. 
              Let's connect if you need an engineer who values scalable code architectures and clean database structures.
            </p>
          </div>

          {/* Verification Indicators */}
          <div className="space-y-4">
            <a 
              href="mailto:kshitij26gs@gmail.com" 
              className="interactive flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:border-white/10 hover:bg-white/[0.03] transition duration-300 group"
            >
              <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 group-hover:scale-105 transition">
                <Mail className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-500 font-mono block">EMAIL GATEWAY</span>
                <span className="text-sm font-semibold text-gray-200">kshitij26gs@gmail.com</span>
              </div>
            </a>

            <a 
              href="tel:+917014534305" 
              className="interactive flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:border-white/10 hover:bg-white/[0.03] transition duration-300 group"
            >
              <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:scale-105 transition">
                <Phone className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-500 font-mono block">MOBILE LINE</span>
                <span className="text-sm font-semibold text-gray-200">(+91) 70145-34305</span>
              </div>
            </a>
          </div>

          {/* Social icons grid */}
          <div className="flex gap-3">
            <a 
              href="https://linkedin.com/in/kshitij-shinde-918881322/" 
              target="_blank" 
              rel="noreferrer" 
              className="interactive p-3 rounded-lg border border-white/5 bg-white/[0.01] hover:border-purple-500/30 hover:bg-purple-500/5 text-gray-400 hover:text-purple-300 transition duration-300"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            
            <a 
              href="https://github.com/KshitijShinde26" 
              target="_blank" 
              rel="noreferrer" 
              className="interactive p-3 rounded-lg border border-white/5 bg-white/[0.01] hover:border-purple-500/30 hover:bg-purple-500/5 text-gray-400 hover:text-purple-300 transition duration-300"
            >
              <GithubIcon className="w-5 h-5" />
            </a>

            <a 
              href="https://leetcode.com/u/kgshinde/" 
              target="_blank" 
              rel="noreferrer" 
              className="interactive p-3 rounded-lg border border-white/5 bg-white/[0.01] hover:border-purple-500/30 hover:bg-purple-500/5 text-gray-400 hover:text-purple-300 transition duration-300 flex items-center gap-1.5 text-xs font-mono"
            >
              <Code className="w-5 h-5" />
              <span>LeetCode</span>
            </a>
          </div>
        </div>

        {/* Right Side: Contact Form Glass Card (7 cols) */}
        <div className="lg:col-span-7 relative">
          {/* Accent Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-indigo-500/10 rounded-2xl blur-lg pointer-events-none" />
          
          <div className="relative p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#09090b]/80 backdrop-blur-xl shadow-2xl">
            
            {/* Top header form details */}
            <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6 text-xs font-mono text-gray-500">
              <span>SEND A SECURED MSG</span>
              <span className="flex items-center gap-1.5 text-green-400 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                GATEWAY SECURE
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-gray-400 uppercase">Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Steve Jobs"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  disabled={status !== 'idle'}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-white/5 focus:border-purple-500/40 text-gray-200 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition duration-300 placeholder:text-gray-600 disabled:opacity-50"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-gray-400 uppercase">Your Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="steve@apple.com"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  disabled={status !== 'idle'}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-white/5 focus:border-purple-500/40 text-gray-200 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition duration-300 placeholder:text-gray-600 disabled:opacity-50"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-gray-400 uppercase">Message</label>
                <textarea 
                  required
                  rows="4"
                  placeholder="Hey Kshitij, I'd love to talk about spring boot or AI integrations..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  disabled={status !== 'idle'}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-white/5 focus:border-purple-500/40 text-gray-200 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition duration-300 placeholder:text-gray-600 disabled:opacity-50 resize-none"
                />
              </div>

              {/* Status Message */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-300 text-xs font-mono flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Message received! I'll get back to you shortly.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit button */}
              <button
                type="submit"
                disabled={status !== 'idle'}
                className="w-full py-3.5 rounded-xl bg-white text-black hover:bg-gray-100 disabled:bg-white/10 disabled:text-gray-500 text-sm font-bold flex items-center justify-center gap-2 transition duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                {status === 'idle' && (
                  <>
                    <Send className="w-4 h-4" />
                    Send Secure Message
                  </>
                )}
                {status === 'sending' && (
                  <>
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Deploying Message payload...
                  </>
                )}
                {status === 'success' && (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Dispatched!
                  </>
                )}
              </button>

            </form>

          </div>
        </div>

      </div>

    </section>
  );
}
