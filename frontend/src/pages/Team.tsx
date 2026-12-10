import React from 'react';
import { Link } from 'react-router-dom';
import { Award, MessageSquare } from 'lucide-react';

const TEAM_MEMBERS = [
  {
    name: 'Basit Ali Jahan',
    role: 'Founder & Chief Executive Officer',
    bio: 'Leads platform architecture, enterprise security strategy, and multi-sector SaaS expansion.',
    initials: 'BA',
  },
  {
    name: 'Yaseen Sardar',
    role: 'Co-Founder & Head of Engineering',
    bio: 'Architects high-availability APIs, database clusters, and real-time operational telemetry.',
    initials: 'YS',
  },
  {
    name: 'Aoon Abbass',
    role: 'Lead Full-Stack Architect',
    bio: 'Builds responsive user interfaces, data pipelines, and cross-platform cloud integrations.',
    initials: 'AA',
  },
  {
    name: 'Hassan Khan',
    role: 'Head of Product Design',
    bio: 'Crafts executive user experiences and accessible design systems across desktop and mobile.',
    initials: 'HK',
  },
  {
    name: 'Muneeb Bashir',
    role: 'Cloud & DevOps Lead',
    bio: 'Manages CI/CD pipelines, container security, and automated disaster recovery.',
    initials: 'MB',
  },
  {
    name: 'Waqar Zai',
    role: 'Enterprise Solutions Director',
    bio: 'Guides pharmacy, school, and business firm onboarding with tailored workflow deployments.',
    initials: 'WZ',
  },
  {
    name: 'Momina Waheed',
    role: 'QA & Security Operations Lead',
    bio: 'Oversees automated security testing, compliance audits, and release verification.',
    initials: 'MW',
  },
  {
    name: 'Jannat Jahan',
    role: 'Customer Success & Operations',
    bio: 'Ensures smooth tenant onboarding, billing transparency, and rapid support resolution.',
    initials: 'JJ',
  },
];

export const Team: React.FC = () => {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#F6F3EC] text-[#0A1628] dark:bg-[#0A1628] dark:text-[#F6F3EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#1E6F78] dark:text-[#C8A45D]">
            Leadership &amp; Engineering
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">
            The Team Behind <span className="text-[#1E6F78] dark:text-[#C8A45D]">JahanSaaS</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#0A1628]/75 dark:text-[#F6F3EC]/75">
            Engineers, designers, and industry specialists committed to building dependable software for essential organizations.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="surface-card rounded-2xl p-6 text-center hover:border-[#C8A45D] transition-colors"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#0A1628] text-[#C8A45D] dark:bg-[#C8A45D] dark:text-[#0A1628] flex items-center justify-center text-lg font-extrabold shadow-sm">
                {member.initials}
              </div>
              <h2 className="mt-4 text-lg font-bold">{member.name}</h2>
              <p className="text-xs font-semibold text-[#1E6F78] dark:text-[#C8A45D] mt-0.5 flex items-center justify-center gap-1">
                <Award className="w-3.5 h-3.5 shrink-0" />
                <span>{member.role}</span>
              </p>
              <p className="mt-3 text-xs text-[#0A1628]/70 dark:text-[#F6F3EC]/70 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0A1628] text-[#F6F3EC] dark:bg-[#C8A45D] dark:text-[#0A1628] font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Message Our Leadership Team</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Team;
