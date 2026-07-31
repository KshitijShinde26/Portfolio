import { useState } from 'react';
import { Mail, MapPin, Download, Send, CheckCircle } from 'lucide-react';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact({
  onDownloadResume
}: {
  onDownloadResume: () => void;
}) {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSending(true);
    // Simulate API Post latency
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setFormData({ name: '', email: '', company: '', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  const socials = [
    { label: 'LinkedIn', value: 'linkedin.com/in/kshitij', href: 'https://linkedin.com', icon: LinkedinIcon },
    { label: 'GitHub', value: 'github.com/KshitijShinde26', href: 'https://github.com/KshitijShinde26', icon: GithubIcon },
    { label: 'Email', value: 'kshitijshinde.contact@gmail.com', href: 'mailto:kshitijshinde.contact@gmail.com', icon: Mail },
  ];

  return (
    <section id="contact" className="py-24 relative select-none">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-12">
          <div className="flex items-center gap-2 mb-2 text-blue-500 font-bold uppercase tracking-wider text-xs">
            <Mail className="w-4 h-4" />
            <span>Connect</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Initiate a Conversation
          </h2>
        </div>

        {/* Layout Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Contact Form (7 Cols) */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 border border-white/5 text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 to-purple-500" />
            
            <h3 className="text-lg font-semibold text-white mb-6">Send an Encrypted Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-gray-500 font-bold">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/3 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500/50 focus:bg-white/5 transition-all"
                    placeholder="Enter name"
                  />
                </div>
                {/* Company */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-gray-500 font-bold">Company</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-white/3 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500/50 focus:bg-white/5 transition-all"
                    placeholder="Enter company name"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-gray-500 font-bold">Your Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/3 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500/50 focus:bg-white/5 transition-all"
                  placeholder="name@company.com"
                />
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-gray-500 font-bold">Message Content *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white/3 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500/50 focus:bg-white/5 transition-all resize-none"
                  placeholder="What would you like to discuss?"
                />
              </div>

              {/* Submit & Success */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSending || isSent}
                  className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-medium text-sm transition-all select-none w-full sm:w-auto"
                >
                  {isSending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {isSent && (
                  <div className="flex items-center gap-2 text-green-400 text-xs font-mono">
                    <CheckCircle className="w-4 h-4" />
                    <span>Message logged! Responding soon.</span>
                  </div>
                )}
              </div>
            </form>
          </div>

          {/* Right Side: Social Grid & Info (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Social Cards */}
            <div className="glass-panel p-6 border border-white/5 text-left space-y-4">
              <h3 className="text-xs font-mono text-gray-400 uppercase">Direct Channels</h3>
              
              <div className="space-y-3">
                {socials.map((soc) => {
                  const Icon = soc.icon;
                  return (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-lg bg-white/3 border border-white/5 hover:border-blue-500/20 hover:bg-blue-500/5 transition-all group/soc"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover/soc:scale-105 transition-transform">
                          <Icon className="w-4 h-4 text-gray-300" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase font-mono text-gray-500 font-bold">{soc.label}</p>
                          <p className="text-xs text-gray-300 font-medium truncate max-w-[200px] sm:max-w-[280px]">
                            {soc.value}
                          </p>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Location & Resume download Card */}
            <div className="glass-panel p-6 border border-white/5 text-left flex flex-col justify-between min-h-[160px]">
              <div>
                <h3 className="text-xs font-mono text-gray-400 uppercase mb-2">Location</h3>
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span>Maharashtra, India</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5">
                <button
                  onClick={onDownloadResume}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 hover:border-white/20 text-xs font-semibold transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Credentials Dossier (PDF)</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
