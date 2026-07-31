import { Award, ShieldCheck, ExternalLink } from 'lucide-react';

const certs = [
  {
    title: 'Java SE 21 Developer Specialist',
    issuer: 'Oracle Academy / Platform Training',
    date: 'Dec 2024',
    credentialId: 'ORACL-294026',
    verifyUrl: 'https://github.com/KshitijShinde26',
  },
  {
    title: 'Spring Framework & Spring Boot Masterclass',
    issuer: 'Udemy / Java Certificate Solutions',
    date: 'Mar 2025',
    credentialId: 'UC-91c28c8d-4fcf-49b0-bc37-a128e67a',
    verifyUrl: 'https://github.com/KshitijShinde26',
  },
  {
    title: 'Spring Security (JWT, OAuth2) Implementation',
    issuer: 'Securing REST APIs in Java Bootcamps',
    date: 'Jun 2025',
    credentialId: 'SEC-JWT-8742',
    verifyUrl: 'https://github.com/KshitijShinde26',
  },
  {
    title: 'Software Engineering Virtual Experience',
    issuer: 'HackerRank Certified Java Developer',
    date: 'Jul 2025',
    credentialId: 'HK-JAVA-9102',
    verifyUrl: 'https://github.com/KshitijShinde26',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-16 relative select-none">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10">
          <div className="flex items-center gap-2 mb-2 text-blue-500 font-bold uppercase tracking-wider text-xs">
            <ShieldCheck className="w-4 h-4" />
            <span>Verifications</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Certifications & Badges
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, idx) => (
            <div
              key={idx}
              className="glass-panel p-5 text-left border border-white/5 hover:border-blue-500/20 hover:shadow-[0_0_15px_rgba(59,130,246,0.04)] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-8 h-8 rounded-lg bg-blue-500/5 border border-blue-500/10 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Award className="w-4 h-4 text-blue-400" />
                </div>
                <h3 className="text-sm font-semibold text-white tracking-wide leading-snug min-h-[40px] line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-[11px] text-gray-500 font-medium mt-1">
                  {cert.issuer}
                </p>
                <div className="mt-4 flex justify-between text-[10px] text-gray-600 font-mono">
                  <span>ID: {cert.credentialId}</span>
                  <span>{cert.date}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5">
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-[11px] font-semibold text-blue-400 hover:text-blue-300 transition-colors group/link"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
