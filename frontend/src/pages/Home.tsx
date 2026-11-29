import React, { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Database,
  GraduationCap,
  HeartPulse,
  Lock,
  Pill,
  Send,
  ShieldCheck,
  Sparkles,
  Store,
  Zap,
} from 'lucide-react';
import { TiltCard3D } from '../components/3d/TiltCard3D';
import { apiRequest, type VerticalType } from '../lib/api';

const Hero3DScene = lazy(() => import('../components/3d/Hero3DScene'));

const DEMO_MODULES: Record<
  Exclude<VerticalType, 'ENTERPRISE'>,
  {
    label: string;
    badge: string;
    headline: string;
    kpis: { label: string; value: string; status: 'healthy' | 'alert' | 'info' }[];
    rows: { code: string; title: string; metric: string; state: 'ACTIVE' | 'ALERT' }[];
  }
> = {
  PHARMACY: {
    label: 'Pharmacies',
    badge: 'Expiry & POS Engine',
    headline: 'Real-time batch expiry forecasting, controlled dispensing & barcode POS.',
    kpis: [
      { label: 'Active SKUs', value: '4,820', status: 'healthy' },
      { label: 'Expiring <30d', value: '14 Batches', status: 'alert' },
      { label: 'Daily POS Sync', value: '99.98%', status: 'info' },
    ],
    rows: [
      { code: 'MED-1042', title: 'Amoxicillin 500mg Caps', metric: '1,450 units • OK', state: 'ACTIVE' },
      { code: 'MED-2089', title: 'Insulin Glargine Pens', metric: '24 days to expiry', state: 'ALERT' },
      { code: 'MED-3310', title: 'Atorvastatin 20mg Tabs', metric: '680 boxes • Auto-PO', state: 'ACTIVE' },
    ],
  },
  SCHOOL: {
    label: 'Schools',
    badge: 'Campus & Fee ERP',
    headline: 'Automated fee challans, biometric/app attendance & live parent portals.',
    kpis: [
      { label: 'Enrolled Students', value: '1,840', status: 'healthy' },
      { label: 'Fee Collection', value: '94.2%', status: 'healthy' },
      { label: 'Pending Challans', value: '38', status: 'alert' },
    ],
    rows: [
      { code: 'CLS-10A', title: 'Grade 10 Morning Attendance', metric: '98.4% Present', state: 'ACTIVE' },
      { code: 'FEE-904', title: 'November Tuition Cycle', metric: '38 reminders queued', state: 'ALERT' },
      { code: 'LMS-212', title: 'Term Exam Gradebook Sync', metric: 'Published to Parents', state: 'ACTIVE' },
    ],
  },
  CLINIC: {
    label: 'Clinics',
    badge: 'EMR & Triage Flow',
    headline: 'Paperless OPD scheduling, digital prescriptions & lab dispatch.',
    kpis: [
      { label: 'Today OPD', value: '126 Visits', status: 'healthy' },
      { label: 'Avg Wait Time', value: '9 mins', status: 'info' },
      { label: 'Lab Criticals', value: '2 Flagged', status: 'alert' },
    ],
    rows: [
      { code: 'CLN-092', title: 'Outpatient Cardiology Queue', metric: '18 checked in', state: 'ACTIVE' },
      { code: 'LAB-419', title: 'HbA1c Diagnostic Panel', metric: 'Urgent physician review', state: 'ALERT' },
      { code: 'RX-771', title: 'Pharmacy Auto-Dispatch', metric: '100% synced', state: 'ACTIVE' },
    ],
  },
  RETAIL: {
    label: 'Retail & ERP',
    badge: 'Multi-Branch POS & HR',
    headline: 'Unified stock transfers, automated payroll, tax ledger & live margins.',
    kpis: [
      { label: 'Branches Online', value: '12 Stores', status: 'healthy' },
      { label: 'Monthly GMV', value: '$184.5K', status: 'info' },
      { label: 'Low Stock Alerts', value: '5 SKUs', status: 'alert' },
    ],
    rows: [
      { code: 'POS-882', title: 'Main Branch Register #1', metric: '$14,210 settled', state: 'ACTIVE' },
      { code: 'INV-511', title: 'Warehouse B Replenishment', metric: '5 items below min', state: 'ALERT' },
      { code: 'HRM-109', title: 'Bi-weekly Payroll Batch', metric: '84 staff verified', state: 'ACTIVE' },
    ],
  },
};

const PRICING_TIERS = [
  {
    tier: 'STARTER',
    name: 'Starter',
    desc: 'For single-branch clinics, pharmacies, or schools starting digital operations.',
    monthly: 0,
    annual: 0,
    popular: false,
    features: [
      'Up to 3 team seats',
      '1 industry vertical workspace',
      '10,000 API calls / month',
      '500 MB encrypted storage',
      'Ticket & email support',
    ],
  },
  {
    tier: 'PRO',
    name: 'Growth Pro',
    desc: 'Multi-branch automation, RBAC policies, scoped API keys & priority SLA.',
    monthly: 49,
    annual: 39,
    popular: true,
    features: [
      'Up to 25 seats & granular RBAC',
      'All 5 vertical modules included',
      '250,000 API calls / month',
      '10 GB encrypted storage',
      'Automated expiry, fee & stock alerts',
      '24/7 Priority SLA support',
    ],
  },
  {
    tier: 'ENTERPRISE',
    name: 'Enterprise Cloud',
    desc: 'High-scale compliance, immutable audit telemetry & dedicated onboarding.',
    monthly: 199,
    annual: 159,
    popular: false,
    features: [
      'Up to 250 seats & custom policies',
      'Unlimited operational records',
      '2.5M API calls / month',
      '100 GB encrypted storage',
      'Full security audit logs & flags',
      'Dedicated Solutions Architect',
    ],
  },
];

const FAQS = [
  {
    q: 'How does JahanSaaS protect sensitive pharmacy, school, and patient data?',
    a: 'All sessions use short-lived JWTs stored in HttpOnly cookies with rotating refresh tokens, double-submit CSRF protection, strict Helmet CSP headers, Zod input sanitization, bcryptjs (cost 12) password hashing, and role-based access control.',
  },
  {
    q: 'Can we start on the Free Starter tier and upgrade as we add branches?',
    a: 'Yes. Every organization starts immediately with zero setup fees and can upgrade or switch between monthly and annual billing directly inside the User Workspace.',
  },
  {
    q: 'Does the platform work smoothly on mobile devices and low-power hardware?',
    a: 'Yes. The interface is responsive across desktop, tablet, and mobile with PWA support, while our Three.js 3D hero scene lazy-loads and automatically falls back when reduced-motion or low-GPU environments are detected.',
  },
  {
    q: 'Is there a separate console for platform administrators?',
    a: 'Yes. Admin and Super Admin users have access to a protected /admin console with executive MRR/ARR KPIs, user suspension & role controls, subscription oversight, feature flags, audit logs, and lead/ticket triage.',
  },
];

const Home: React.FC = () => {
  const [activeDemo, setActiveDemo] = useState<Exclude<VerticalType, 'ENTERPRISE'>>('PHARMACY');
  const [billing, setBilling] = useState<'MONTHLY' | 'ANNUAL'>('ANNUAL');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lead, setLead] = useState({
    name: '',
    email: '',
    company: '',
    vertical: 'PHARMACY' as VerticalType,
    subject: 'Platform Demo Request',
    message: '',
  });
  const [sendingLead, setSendingLead] = useState(false);

  const demo = DEMO_MODULES[activeDemo];

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendingLead(true);
    try {
      const res = await apiRequest<{ success: boolean; message: string }>('/api/contact', {
        method: 'POST',
        body: JSON.stringify(lead),
      });
      toast.success(res.message);
      setLead({
        name: '',
        email: '',
        company: '',
        vertical: 'PHARMACY',
        subject: 'Platform Demo Request',
        message: '',
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to submit inquiry');
    } finally {
      setSendingLead(false);
    }
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(79,70,229,0.14),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.14),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
                <span>JahanSaaS Cloud v2.0 — Security-Hardened Multi-Tenant ERP</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                Run Every Vertical on{' '}
                <span className="gradient-text">One Intelligent Cloud</span>
              </h1>

              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Built for pharmacies, schools, clinics, retail chains, and enterprises. Unify billing, inventory, compliance, and analytics inside one fast, RBAC-protected SaaS workspace.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] shadow-glow hover:opacity-95 transition-opacity"
                >
                  Launch Free Workspace
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#live-demo"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border border-slate-300 dark:border-slate-700 hover:border-[#4F46E5] transition-colors"
                >
                  Interactive Demo
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
                <div>
                  <p className="text-2xl font-extrabold">99.98%</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Uptime SLA</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#10B981]">Zero-Trust</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">HttpOnly + CSRF</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#06B6D4]">5 Verticals</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">B2B &amp; B2C Ready</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <Suspense
                fallback={
                  <div className="h-[380px] sm:h-[440px] rounded-3xl surface-card flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full border-2 border-[#4F46E5] border-t-transparent animate-spin" />
                  </div>
                }
              >
                <Hero3DScene />
              </Suspense>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Live Module Demo */}
      <section id="live-demo" className="py-20 bg-slate-100/70 dark:bg-[#0F172A]/60 border-y border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4F46E5] dark:text-[#06B6D4]">
              <Sparkles className="w-3.5 h-3.5" /> Live Module Preview
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
              Switch Industry Workspaces in Real Time
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-3">
              Explore how JahanSaaS adapts KPIs, compliance alerts, and workflows to each industry.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {(Object.keys(DEMO_MODULES) as Exclude<VerticalType, 'ENTERPRISE'>[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveDemo(key)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  activeDemo === key
                    ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white shadow-glow'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#4F46E5]/50'
                }`}
              >
                {DEMO_MODULES[key].label}
              </button>
            ))}
          </div>

          <div className="surface-card rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-800/80">
              <div>
                <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-indigo-500/10 text-[#4F46E5] dark:text-[#06B6D4]">
                  {demo.badge}
                </span>
                <h3 className="text-xl font-bold mt-2">{demo.headline}</h3>
              </div>
              <Link
                to="/signup"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 shrink-0"
              >
                Deploy {demo.label} Tenant
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 my-6">
              {demo.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800/80"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{kpi.label}</p>
                  <p
                    className={`text-2xl font-extrabold mt-1 ${
                      kpi.status === 'alert'
                        ? 'text-[#F59E0B]'
                        : kpi.status === 'healthy'
                        ? 'text-[#10B981]'
                        : 'text-[#06B6D4]'
                    }`}
                  >
                    {kpi.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {demo.rows.map((row) => (
                <div
                  key={row.code}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 rounded-2xl bg-white/60 dark:bg-slate-950/40 border border-slate-200/70 dark:border-slate-800/70"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                      {row.code}
                    </span>
                    <span className="font-semibold text-sm">{row.title}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500 dark:text-slate-400">{row.metric}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        row.state === 'ALERT'
                          ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                          : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {row.state}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solution Verticals with 3D Tilt Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              Purpose-Built for <span className="gradient-text">High-Trust Industries</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-3">
              Modular tenant schemas and vertical workflows tailored for daily operational velocity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Pill,
                title: 'Pharmacies',
                color: 'from-emerald-500 to-cyan-500',
                desc: 'Batch expiry alerts, cold-chain inventory, digital prescriptions & POS.',
              },
              {
                icon: GraduationCap,
                title: 'Schools',
                color: 'from-indigo-500 to-cyan-500',
                desc: 'Student SIS, automated fee challans, attendance & parent portal.',
              },
              {
                icon: HeartPulse,
                title: 'Clinics',
                color: 'from-cyan-500 to-indigo-500',
                desc: 'OPD queue triage, electronic records, lab panels & billing.',
              },
              {
                icon: Store,
                title: 'Retail & Enterprises',
                color: 'from-indigo-600 to-violet-500',
                desc: 'Multi-store POS, HR payroll, vendor ledger & executive BI.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <TiltCard3D key={item.title}>
                  <div className="h-full surface-card rounded-3xl p-6 flex flex-col justify-between hover:border-[#4F46E5]/50 transition-colors">
                    <div>
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg mb-5`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4] mt-6 hover:gap-2.5 transition-all"
                    >
                      Explore module <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </TiltCard3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-100/70 dark:bg-[#0F172A]/60 border-y border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              Transparent SaaS Pricing
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-3">
              Start free with zero setup fees. Switch billing cycles or upgrade anytime.
            </p>

            <div className="inline-flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mt-6">
              <button
                type="button"
                onClick={() => setBilling('MONTHLY')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  billing === 'MONTHLY'
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('ANNUAL')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 ${
                  billing === 'ANNUAL'
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Annual
                <span className="px-2 py-0.5 rounded-full text-[11px] bg-emerald-500/20 text-emerald-500">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-7">
            {PRICING_TIERS.map((plan) => {
              const price = billing === 'ANNUAL' ? plan.annual : plan.monthly;
              return (
                <div
                  key={plan.tier}
                  className={`rounded-3xl p-8 flex flex-col justify-between transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-b from-slate-900 to-[#0B1120] text-white border-2 border-[#4F46E5] shadow-glow'
                      : 'surface-card'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold">{plan.name}</h3>
                      {plan.popular && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#06B6D4]/20 text-[#06B6D4] border border-[#06B6D4]/30">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-sm mt-2 ${
                        plan.popular ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {plan.desc}
                    </p>
                    <div className="my-6 flex items-baseline gap-1.5">
                      <span className="text-4xl font-extrabold">${price}</span>
                      <span
                        className={`text-sm ${
                          plan.popular ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        / month
                      </span>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/signup"
                    className={`w-full py-3 rounded-xl text-center font-semibold text-sm transition-all ${
                      plan.popular
                        ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white hover:opacity-95'
                        : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90'
                    }`}
                  >
                    Get Started with {plan.name}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security & Trust Architecture */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="surface-card rounded-3xl p-8 lg:p-12 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-[#10B981] text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" /> Security-First Engineering
              </div>
              <h2 className="text-3xl font-extrabold">
                Hardened Against Modern SaaS Threats
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Every request passes through strict CORS validation, Helmet CSP headers, tiered rate limiting, Zod schema sanitization, and role-verified middleware.
              </p>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Lock,
                  title: 'HttpOnly JWT Rotation',
                  desc: 'Short-lived access tokens & rotating refresh sessions stored outside browser JS.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Double-Submit CSRF',
                  desc: 'Timing-safe X-CSRF-Token verification on all state-changing operations.',
                },
                {
                  icon: Database,
                  title: 'Prisma Tenant Isolation',
                  desc: 'Strict userId ownership scoping + immutable security audit logging.',
                },
                {
                  icon: Zap,
                  title: 'Strict RBAC Enforcement',
                  desc: 'Server-side USER, ADMIN, and SUPER_ADMIN guards with brute-force lockouts.',
                },
              ].map((sec) => {
                const Icon = sec.icon;
                return (
                  <div
                    key={sec.title}
                    className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800/80"
                  >
                    <Icon className="w-5 h-5 text-[#06B6D4] mb-3" />
                    <h4 className="font-bold text-sm">{sec.title}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {sec.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Lead Capture */}
      <section className="py-20 bg-slate-100/70 dark:bg-[#0F172A]/60 border-t border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-3xl font-extrabold mb-6">Frequently Asked Questions</h2>
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="surface-card rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#4F46E5]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleLeadSubmit}
              className="surface-card rounded-3xl p-8 space-y-4 shadow-xl"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#06B6D4] uppercase tracking-wider">
                <Building2 className="w-4 h-4" /> Request Enterprise Onboarding
              </div>
              <h3 className="text-2xl font-bold">Talk with JahanSaaS Solutions</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={lead.name}
                  onChange={(e) => setLead({ ...lead, name: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email"
                  value={lead.email}
                  onChange={(e) => setLead({ ...lead, email: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Organization Name"
                  value={lead.company}
                  onChange={(e) => setLead({ ...lead, company: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
                <select
                  value={lead.vertical}
                  onChange={(e) => setLead({ ...lead, vertical: e.target.value as VerticalType })}
                  className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                >
                  <option value="PHARMACY">Pharmacy / Medical Store</option>
                  <option value="SCHOOL">School / Academy</option>
                  <option value="CLINIC">Clinic / Healthcare</option>
                  <option value="RETAIL">Retail / POS</option>
                  <option value="ENTERPRISE">Enterprise ERP</option>
                </select>
              </div>
              <textarea
                rows={3}
                required
                minLength={10}
                placeholder="Tell us about your branches, seat count, or migration goals..."
                value={lead.message}
                onChange={(e) => setLead({ ...lead, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
              <button
                type="submit"
                disabled={sendingLead}
                className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-60"
              >
                {sendingLead ? 'Sending Inquiry...' : 'Send Inquiry'}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
