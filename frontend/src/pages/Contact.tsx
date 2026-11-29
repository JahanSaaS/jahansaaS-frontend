import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { apiRequest, type VerticalType } from '../lib/api';

const Contact: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    vertical: 'ENTERPRISE' as VerticalType,
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiRequest<{ success: boolean; message: string }>('/api/contact', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      toast.success(res.message);
      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        vertical: 'ENTERPRISE',
        subject: '',
        message: '',
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Connect with <span className="gradient-text">JahanSaaS Solutions</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Schedule a guided product walkthrough, request custom enterprise pricing, or reach our engineering support desk.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 surface-card rounded-3xl p-8 space-y-4"
          >
            <h2 className="text-xl font-bold mb-2">Send an Inquiry</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
              <input
                type="email"
                required
                placeholder="Work Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Phone (Optional)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
              <input
                type="text"
                placeholder="Organization / Brand"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <select
                value={form.vertical}
                onChange={(e) => setForm({ ...form, vertical: e.target.value as VerticalType })}
                className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              >
                <option value="PHARMACY">Pharmacy Management</option>
                <option value="SCHOOL">School ERP</option>
                <option value="CLINIC">Clinic Operations</option>
                <option value="RETAIL">Retail POS</option>
                <option value="ENTERPRISE">Enterprise Cloud</option>
              </select>
              <input
                type="text"
                required
                minLength={3}
                placeholder="Subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
            </div>

            <textarea
              rows={5}
              required
              minLength={10}
              placeholder="Describe your operational requirements..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : 'Submit Inquiry'}
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="lg:col-span-5 rounded-3xl p-8 bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] text-white flex flex-col justify-between shadow-glow">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Direct Channels</h2>
              <p className="text-indigo-100 text-sm leading-relaxed">
                All inquiries are logged directly into the JahanSaaS Admin Lead Pipeline for fast triage.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-indigo-100">Email</p>
                    <p className="font-semibold text-sm">jahansaas.official@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-indigo-100">Phone</p>
                    <p className="font-semibold text-sm">+92 318 1819605</p>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-indigo-100">Headquarters</p>
                    <p className="font-semibold text-sm">Haripur, Pakistan</p>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-indigo-100">Response SLA</p>
                    <p className="font-semibold text-sm">24/7 Priority Cloud Desk</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 p-4 rounded-2xl bg-white/10 text-xs text-indigo-50">
              Enterprise migrations include zero-downtime data import and team RBAC setup.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
