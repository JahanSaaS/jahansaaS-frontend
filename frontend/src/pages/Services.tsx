import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Building2, CheckCircle2, GraduationCap, Pill, Store } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/siteConfig';

const VERTICALS = [
  {
    icon: Pill,
    title: 'Pharmacies & Dispensaries',
    desc: 'Batch-level inventory stock visibility, controlled prescription dispensing, barcode POS, and 30/60/90-day expiry reorder alerts.',
    features: ['Real-time batch & lot tracking', 'Automated low-stock reorder alerts', 'Multi-counter dispensing audit'],
  },
  {
    icon: GraduationCap,
    title: 'Schools & Academies',
    desc: 'Conflict-free academic timetables, daily student attendance, guardian records, and campus-wide institutional scheduling.',
    features: ['Class & faculty timetable engine', 'Daily attendance & student registry', 'Fee & examination term calendars'],
  },
  {
    icon: Building2,
    title: 'Business Firms & Enterprises',
    desc: 'Executive operational reporting, multi-branch coordination, and dependable PostgreSQL + Prisma cloud workflows.',
    features: ['Executive KPI reporting', 'Multi-branch operational ledger', 'Hardened API & CSRF security'],
  },
  {
    icon: Store,
    title: 'Retail & Distribution',
    summary: '',
    desc: 'High-throughput billing, supplier purchase workflows, and warehouse stock synchronization across storefronts.',
    features: ['Omnichannel stock ledger', 'Supplier PO automation', 'Real-time sales telemetry'],
  },
];

export const Services: React.FC = () => {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#F6F3EC] text-[#0A1628] dark:bg-[#0A1628] dark:text-[#F6F3EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#1E6F78] dark:text-[#C8A45D]">
            Industry Sectors
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Tailored Architecture for <span className="text-[#1E6F78] dark:text-[#C8A45D]">Every Sector</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#0A1628]/75 dark:text-[#F6F3EC]/75">
            Explore how JahanSaaS Solutions adapts to pharmacies, schools, and business firms—with live operations hosted on our dedicated product portal.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-7">
          {VERTICALS.map((v) => (
            <div
              key={v.title}
              className="surface-card rounded-2xl p-8 flex flex-col justify-between hover:border-[#C8A45D] transition-colors"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#0A1628] text-[#C8A45D] dark:bg-[#C8A45D]/15 flex items-center justify-center mb-5">
                  <v.icon className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold">{v.title}</h2>
                <p className="mt-2.5 text-sm text-[#0A1628]/75 dark:text-[#F6F3EC]/75 leading-relaxed">
                  {v.desc}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {v.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[#1E6F78] dark:text-[#C8A45D] shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#0A1628]/10 dark:border-[#F6F3EC]/10 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E6F78] dark:text-[#C8A45D] hover:underline"
                >
                  <span>Message Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.productPortalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A1628]/70 dark:text-[#F6F3EC]/70 hover:text-[#C8A45D]"
                >
                  <span>Open Live Product</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
