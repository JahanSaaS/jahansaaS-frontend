import React, { useState } from 'react';
import toast from 'react-hot-toast';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Database,
  Globe,
  GraduationCap,
  Lock,
  MessageSquare,
  Pill,
  Send,
  Server,
  ShieldCheck,
} from 'lucide-react';
import {
  DimensionalWorkflowHero,
  type ScrollExperienceContent,
} from '@/components/ui/dimensional-workflow-hero';
import { apiRequest, type VerticalType } from '@/lib/api';
import { SITE_CONFIG } from '@/lib/siteConfig';

const JAHANSAAS_SCROLL_CONTENT: ScrollExperienceContent = {
  badge: 'JahanSaaS Solutions • Executive Platform Showcase',
  headline: {
    prefix: 'Empowering Industries,',
    highlight: 'Worldwide',
  },
  subheadline:
    'Purpose-built software architecture for Pharmacies, Schools, and Business Firms—engineered for operational clarity, data integrity, and dependable global uptime.',
  logoSrc: '/logo.png.jpeg',
  logoAlt: 'JahanSaaS Solutions — Empowering Industries, Worldwide',
  primaryCta: {
    label: 'Message Our Team',
    href: '#contact-team',
  },
  secondaryCta: {
    label: 'Open Live Product',
    href: SITE_CONFIG.productPortalUrl,
  },
  chapters: [
    {
      id: 'pharmacies',
      kind: 'workflow',
      side: 'left',
      icon: 'pill',
      eyebrow: 'Pharmacies',
      title: 'Precision Pharmacy & Dispensing Operations',
      description:
        'Keep every shelf, batch, and counter synchronized. JahanSaaS gives pharmacy operators real-time stock visibility, controlled dispensing workflows, and automated reorder alerts before critical medicines run low.',
      steps: [
        {
          id: 'ph-1',
          title: 'Inventory Stock Visibility',
          detail: 'Live batch tracking across single or multi-branch dispensaries with lot and expiry indexing.',
          metric: 'Real-Time SKU Sync',
        },
        {
          id: 'ph-2',
          title: 'Dispensing & Prescription Workflows',
          detail: 'Structured verification from prescription intake to barcode POS checkout and audit trail.',
          metric: 'Zero-Gap Audit',
        },
        {
          id: 'ph-3',
          title: 'Automated Reorder Alerts',
          detail: 'Proactive threshold and 30/60/90-day expiry warnings that trigger supplier purchase orders.',
          metric: '30/60/90d Alerts',
        },
      ],
      diagram: {
        title: 'Pharmacy Inventory & Dispensing Pipeline',
        subtitle: 'Continuous stock validation from supplier intake to counter dispensing.',
        nodes: [
          {
            id: 'intake',
            label: 'Batch Intake',
            sublabel: 'Lot & Expiry Scan',
            icon: 'pill',
            x: 18,
            y: 25,
            accent: 'teal',
          },
          {
            id: 'stock',
            label: 'Stock Ledger',
            sublabel: 'Multi-Branch Visibility',
            icon: 'database',
            x: 50,
            y: 25,
            accent: 'navy',
          },
          {
            id: 'dispense',
            label: 'Dispensing Desk',
            sublabel: 'Rx Verification',
            icon: 'check-circle',
            x: 82,
            y: 25,
            accent: 'gold',
          },
          {
            id: 'alerts',
            label: 'Reorder Alerts',
            sublabel: 'Low-Stock & Expiry',
            icon: 'bell',
            x: 50,
            y: 76,
            accent: 'gold',
          },
        ],
        edges: [
          { id: 'e1', from: 'intake', to: 'stock' },
          { id: 'e2', from: 'stock', to: 'dispense' },
          { id: 'e3', from: 'stock', to: 'alerts' },
        ],
      },
    },
    {
      id: 'schools',
      kind: 'workflow',
      side: 'right',
      icon: 'graduation-cap',
      eyebrow: 'Schools',
      title: 'Structured Academic & Campus Management',
      description:
        'Replace fragmented spreadsheets with one cohesive institutional ledger. Coordinate academic timetables, daily student attendance, and campus scheduling with clarity for administrators and faculty.',
      steps: [
        {
          id: 'sc-1',
          title: 'Academic Timetables',
          detail: 'Conflict-free class, faculty, and room scheduling across terms and grade levels.',
          metric: 'Zero-Conflict Grid',
        },
        {
          id: 'sc-2',
          title: 'Attendance & Student Records',
          detail: 'Centralized enrollment profiles, daily roll-call logs, and academic history.',
          metric: 'Unified Registry',
        },
        {
          id: 'sc-3',
          title: 'Institutional Scheduling',
          detail: 'Examination calendars, fee cycles, and campus-wide announcements in one place.',
          metric: 'Term-Wide Sync',
        },
      ],
      diagram: {
        title: 'Institutional Academic Architecture',
        subtitle: 'Synchronized student records, faculty timetables, and term calendars.',
        nodes: [
          {
            id: 'records',
            label: 'Student Registry',
            sublabel: 'Profiles & Guardians',
            icon: 'graduation-cap',
            x: 18,
            y: 28,
            accent: 'navy',
          },
          {
            id: 'timetable',
            label: 'Timetable Engine',
            sublabel: 'Rooms & Faculty',
            icon: 'calendar',
            x: 50,
            y: 28,
            accent: 'teal',
          },
          {
            id: 'attendance',
            label: 'Daily Attendance',
            sublabel: 'Roll-Call Telemetry',
            icon: 'activity',
            x: 82,
            y: 28,
            accent: 'gold',
          },
          {
            id: 'reports',
            label: 'Term Reporting',
            sublabel: 'Institutional Exports',
            icon: 'file-text',
            x: 50,
            y: 78,
            accent: 'teal',
          },
        ],
        edges: [
          { id: 's1', from: 'records', to: 'timetable' },
          { id: 's2', from: 'timetable', to: 'attendance' },
          { id: 's3', from: 'attendance', to: 'reports' },
        ],
      },
    },
    {
      id: 'business-reliability',
      kind: 'build',
      side: 'left',
      icon: 'building-2',
      eyebrow: 'Business Firms & Reliability',
      title: 'Enterprise Operations Backed by Dependable Architecture',
      description:
        'Built for organizations that cannot afford downtime or fragile data. JahanSaaS pairs executive operational reporting with a hardened PostgreSQL, Prisma ORM, and CSRF-protected API foundation deployed on Vercel and Render.',
      steps: [
        {
          id: 'bz-1',
          title: 'Streamlined Operations & Reporting',
          detail: 'Executive KPI summaries, multi-branch inventory/service tracking, and clean financial exports.',
          metric: 'Executive Clarity',
        },
        {
          id: 'bz-2',
          title: 'PostgreSQL + Prisma ORM Integrity',
          detail: 'Strongly typed relational schemas, pooled connections, and deterministic migrations.',
          metric: 'ACID Compliant',
        },
        {
          id: 'bz-3',
          title: 'Hardened Web & API Infrastructure',
          detail: 'CSRF protection, strict CORS & Helmet headers, and high-availability Vercel + Render hosting.',
          metric: '99.98% Target SLA',
        },
      ],
      finishedSite: {
        domain: 'app.jahansaas.com • Production Stack',
        title: 'JahanSaaS Enterprise Core',
        subtitle: 'Dependable multi-sector cloud infrastructure running separately from this showcase.',
        statusLabel: 'Operational',
        highlights: [
          { label: 'Database', value: 'PostgreSQL' },
          { label: 'ORM Layer', value: 'Prisma v6' },
          { label: 'Edge & API', value: 'Vercel + Render' },
        ],
        modules: [
          { name: 'Transactional Business Reporting & Ledger', status: 'Verified', icon: 'bar-chart' },
          { name: 'CSRF Protection & Strict Security Headers', status: 'Enforced', icon: 'shield-check' },
          { name: 'Pooled Supabase PostgreSQL + Direct Migrations', status: 'Active', icon: 'database' },
        ],
      },
    },
  ],
};

const SECTORS = [
  {
    icon: Pill,
    title: 'Pharmacies & Dispensaries',
    summary:
      'Batch-level stock visibility, prescription verification, barcode POS billing, and proactive 30/60/90-day expiry and reorder alerts.',
    points: ['Multi-branch inventory control', 'Controlled dispensing audit trail', 'Automated supplier reorder triggers'],
  },
  {
    icon: GraduationCap,
    title: 'Schools & Academies',
    summary:
      'Structured academic timetables, daily attendance tracking, student registries, and institutional term scheduling in one unified system.',
    points: ['Conflict-free timetable builder', 'Centralized student & guardian records', 'Term & examination scheduling'],
  },
  {
    icon: Building2,
    title: 'Business Firms & Organizations',
    summary:
      'Executive operational visibility, service and inventory workflows, and dependable reporting tailored for growing commercial teams.',
    points: ['Cross-department operational metrics', 'Clean ledger & invoice history', 'Dedicated onboarding & support'],
  },
];

const RELIABILITY_PILLARS = [
  {
    icon: Database,
    title: 'PostgreSQL + Prisma ORM',
    detail: 'ACID-compliant relational storage with connection pooling and deterministic schema migrations.',
  },
  {
    icon: ShieldCheck,
    title: 'CSRF & Header Hardening',
    detail: 'Strict Helmet CSP, frameguard protection, rate limiting, and Zod schema validation at every boundary.',
  },
  {
    icon: Server,
    title: 'Vercel + Render Architecture',
    detail: 'Global edge delivery for the frontend paired with isolated, health-monitored API services.',
  },
  {
    icon: Lock,
    title: 'Operational Trust First',
    detail: 'Zero cluttered gates on our showcase—visitors explore freely while live tenants run on a dedicated portal.',
  },
];

export const Home: React.FC = () => {
  const [lead, setLead] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    vertical: 'PHARMACY' as VerticalType,
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiRequest<{ success: boolean; message: string }>('/api/contact', {
        method: 'POST',
        body: JSON.stringify(lead),
      });
      toast.success(res.message || 'Inquiry sent to the JahanSaaS team!');
      setLead({
        name: '',
        email: '',
        phone: '',
        company: '',
        vertical: 'PHARMACY',
        subject: '',
        message: '',
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F6F3EC] text-[#0A1628] dark:bg-[#0A1628] dark:text-[#F6F3EC]">
      {/* Scroll-driven DimensionalWorkflowHero */}
      <DimensionalWorkflowHero
        content={JAHANSAAS_SCROLL_CONTENT}
        motionConfig={{ scrub: 0.6, tiltMaxDeg: 5, enablePinning: true }}
      />

      {/* Sector Showcase Overview */}
      <section className="py-20 border-t border-[#0A1628]/10 dark:border-[#F6F3EC]/10 bg-white/60 dark:bg-[#0E1C33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#1E6F78] dark:text-[#C8A45D]">
              Core Sectors
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Built for Real-World Operations
            </h2>
            <p className="mt-3 text-[#0A1628]/75 dark:text-[#F6F3EC]/75">
              Each JahanSaaS module is crafted around the daily workflows of the industries we serve—eliminating manual bottlenecks without unnecessary complexity.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-7">
            {SECTORS.map((sector) => (
              <div
                key={sector.title}
                className="rounded-2xl border border-[#0A1628]/12 dark:border-[#F6F3EC]/12 bg-[#F6F3EC]/75 dark:bg-[#0A1628]/80 p-7 flex flex-col justify-between shadow-sm hover:border-[#C8A45D] transition-colors"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#0A1628] text-[#C8A45D] dark:bg-[#C8A45D]/15 dark:text-[#C8A45D] flex items-center justify-center mb-5">
                    <sector.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold">{sector.title}</h3>
                  <p className="mt-2.5 text-sm text-[#0A1628]/75 dark:text-[#F6F3EC]/75 leading-relaxed">
                    {sector.summary}
                  </p>
                </div>
                <ul className="mt-6 pt-5 border-t border-[#0A1628]/10 dark:border-[#F6F3EC]/10 space-y-2.5">
                  {sector.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-xs font-medium text-[#0A1628]/85 dark:text-[#F6F3EC]/85">
                      <CheckCircle2 className="w-4 h-4 text-[#1E6F78] dark:text-[#C8A45D] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture & Operational Trust */}
      <section className="py-20 border-t border-[#0A1628]/10 dark:border-[#F6F3EC]/10 bg-[#0A1628] text-[#F6F3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                Engineering &amp; Trust
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Dependable Infrastructure Behind Every Deployment
              </h2>
              <p className="mt-3 text-[#F6F3EC]/75">
                Your live organization runs on a dedicated, isolated product portal—backed by PostgreSQL, Prisma ORM, and production-hardened cloud APIs.
              </p>
            </div>
            <a
              href={SITE_CONFIG.productPortalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#C8A45D] text-[#0A1628] hover:opacity-90 transition-opacity self-start"
            >
              <Globe className="w-4 h-4" />
              <span>Open Live Product Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RELIABILITY_PILLARS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#102038]/80 p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-[#1E6F78]/30 text-[#C8A45D] flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#F6F3EC]/70 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Team Contact & Inquiry Section */}
      <section
        id="contact-team"
        className="py-20 border-t border-[#0A1628]/10 dark:border-[#F6F3EC]/10 bg-[#F6F3EC] dark:bg-[#0A1628]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-3 bg-white rounded-xl px-3.5 py-2 border border-[#0A1628]/10 shadow-sm">
                <img
                  src="/logo.png.jpeg"
                  alt="JahanSaaS Solutions"
                  className="h-10 w-auto object-contain"
                />
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#1E6F78] dark:text-[#C8A45D]">
                  Direct Consultation
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Connect With the JahanSaaS Team
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#0A1628]/75 dark:text-[#F6F3EC]/75 leading-relaxed">
                  Ready to deploy JahanSaaS for your pharmacy, school, or business firm? Send an inquiry directly or message our onboarding engineers.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={SITE_CONFIG.teamMessageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-[#1E6F78] text-[#F6F3EC] hover:opacity-95 transition-opacity"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Message Our Team Directly</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.productPortalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold border border-[#0A1628]/20 dark:border-[#F6F3EC]/20 hover:border-[#C8A45D] transition-colors"
                >
                  <span>Open Live Product App</span>
                  <ArrowUpRight className="w-4 h-4 text-[#1E6F78] dark:text-[#C8A45D]" />
                </a>
              </div>
            </div>

            <form
              onSubmit={handleLeadSubmit}
              className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Full Name *</label>
                  <input
                    required
                    value={lead.name}
                    onChange={(e) => setLead({ ...lead, name: e.target.value })}
                    placeholder="Dr. Kamran Tariq"
                    className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={lead.email}
                    onChange={(e) => setLead({ ...lead, email: e.target.value })}
                    placeholder="name@organization.com"
                    className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Organization</label>
                  <input
                    value={lead.company}
                    onChange={(e) => setLead({ ...lead, company: e.target.value })}
                    placeholder="Crescent Care Pharmacy / Academy"
                    className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Industry Sector</label>
                  <select
                    value={lead.vertical}
                    onChange={(e) => setLead({ ...lead, vertical: e.target.value as VerticalType })}
                    className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
                  >
                    <option value="PHARMACY">Pharmacy &amp; Healthcare</option>
                    <option value="SCHOOL">School &amp; Academy</option>
                    <option value="ENTERPRISE">Business Firm &amp; Enterprise</option>
                    <option value="CLINIC">Clinic &amp; Diagnostics</option>
                    <option value="RETAIL">Retail &amp; Wholesale</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">Subject *</label>
                <input
                  required
                  value={lead.subject}
                  onChange={(e) => setLead({ ...lead, subject: e.target.value })}
                  placeholder="Deployment consultation for our organization"
                  className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">Project Details *</label>
                <textarea
                  required
                  rows={4}
                  minLength={10}
                  value={lead.message}
                  onChange={(e) => setLead({ ...lead, message: e.target.value })}
                  placeholder="Tell us about your branches, team size, and operational goals..."
                  className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-[#0A1628] text-[#F6F3EC] dark:bg-[#C8A45D] dark:text-[#0A1628] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending Inquiry...' : 'Send Message to Team'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
