import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Database, Globe2, Lock, Server, ShieldCheck, Zap } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/siteConfig';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Security & Integrity',
    desc: 'Every live deployment enforces CSRF protection, Zod request validation, Helmet security headers, and strict data isolation.',
  },
  {
    icon: Database,
    title: 'PostgreSQL + Prisma ORM',
    desc: 'Built on strongly typed relational schemas with pooled connections and deterministic migrations for zero-drift reliability.',
  },
  {
    icon: Zap,
    title: 'Operational Clarity',
    desc: 'Clean, distraction-free interfaces designed for pharmacy counters, school offices, and executive business teams.',
  },
  {
    icon: Server,
    title: 'Vercel + Render Cloud',
    desc: 'Global edge frontend delivery paired with health-monitored API services for dependable, low-latency availability.',
  },
  {
    icon: Globe2,
    title: 'Empowering Industries, Worldwide',
    desc: 'Headquartered in Haripur, Pakistan, serving institutions and commercial organizations across regional and global markets.',
  },
  {
    icon: Lock,
    title: 'Dedicated Product Separation',
    desc: 'This executive showcase stays open and fast, while live customer workspaces run on our isolated production portal.',
  },
];

export const About: React.FC = () => {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#F6F3EC] text-[#0A1628] dark:bg-[#0A1628] dark:text-[#F6F3EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center bg-white rounded-2xl px-4 py-2.5 border border-[#0A1628]/10 shadow-sm mb-6">
            <img
              src="/logo.png.jpeg"
              alt="JahanSaaS Solutions"
              className="h-14 w-auto object-contain"
            />
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#1E6F78] dark:text-[#C8A45D]">
            About JahanSaaS Solutions
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Engineering <span className="text-[#1E6F78] dark:text-[#C8A45D]">Dependable Software</span> for Essential Industries
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#0A1628]/75 dark:text-[#F6F3EC]/75 leading-relaxed">
            JahanSaaS Solutions builds reliable, sector-focused cloud platforms for Pharmacies, Schools, and Business Firms—designed around clarity, operational trust, and long-term scalability.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: 'Core Sectors', value: 'Pharmacies • Schools • Firms' },
            { label: 'Data Layer', value: 'PostgreSQL + Prisma' },
            { label: 'Cloud Hosting', value: 'Vercel + Render' },
            { label: 'Target Uptime', value: '99.98% SLA' },
          ].map((stat) => (
            <div key={stat.label} className="surface-card rounded-2xl p-6 text-center">
              <p className="text-lg sm:text-xl font-extrabold text-[#1E6F78] dark:text-[#C8A45D]">
                {stat.value}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0A1628]/60 dark:text-[#F6F3EC]/60 mt-1.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VALUES.map((v) => (
            <div key={v.title} className="surface-card rounded-2xl p-7">
              <div className="w-11 h-11 rounded-xl bg-[#0A1628] text-[#C8A45D] dark:bg-[#C8A45D]/15 flex items-center justify-center mb-4">
                <v.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-[#0A1628]/75 dark:text-[#F6F3EC]/75 leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-[#0A1628] text-[#F6F3EC] border border-[#C8A45D]/30 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Ready to modernize your organization?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#F6F3EC]/75">
              Speak directly with our engineering team or launch the live JahanSaaS product portal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C8A45D] text-[#0A1628] font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <span>Message Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={SITE_CONFIG.productPortalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/25 text-white font-semibold text-sm hover:border-[#C8A45D] transition-colors"
            >
              <span>Open Live Product</span>
              <ArrowUpRight className="w-4 h-4 text-[#C8A45D]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
