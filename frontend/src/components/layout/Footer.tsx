import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/siteConfig';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1628] text-[#F6F3EC]/80 border-t border-[#F6F3EC]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 bg-white rounded-xl px-3 py-2 border border-white/15">
              <img
                src="/logo.png.jpeg"
                alt="JahanSaaS Solutions"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-[#F6F3EC]/70 leading-relaxed">
              Empowering industries worldwide with dependable cloud infrastructure for Pharmacies, Schools, and Business Firms.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1E6F78]/20 border border-[#1E6F78]/40 text-xs text-[#C8A45D]">
              <ShieldCheck className="w-4 h-4" />
              <span>PostgreSQL • Prisma ORM • CSRF Hardened</span>
            </div>
          </div>

          <div>
            <h4 className="text-[#F6F3EC] font-semibold mb-4">Showcase</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-[#C8A45D] transition-colors">Executive Overview</Link></li>
              <li><Link to="/services" className="hover:text-[#C8A45D] transition-colors">Industry Sectors</Link></li>
              <li><Link to="/about" className="hover:text-[#C8A45D] transition-colors">Architecture &amp; Trust</Link></li>
              <li>
                <a
                  href={SITE_CONFIG.productPortalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C8A45D] transition-colors"
                >
                  <span>Live Product Portal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#F6F3EC] font-semibold mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-[#C8A45D] transition-colors">About JahanSaaS</Link></li>
              <li><Link to="/team" className="hover:text-[#C8A45D] transition-colors">Leadership Team</Link></li>
              <li><Link to="/contact" className="hover:text-[#C8A45D] transition-colors">Message Our Team</Link></li>
              <li>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#C8A45D] transition-colors"
                >
                  GitHub Organization
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#F6F3EC] font-semibold mb-4">Direct Contact</h4>
            <ul className="space-y-3 text-sm text-[#F6F3EC]/70">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8A45D] shrink-0" />
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C8A45D] shrink-0" />
                <span>{SITE_CONFIG.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C8A45D] shrink-0" />
                <span>{SITE_CONFIG.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[#F6F3EC]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F6F3EC]/50">
          <p>&copy; {year} JahanSaaS Solutions. All rights reserved.</p>
          <p>Empowering Industries, Worldwide.</p>
        </div>
      </div>
    </footer>
  );
};
