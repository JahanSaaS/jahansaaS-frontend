import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpeg"
                alt="JahanSaaS Solutions"
                className="w-10 h-10 rounded-xl object-cover ring-2 ring-[#4F46E5]/40"
              />
              <div>
                <p className="text-lg font-extrabold text-white">JahanSaaS Solutions</p>
                <p className="text-xs text-slate-400">Multi-Industry Cloud SaaS</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Security-hardened B2B &amp; B2C cloud infrastructure serving pharmacies, schools, clinics, retail stores, and enterprise teams.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>RBAC + HttpOnly JWT + CSRF Protected</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Overview &amp; Pricing</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Industry Verticals</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">User Workspace</Link></li>
              <li><Link to="/admin" className="hover:text-white transition-colors">Admin Console</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About JahanSaaS</Link></li>
              <li><Link to="/team" className="hover:text-white transition-colors">Leadership Team</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Request Demo</Link></li>
              <li>
                <a
                  href="https://github.com/jahansaasofficial"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub Organization
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <span>Haripur, Pakistan</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <span>+92 318 1819605</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <span>jahansaas.official@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {year} JahanSaaS Solutions. All rights reserved.</p>
          <p>Engineered for reliability, tenant isolation &amp; speed.</p>
        </div>
      </div>
    </footer>
  );
};
