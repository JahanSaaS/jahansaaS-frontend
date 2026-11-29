import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Activity,
  Bell,
  CheckCircle2,
  CreditCard,
  KeyRound,
  Layers,
  LifeBuoy,
  Lock,
  Plus,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { apiRequest, type BillingCycle, type PlanTier, type VerticalType } from '../lib/api';
import { useAuth } from '../context/AuthContext';

interface OverviewResponse {
  profile: {
    id: string;
    name: string;
    email: string;
    role: string;
    vertical: VerticalType;
    companyName: string;
    phone: string | null;
    status: string;
    subscription: {
      planTier: PlanTier;
      billingCycle: BillingCycle;
      status: string;
      monthlyPriceCents: number;
      seatsLimit: number;
      storageLimitMb: number;
      apiCallsLimit: number;
      currentPeriodEnd: string;
    } | null;
    usageMetric: {
      apiCallsUsed: number;
      storageUsedMb: number;
      activeSeats: number;
      recordsCount: number;
    } | null;
  };
  invoices: {
    id: string;
    invoiceNumber: string;
    amountCents: number;
    status: string;
    description: string;
    issuedAt: string;
  }[];
  apiKeys: {
    id: string;
    name: string;
    keyPrefix: string;
    scopes: string;
    revokedAt: string | null;
    createdAt: string;
  }[];
  notifications: {
    id: string;
    title: string;
    message: string;
    type: string;
    read: boolean;
    createdAt: string;
  }[];
  tickets: {
    id: string;
    subject: string;
    category: string;
    priority: string;
    status: string;
    description: string;
    adminNotes: string | null;
    createdAt: string;
  }[];
  records: {
    id: string;
    vertical: VerticalType;
    title: string;
    code: string;
    status: string;
    metricLabel: string;
    metricValue: string;
    notes: string | null;
  }[];
}

type TabId = 'overview' | 'operations' | 'billing' | 'keys' | 'support' | 'settings';

const Dashboard: React.FC = () => {
  const { refreshUser } = useAuth();
  const [tab, setTab] = useState<TabId>('overview');
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [newKeyPlain, setNewKeyPlain] = useState<string | null>(null);

  const [recordForm, setRecordForm] = useState({
    vertical: 'PHARMACY' as VerticalType,
    title: '',
    code: '',
    status: 'ACTIVE' as 'ACTIVE' | 'ALERT' | 'PENDING' | 'COMPLETED',
    metricLabel: 'Stock Level',
    metricValue: '',
  });

  const [keyForm, setKeyForm] = useState({ name: '', scopes: 'read,write' as 'read' | 'read,write' | 'full' });
  const [ticketForm, setTicketForm] = useState({
    subject: '',
    category: 'TECHNICAL' as 'BILLING' | 'TECHNICAL' | 'SECURITY' | 'FEATURE',
    priority: 'MEDIUM' as 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT',
    description: '',
  });
  const [profileForm, setProfileForm] = useState({
    name: '',
    companyName: '',
    phone: '',
    vertical: 'PHARMACY' as VerticalType,
  });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });

  const loadOverview = useCallback(async () => {
    try {
      const res = await apiRequest<OverviewResponse>('/api/workspace/overview');
      setData(res);
      setProfileForm({
        name: res.profile.name,
        companyName: res.profile.companyName,
        phone: res.profile.phone || '',
        vertical: res.profile.vertical,
      });
      setRecordForm((prev) => ({ ...prev, vertical: res.profile.vertical }));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to load workspace');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  const handlePlanUpdate = async (planTier: PlanTier, billingCycle: BillingCycle) => {
    try {
      await apiRequest('/api/workspace/subscription', {
        method: 'POST',
        body: JSON.stringify({ planTier, billingCycle }),
      });
      toast.success(`Subscription switched to ${planTier} (${billingCycle})`);
      await loadOverview();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update plan');
    }
  };

  const handleCreateRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/api/workspace/records', {
        method: 'POST',
        body: JSON.stringify(recordForm),
      });
      toast.success('Workspace record created');
      setRecordForm((p) => ({ ...p, title: '', code: '', metricValue: '' }));
      await loadOverview();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to add record');
    }
  };

  const handleDeleteRecord = async (id: string) => {
    try {
      await apiRequest(`/api/workspace/records/${id}`, { method: 'DELETE' });
      toast.success('Record removed');
      await loadOverview();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const handleCreateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiRequest<{ plainTextKey: string }>('/api/workspace/api-keys', {
        method: 'POST',
        body: JSON.stringify(keyForm),
      });
      setNewKeyPlain(res.plainTextKey);
      setKeyForm({ name: '', scopes: 'read,write' });
      toast.success('API key generated — copy it now, it will not be shown again.');
      await loadOverview();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create API key');
    }
  };

  const handleRevokeKey = async (id: string) => {
    try {
      await apiRequest(`/api/workspace/api-keys/${id}`, { method: 'DELETE' });
      toast.success('API key revoked');
      await loadOverview();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Revoke failed');
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/api/workspace/tickets', {
        method: 'POST',
        body: JSON.stringify(ticketForm),
      });
      toast.success('Support ticket submitted');
      setTicketForm({ subject: '', category: 'TECHNICAL', priority: 'MEDIUM', description: '' });
      await loadOverview();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Ticket submission failed');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/api/workspace/profile', {
        method: 'PATCH',
        body: JSON.stringify(profileForm),
      });
      toast.success('Profile updated');
      await Promise.all([loadOverview(), refreshUser()]);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Profile update failed');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify(passwordForm),
      });
      toast.success('Password updated securely');
      setPasswordForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Password change failed');
    }
  };

  const markRead = async (id: string) => {
    await apiRequest(`/api/workspace/notifications/${id}/read`, { method: 'PATCH' });
    await loadOverview();
  };

  if (loading || !data) {
    return (
      <div className="min-h-screen pt-28 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-[#4F46E5] border-t-transparent animate-spin" />
      </div>
    );
  }

  const sub = data.profile.subscription;
  const usage = data.profile.usageMetric;
  const apiPct = sub && usage ? Math.min(100, Math.round((usage.apiCallsUsed / sub.apiCallsLimit) * 100)) : 0;
  const storagePct = sub && usage ? Math.min(100, Math.round((usage.storageUsedMb / sub.storageLimitMb) * 100)) : 0;
  const seatPct = sub && usage ? Math.min(100, Math.round((usage.activeSeats / sub.seatsLimit) * 100)) : 0;

  const tabs: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'operations', label: `${data.profile.vertical} Module`, icon: Layers },
    { id: 'billing', label: 'Plan & Invoices', icon: CreditCard },
    { id: 'keys', label: 'API Keys', icon: KeyRound },
    { id: 'support', label: 'Support', icon: LifeBuoy },
    { id: 'settings', label: 'Profile & Security', icon: UserIcon },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="surface-card rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#10B981]">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span>{data.profile.companyName} • {data.profile.vertical} Tenant</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Welcome, {data.profile.name}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-500/10 text-[#4F46E5] dark:text-[#06B6D4] border border-indigo-500/20">
              {sub?.planTier || 'STARTER'} PLAN ({sub?.status || 'ACTIVE'})
            </span>
            <span className="px-3.5 py-1.5 rounded-xl text-xs font-mono bg-slate-100 dark:bg-slate-800">
              ROLE: {data.profile.role}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white shadow-glow'
                    : 'surface-card text-slate-600 dark:text-slate-300 hover:border-[#4F46E5]/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Tab: Overview */}
        {tab === 'overview' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 surface-card rounded-3xl p-6 space-y-5">
              <h2 className="text-lg font-bold">Usage Meters &amp; Tenant Quotas</h2>
              {[
                { label: 'API Requests (30d)', used: usage?.apiCallsUsed || 0, limit: sub?.apiCallsLimit || 10000, pct: apiPct, unit: '' },
                { label: 'Encrypted Storage', used: usage?.storageUsedMb || 0, limit: sub?.storageLimitMb || 500, pct: storagePct, unit: ' MB' },
                { label: 'Active Team Seats', used: usage?.activeSeats || 1, limit: sub?.seatsLimit || 3, pct: seatPct, unit: '' },
              ].map((meter) => (
                <div key={meter.label} className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{meter.label}</span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {meter.used.toLocaleString()}{meter.unit} / {meter.limit.toLocaleString()}{meter.unit} ({meter.pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        meter.pct > 85 ? 'bg-[#F59E0B]' : 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4]'
                      }`}
                      style={{ width: `${meter.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 surface-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#06B6D4]" /> Notifications
                </h2>
                <span className="text-xs text-slate-500">
                  {data.notifications.filter((n) => !n.read).length} unread
                </span>
              </div>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {data.notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => !n.read && void markRead(n.id)}
                    className={`p-3.5 rounded-2xl border text-xs cursor-pointer transition-colors ${
                      n.read
                        ? 'bg-slate-50/50 dark:bg-slate-950/30 border-slate-200/60 dark:border-slate-800/60 opacity-75'
                        : 'bg-indigo-500/5 border-indigo-500/30'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span>{n.title}</span>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />}
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab: Vertical Operations */}
        {tab === 'operations' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form onSubmit={handleCreateRecord} className="lg:col-span-4 surface-card rounded-3xl p-6 space-y-4 h-fit">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#10B981]" /> Add Operational Record
              </h2>
              <select
                value={recordForm.vertical}
                onChange={(e) => setRecordForm({ ...recordForm, vertical: e.target.value as VerticalType })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              >
                <option value="PHARMACY">PHARMACY</option>
                <option value="SCHOOL">SCHOOL</option>
                <option value="CLINIC">CLINIC</option>
                <option value="RETAIL">RETAIL</option>
                <option value="ENTERPRISE">ENTERPRISE</option>
              </select>
              <input
                type="text"
                required
                placeholder="Item / Student / Patient / Branch Title"
                value={recordForm.title}
                onChange={(e) => setRecordForm({ ...recordForm, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Code (e.g. MED-401)"
                  value={recordForm.code}
                  onChange={(e) => setRecordForm({ ...recordForm, code: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
                />
                <select
                  value={recordForm.status}
                  onChange={(e) =>
                    setRecordForm({
                      ...recordForm,
                      status: e.target.value as 'ACTIVE' | 'ALERT' | 'PENDING' | 'COMPLETED',
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="ALERT">ALERT</option>
                  <option value="PENDING">PENDING</option>
                  <option value="COMPLETED">COMPLETED</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Metric Label"
                  value={recordForm.metricLabel}
                  onChange={(e) => setRecordForm({ ...recordForm, metricLabel: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Metric Value"
                  value={recordForm.metricValue}
                  onChange={(e) => setRecordForm({ ...recordForm, metricValue: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-sm"
              >
                Save Record
              </button>
            </form>

            <div className="lg:col-span-8 surface-card rounded-3xl p-6 space-y-4">
              <h2 className="text-lg font-bold">Live Tenant Records ({data.records.length})</h2>
              <div className="space-y-3">
                {data.records.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800">
                          {rec.code}
                        </span>
                        <span className="text-xs text-[#06B6D4] font-semibold">{rec.vertical}</span>
                      </div>
                      <p className="font-semibold mt-1">{rec.title}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-500">
                        {rec.metricLabel}: <strong className="text-slate-900 dark:text-white">{rec.metricValue}</strong>
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          rec.status === 'ALERT'
                            ? 'bg-amber-500/15 text-amber-500'
                            : 'bg-emerald-500/15 text-emerald-500'
                        }`}
                      >
                        {rec.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleDeleteRecord(rec.id)}
                        aria-label="Delete record"
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab: Billing & Invoices */}
        {tab === 'billing' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-5">
              {(['STARTER', 'PRO', 'ENTERPRISE'] as PlanTier[]).map((tier) => {
                const isCurrent = sub?.planTier === tier;
                return (
                  <div key={tier} className={`surface-card rounded-3xl p-6 ${isCurrent ? 'ring-2 ring-[#4F46E5]' : ''}`}>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-lg">{tier}</h3>
                      {isCurrent && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#10B981]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Active
                        </span>
                      )}
                    </div>
                    <p className="text-2xl font-extrabold mb-4">
                      {tier === 'STARTER' ? '$0' : tier === 'PRO' ? '$49' : '$199'}
                      <span className="text-xs font-normal text-slate-500"> / mo</span>
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => void handlePlanUpdate(tier, 'MONTHLY')}
                        className="flex-1 py-2 rounded-xl text-xs font-semibold bg-[#4F46E5] text-white"
                      >
                        Monthly
                      </button>
                      <button
                        type="button"
                        onClick={() => void handlePlanUpdate(tier, 'ANNUAL')}
                        className="flex-1 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700"
                      >
                        Annual (-20%)
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="surface-card rounded-3xl p-6">
              <h2 className="text-lg font-bold mb-4">Billing &amp; Invoice History</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="py-3 pr-4">Invoice</th>
                      <th className="py-3 pr-4">Description</th>
                      <th className="py-3 pr-4">Amount</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3">Issued</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                    {data.invoices.map((inv) => (
                      <tr key={inv.id}>
                        <td className="py-3 pr-4 font-mono text-xs">{inv.invoiceNumber}</td>
                        <td className="py-3 pr-4">{inv.description}</td>
                        <td className="py-3 pr-4 font-semibold">${(inv.amountCents / 100).toFixed(2)}</td>
                        <td className="py-3 pr-4">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-[#10B981]">
                            {inv.status}
                          </span>
                        </td>
                        <td className="py-3 text-xs text-slate-500">
                          {new Date(inv.issuedAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab: API Keys */}
        {tab === 'keys' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form onSubmit={handleCreateKey} className="lg:col-span-5 surface-card rounded-3xl p-6 space-y-4 h-fit">
              <h2 className="text-lg font-bold">Issue Scoped API Key</h2>
              <input
                type="text"
                required
                placeholder="Key Name (e.g. POS Scanner Webhook)"
                value={keyForm.name}
                onChange={(e) => setKeyForm({ ...keyForm, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              />
              <select
                value={keyForm.scopes}
                onChange={(e) => setKeyForm({ ...keyForm, scopes: e.target.value as 'read' | 'read,write' | 'full' })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              >
                <option value="read">read (Analytics &amp; Telemetry)</option>
                <option value="read,write">read,write (POS &amp; Records)</option>
                <option value="full">full (Workspace Automation)</option>
              </select>
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-sm"
              >
                Generate Key
              </button>
              {newKeyPlain && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs space-y-1">
                  <p className="font-bold text-[#10B981]">Copy your key now (shown once):</p>
                  <p className="font-mono break-all select-all">{newKeyPlain}</p>
                </div>
              )}
            </form>

            <div className="lg:col-span-7 surface-card rounded-3xl p-6 space-y-3">
              <h2 className="text-lg font-bold mb-2">Issued Keys</h2>
              {data.apiKeys.length === 0 ? (
                <p className="text-sm text-slate-500">No API keys created yet.</p>
              ) : (
                data.apiKeys.map((k) => (
                  <div
                    key={k.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-semibold text-sm">{k.name}</p>
                      <p className="font-mono text-xs text-slate-500 mt-0.5">
                        {k.keyPrefix}•••••••• • scopes: {k.scopes}
                      </p>
                    </div>
                    {k.revokedAt ? (
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-500">
                        Revoked
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void handleRevokeKey(k.id)}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-500 border border-rose-500/30 hover:bg-rose-500/10"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab: Support */}
        {tab === 'support' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form onSubmit={handleCreateTicket} className="lg:col-span-5 surface-card rounded-3xl p-6 space-y-4 h-fit">
              <h2 className="text-lg font-bold">Open Support Ticket</h2>
              <input
                type="text"
                required
                minLength={4}
                placeholder="Subject"
                value={ticketForm.subject}
                onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={ticketForm.category}
                  onChange={(e) => setTicketForm({ ...ticketForm, category: e.target.value as 'BILLING' | 'TECHNICAL' | 'SECURITY' | 'FEATURE' })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
                >
                  <option value="TECHNICAL">TECHNICAL</option>
                  <option value="BILLING">BILLING</option>
                  <option value="SECURITY">SECURITY</option>
                  <option value="FEATURE">FEATURE</option>
                </select>
                <select
                  value={ticketForm.priority}
                  onChange={(e) => setTicketForm({ ...ticketForm, priority: e.target.value as 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                  <option value="URGENT">URGENT</option>
                </select>
              </div>
              <textarea
                rows={4}
                required
                minLength={10}
                placeholder="Describe the issue..."
                value={ticketForm.description}
                onChange={(e) => setTicketForm({ ...ticketForm, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-sm"
              >
                Submit Ticket
              </button>
            </form>

            <div className="lg:col-span-7 surface-card rounded-3xl p-6 space-y-3">
              <h2 className="text-lg font-bold">Your Tickets ({data.tickets.length})</h2>
              {data.tickets.map((t) => (
                <div
                  key={t.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm">{t.subject}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/15 text-[#06B6D4]">
                      {t.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{t.description}</p>
                  {t.adminNotes && (
                    <p className="text-xs text-[#10B981] pt-1">Admin note: {t.adminNotes}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Profile & Security */}
        {tab === 'settings' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <form onSubmit={handleSaveProfile} className="surface-card rounded-3xl p-6 space-y-4">
              <h2 className="text-lg font-bold">Organization Profile</h2>
              <input
                type="text"
                required
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                placeholder="Full Name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              />
              <input
                type="text"
                required
                value={profileForm.companyName}
                onChange={(e) => setProfileForm({ ...profileForm, companyName: e.target.value })}
                placeholder="Organization Name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              />
              <input
                type="text"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                placeholder="Phone"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              />
              <select
                value={profileForm.vertical}
                onChange={(e) => setProfileForm({ ...profileForm, vertical: e.target.value as VerticalType })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              >
                <option value="PHARMACY">PHARMACY</option>
                <option value="SCHOOL">SCHOOL</option>
                <option value="CLINIC">CLINIC</option>
                <option value="RETAIL">RETAIL</option>
                <option value="ENTERPRISE">ENTERPRISE</option>
              </select>
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-sm"
              >
                Save Profile
              </button>
            </form>

            <form onSubmit={handleChangePassword} className="surface-card rounded-3xl p-6 space-y-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#4F46E5]" /> Rotate Account Password
              </h2>
              <input
                type="password"
                required
                placeholder="Current Password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              />
              <input
                type="password"
                required
                minLength={8}
                placeholder="New Strong Password (8+ chars, upper, lower, number)"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm"
              >
                Update Password
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
