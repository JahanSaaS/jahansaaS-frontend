import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Activity,
  Flag,
  Inbox,
  Search,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { apiRequest, type PlanTier, type UserRole } from '../lib/api';
import { useAuth } from '../context/AuthContext';

interface AdminKpis {
  totalUsers: number;
  activeUsers: number;
  suspendedUsers: number;
  activeSubscriptions: number;
  mrrUsd: number;
  arrUsd: number;
  openTickets: number;
  newInquiries: number;
  securityAlerts24h: number;
  uptimeSla: string;
}

interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  vertical: string;
  companyName: string;
  status: 'ACTIVE' | 'SUSPENDED' | 'PENDING';
  subscription: {
    planTier: PlanTier;
    status: string;
    monthlyPriceCents: number;
  } | null;
}

interface AuditLogRow {
  id: string;
  actorEmail: string | null;
  action: string;
  targetType: string;
  ipAddress: string | null;
  severity: 'INFO' | 'WARN' | 'CRITICAL';
  createdAt: string;
}

interface FlagRow {
  key: string;
  name: string;
  description: string;
  enabled: boolean;
  rolloutPercent: number;
}

interface InquiryRow {
  id: string;
  name: string;
  email: string;
  company: string | null;
  vertical: string;
  subject: string;
  message: string;
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'ARCHIVED';
  createdAt: string;
}

type AdminTab = 'users' | 'audit' | 'flags' | 'inquiries';

const Admin: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [tab, setTab] = useState<AdminTab>('users');
  const [kpis, setKpis] = useState<AdminKpis | null>(null);
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [logs, setLogs] = useState<AuditLogRow[]>([]);
  const [flags, setFlags] = useState<FlagRow[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    try {
      const [kpiRes, userRes, logRes, flagRes, inqRes] = await Promise.all([
        apiRequest<{ kpis: AdminKpis }>('/api/admin/overview'),
        apiRequest<{ users: AdminUserRow[] }>(
          `/api/admin/users?q=${encodeURIComponent(search)}&role=${encodeURIComponent(roleFilter)}`
        ),
        apiRequest<{ logs: AuditLogRow[] }>(
          `/api/admin/audit-logs?severity=${encodeURIComponent(severityFilter)}`
        ),
        apiRequest<{ flags: FlagRow[] }>('/api/admin/flags'),
        apiRequest<{ inquiries: InquiryRow[] }>('/api/admin/inquiries'),
      ]);
      setKpis(kpiRes.kpis);
      setUsers(userRes.users);
      setLogs(logRes.logs);
      setFlags(flagRes.flags);
      setInquiries(inqRes.inquiries);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to load Admin Console');
    } finally {
      setLoading(false);
    }
  }, [roleFilter, search, severityFilter]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const updateUser = async (
    id: string,
    patch: { role?: UserRole; status?: 'ACTIVE' | 'SUSPENDED'; planTier?: PlanTier }
  ) => {
    try {
      await apiRequest(`/api/admin/users/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
      toast.success('Tenant account updated');
      await loadAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Action rejected');
    }
  };

  const toggleFlag = async (key: string, enabled: boolean) => {
    try {
      await apiRequest(`/api/admin/flags/${key}`, {
        method: 'PATCH',
        body: JSON.stringify({ enabled }),
      });
      toast.success(`Flag ${key} ${enabled ? 'enabled' : 'disabled'}`);
      await loadAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Flag update failed');
    }
  };

  const updateInquiry = async (id: string, status: InquiryRow['status']) => {
    try {
      await apiRequest(`/api/admin/inquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      toast.success('Inquiry status updated');
      await loadAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Update failed');
    }
  };

  if (loading || !kpis) {
    return (
      <div className="min-h-screen pt-28 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-[#06B6D4] border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="surface-card rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#06B6D4]">
              <ShieldCheck className="w-4 h-4" /> JahanSaaS Executive Control Plane
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Admin Console</h1>
          </div>
          <span className="px-3.5 py-1.5 rounded-xl text-xs font-mono bg-emerald-500/10 text-[#10B981] border border-emerald-500/20">
            OPERATOR: {currentUser?.role} • SLA {kpis.uptimeSla}
          </span>
        </div>

        {/* Executive KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { label: 'Total Tenants', value: kpis.totalUsers, sub: `${kpis.activeUsers} active` },
            { label: 'Monthly MRR', value: `$${kpis.mrrUsd.toLocaleString()}`, sub: `ARR $${kpis.arrUsd.toLocaleString()}` },
            { label: 'Active Subs', value: kpis.activeSubscriptions, sub: `${kpis.suspendedUsers} suspended` },
            { label: 'Security Alerts (24h)', value: kpis.securityAlerts24h, sub: 'Audit telemetry' },
            { label: 'Open Queue', value: kpis.newInquiries + kpis.openTickets, sub: `${kpis.newInquiries} leads • ${kpis.openTickets} tickets` },
          ].map((card) => (
            <div key={card.label} className="surface-card rounded-2xl p-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{card.label}</p>
              <p className="text-2xl font-extrabold mt-1">{card.value}</p>
              <p className="text-[11px] text-[#06B6D4] mt-1">{card.sub}</p>
            </div>
          ))}
        </div>

        {/* Admin Navigation */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'users' as AdminTab, label: 'Users & Subscriptions', icon: Users },
            { id: 'audit' as AdminTab, label: 'Security Audit Logs', icon: ShieldAlert },
            { id: 'flags' as AdminTab, label: 'Feature Flags', icon: Flag },
            { id: 'inquiries' as AdminTab, label: 'Lead Inquiries', icon: Inbox },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  tab === t.id
                    ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white shadow-glow'
                    : 'surface-card text-slate-600 dark:text-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Users & RBAC Table */}
        {tab === 'users' && (
          <div className="surface-card rounded-3xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search user, email, company..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              >
                <option value="">All Roles</option>
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
                <option value="SUPER_ADMIN">SUPER_ADMIN</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="py-3 pr-4">Tenant</th>
                    <th className="py-3 pr-4">Vertical</th>
                    <th className="py-3 pr-4">Role</th>
                    <th className="py-3 pr-4">Plan</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email} • {u.companyName}</p>
                      </td>
                      <td className="py-3.5 pr-4 text-xs font-mono">{u.vertical}</td>
                      <td className="py-3.5 pr-4">
                        <select
                          value={u.role}
                          disabled={currentUser?.role !== 'SUPER_ADMIN'}
                          onChange={(e) => void updateUser(u.id, { role: e.target.value as UserRole })}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold disabled:opacity-60"
                        >
                          <option value="USER">USER</option>
                          <option value="ADMIN">ADMIN</option>
                          <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                        </select>
                      </td>
                      <td className="py-3.5 pr-4">
                        <select
                          value={u.subscription?.planTier || 'STARTER'}
                          onChange={(e) => void updateUser(u.id, { planTier: e.target.value as PlanTier })}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
                        >
                          <option value="STARTER">STARTER</option>
                          <option value="PRO">PRO</option>
                          <option value="ENTERPRISE">ENTERPRISE</option>
                        </select>
                      </td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            u.status === 'ACTIVE'
                              ? 'bg-emerald-500/15 text-[#10B981]'
                              : 'bg-rose-500/15 text-[#F43F5E]'
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="py-3.5">
                        {u.id !== currentUser?.id && (
                          <button
                            type="button"
                            onClick={() =>
                              void updateUser(u.id, {
                                status: u.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE',
                              })
                            }
                            className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                              u.status === 'ACTIVE'
                                ? 'border-rose-500/30 text-rose-500 hover:bg-rose-500/10'
                                : 'border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10'
                            }`}
                          >
                            {u.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Security Audit Logs */}
        {tab === 'audit' && (
          <div className="surface-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#06B6D4]" /> Immutable Security Audit Stream
              </h2>
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
              >
                <option value="">All Severities</option>
                <option value="INFO">INFO</option>
                <option value="WARN">WARN</option>
                <option value="CRITICAL">CRITICAL</option>
              </select>
            </div>

            <div className="space-y-2.5">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-0.5 rounded font-mono font-semibold ${
                        log.severity === 'CRITICAL'
                          ? 'bg-rose-500/15 text-rose-500'
                          : log.severity === 'WARN'
                          ? 'bg-amber-500/15 text-amber-500'
                          : 'bg-cyan-500/15 text-[#06B6D4]'
                      }`}
                    >
                      {log.severity}
                    </span>
                    <span className="font-mono font-bold">{log.action}</span>
                    <span className="text-slate-500">{log.actorEmail || 'system'}</span>
                  </div>
                  <span className="font-mono text-slate-400">
                    {log.ipAddress || 'local'} • {new Date(log.createdAt).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Feature Flags */}
        {tab === 'flags' && (
          <div className="grid md:grid-cols-2 gap-5">
            {flags.map((flag) => (
              <div key={flag.key} className="surface-card rounded-3xl p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#06B6D4]">{flag.key}</p>
                  <h3 className="font-bold text-base mt-1">{flag.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{flag.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void toggleFlag(flag.key, !flag.enabled)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                    flag.enabled
                      ? 'bg-emerald-500/15 text-[#10B981] border border-emerald-500/30'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {flag.enabled ? 'ENABLED' : 'DISABLED'}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Lead Inquiries */}
        {tab === 'inquiries' && (
          <div className="surface-card rounded-3xl p-6 space-y-4">
            <h2 className="text-lg font-bold">Enterprise Lead Pipeline</h2>
            <div className="space-y-3">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">{inq.subject}</span>
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-indigo-500/10 text-[#4F46E5] dark:text-[#06B6D4]">
                        {inq.vertical}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {inq.name} ({inq.email}) {inq.company ? `• ${inq.company}` : ''}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{inq.message}</p>
                  </div>
                  <select
                    value={inq.status}
                    onChange={(e) => void updateInquiry(inq.id, e.target.value as InquiryRow['status'])}
                    className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shrink-0"
                  >
                    <option value="NEW">NEW</option>
                    <option value="CONTACTED">CONTACTED</option>
                    <option value="QUALIFIED">QUALIFIED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
