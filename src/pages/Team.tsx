import React from 'react';
import { Mail } from 'lucide-react';
import { TiltCard3D } from '../components/3d/TiltCard3D';

const TEAM = [
  {
    name: 'Basit Ali Jahan',
    role: 'CEO & Founder',
    bio: 'Visionary leader with 5+ years of experience in enterprise software development.',
    email: 'basitalijahan@gmail.com',
    initials: 'BJ',
  },
  {
    name: 'Yaseen Sardar',
    role: 'Senior Web Developer',
    bio: 'Full-stack expert specializing in React, TypeScript, Node.js, and cloud architecture.',
    email: 'jahansaas.official@gmail.com',
    initials: 'YS',
  },
  {
    name: 'Aoon Abbass',
    role: 'Senior Flutter Developer',
    bio: 'Mobile specialist with 4+ years building cross-platform Flutter & React Native apps.',
    email: 'jahansaas.official@gmail.com',
    initials: 'AA',
  },
  {
    name: 'Hassan Khan',
    role: 'Marketing Head',
    bio: 'Digital marketing strategist and brand builder accelerating SaaS adoption.',
    email: 'jahansaas.official@gmail.com',
    initials: 'HK',
  },
  {
    name: 'Muneeb Bashir',
    role: 'Sales Head',
    bio: 'B2B partnerships lead helping schools, clinics, and pharmacies modernize operations.',
    email: 'jahansaas.official@gmail.com',
    initials: 'MB',
  },
  {
    name: 'Waqar Zai',
    role: 'Network & Security Specialist',
    bio: 'Infrastructure & network reliability specialist safeguarding tenant availability.',
    email: 'jahansaas.official@gmail.com',
    initials: 'WZ',
  },
  {
    name: 'Momina Waheed',
    role: 'Content Strategist',
    bio: 'Crafts clear product documentation, onboarding playbooks, and customer stories.',
    email: 'jahansaas.official@gmail.com',
    initials: 'MW',
  },
  {
    name: 'Jannat Jahan',
    role: 'Customer Success Manager',
    bio: 'Dedicated to client onboarding, training, and long-term platform success.',
    email: 'janniejahan@gmail.com',
    initials: 'JJ',
  },
];

const Team: React.FC = () => {
  return (
    <div className="pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
            Leadership &amp; Engineering
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Meet the <span className="gradient-text">JahanSaaS Team</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Builders, security engineers, and customer advocates delivering enterprise SaaS reliability.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member) => (
            <TiltCard3D key={member.name}>
              <div className="h-full surface-card rounded-3xl p-6 flex flex-col justify-between text-center">
                <div>
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] text-white font-extrabold text-2xl flex items-center justify-center shadow-glow mb-4">
                    {member.initials}
                  </div>
                  <h3 className="text-lg font-bold">{member.name}</h3>
                  <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mt-1 mb-3">
                    {member.role}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800 flex justify-center">
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Contact
                  </a>
                </div>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Team;
