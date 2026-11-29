import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Pill,
  Store,
} from 'lucide-react';
import { TiltCard3D } from '../components/3d/TiltCard3D';

const VERTICALS = [
  {
    icon: GraduationCap,
    title: 'School & Academy ERP',
    tagline: 'Complete Educational Administration',
    accent: 'from-indigo-500 to-cyan-500',
    points: [
      'Student Information System (SIS) & admissions',
      'Automated monthly fee challans & payment reconciliation',
      'Live attendance tracking & exam gradebooks',
      'Dedicated parent & teacher portals',
    ],
  },
  {
    icon: Pill,
    title: 'Pharmacy & Medical Store Suite',
    tagline: 'Zero-Waste Inventory & Fast POS',
    accent: 'from-emerald-500 to-cyan-500',
    points: [
      'Automated 30/60/90-day batch expiry forecasting',
      'Barcode POS billing & digital prescription logs',
      'Supplier procurement & low-stock reorder rules',
      'Multi-branch narcotic & compliance audit trails',
    ],
  },
  {
    icon: HeartPulse,
    title: 'Clinic & Healthcare Operations',
    tagline: 'Streamlined Patient Triage & EMR',
    accent: 'from-cyan-500 to-indigo-500',
    points: [
      'OPD token queue & appointment scheduling',
      'Digital clinical notes & e-prescriptions',
      'Diagnostic lab tracking & critical alerts',
      'Integrated pharmacy & billing settlement',
    ],
  },
  {
    icon: Store,
    title: 'Retail & Business ERP',
    tagline: 'Unified Multi-Branch Commerce',
    accent: 'from-indigo-600 to-violet-500',
    points: [
      'Real-time POS & warehouse stock transfers',
      'HR management, shift attendance & automated payroll',
      'Vendor ledger, tax compliance & margin analytics',
      'Role-scoped API keys & webhook integrations',
    ],
  },
];

const Services: React.FC = () => {
  return (
    <div className="pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
            <Building2 className="w-3.5 h-3.5" /> Industry Verticals
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Modular Solutions Built to{' '}
            <span className="gradient-text">Scale With Every Branch</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Activate one vertical or combine multiple modules under a single security-hardened JahanSaaS tenant.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {VERTICALS.map((v) => {
            const Icon = v.icon;
            return (
              <TiltCard3D key={v.title}>
                <div className="h-full surface-card rounded-3xl p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${v.accent} text-white flex items-center justify-center shadow-lg`}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">{v.title}</h2>
                        <p className="text-sm text-[#06B6D4] font-medium">{v.tagline}</p>
                      </div>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {v.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/signup"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#06B6D4]"
                    >
                      Start Free Trial <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700"
                    >
                      Request Custom Demo
                    </Link>
                  </div>
                </div>
              </TiltCard3D>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Services;
