import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowRight, Building2, CheckCircle2, Lock, Mail, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { VerticalType } from '../lib/api';

const Signup: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    companyName: '',
    vertical: 'PHARMACY' as VerticalType,
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const checks = [
    { label: '8+ characters', ok: form.password.length >= 8 },
    { label: 'Uppercase & lowercase', ok: /[A-Z]/.test(form.password) && /[a-z]/.test(form.password) },
    { label: 'Contains number', ok: /[0-9]/.test(form.password) },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success('Workspace provisioned! Welcome to JahanSaaS.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 flex items-center justify-center">
      <div className="max-w-lg w-full surface-card rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-7 bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white">
          <h1 className="text-2xl font-extrabold">Provision Your Cloud Workspace</h1>
          <p className="text-sm text-indigo-100 mt-1">
            Includes Starter tier, tenant isolation &amp; industry templates
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-7 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                minLength={2}
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
            </div>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="Work Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="relative">
              <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                minLength={2}
                placeholder="Organization Name"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
            </div>
            <select
              value={form.vertical}
              onChange={(e) => setForm({ ...form, vertical: e.target.value as VerticalType })}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            >
              <option value="PHARMACY">Pharmacy Vertical</option>
              <option value="SCHOOL">School Vertical</option>
              <option value="CLINIC">Clinic Vertical</option>
              <option value="RETAIL">Retail Vertical</option>
              <option value="ENTERPRISE">Enterprise ERP</option>
            </select>
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              minLength={8}
              placeholder="Strong Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            {checks.map((c) => (
              <span
                key={c.label}
                className={`inline-flex items-center gap-1 text-xs ${
                  c.ok ? 'text-[#10B981]' : 'text-slate-400'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> {c.label}
              </span>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-60"
          >
            {loading ? 'Provisioning...' : 'Create Free Account'}
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-center text-sm text-slate-600 dark:text-slate-400">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
