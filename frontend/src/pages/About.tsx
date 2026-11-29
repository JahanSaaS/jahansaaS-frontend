import React from 'react';
import { Award, CheckCircle2, Globe2, HeartHandshake, Lightbulb, Rocket, ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    { icon: Award, title: 'Engineering Excellence', desc: 'Clean TypeScript architecture, predictable SLAs, and zero-compromise reliability.' },
    { icon: ShieldCheck, title: 'Security by Default', desc: 'HttpOnly sessions, CSRF verification, encrypted storage, and strict RBAC.' },
    { icon: HeartHandshake, title: 'Customer First', desc: 'Dedicated onboarding and responsive 24/7 support for every branch.' },
    { icon: Lightbulb, title: 'Continuous Innovation', desc: 'Automated expiry forecasting, live telemetry, and smart analytics.' },
    { icon: Globe2, title: 'Regional & Global Scale', desc: 'Born in Pakistan and architected for multi-region cloud workloads.' },
    { icon: Rocket, title: 'Frictionless Growth', desc: 'Upgrade seamlessly from a single store to 250+ enterprise seats.' },
  ];

  return (
    <div className="pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
            Our Story &amp; Mission
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Empowering Organizations Through{' '}
            <span className="gradient-text">Modern Cloud SaaS</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Since 2020, JahanSaaS Solutions has helped pharmacies, schools, clinics, and enterprises replace fragmented spreadsheets with unified, secure software.
          </p>
        </div>

        <div className="surface-card rounded-3xl p-8 lg:p-12 grid lg:grid-cols-2 gap-10 items-center mb-16">
          <div className="space-y-5">
            <h2 className="text-3xl font-extrabold">Simplify. Automate. Secure.</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              We believe enterprise-grade software should never require complex IT infrastructure or expose businesses to security risks. JahanSaaS pairs intuitive industry workflows with defense-in-depth engineering.
            </p>
            <div className="space-y-3">
              {[
                'Reduce manual administrative overhead by up to 60%',
                'Zero-waste pharmacy expiry alerts & automated school fee cycles',
                '99.98% cloud uptime across desktop, tablet & mobile PWA',
                '24/7 support headquartered in Haripur, Pakistan',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '2020', label: 'Founded' },
              { value: '100+', label: 'Organizations Served' },
              { value: '99.98%', label: 'Cloud Uptime' },
              { value: '24/7', label: 'Solutions Support' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 text-center"
              >
                <p className="text-3xl font-extrabold gradient-text">{stat.value}</p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((val) => {
            const Icon = val.icon;
            return (
              <div key={val.title} className="surface-card rounded-3xl p-6">
                <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-[#4F46E5] dark:text-[#06B6D4] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg mb-2">{val.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default About;
