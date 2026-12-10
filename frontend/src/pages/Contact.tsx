import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { apiRequest, type VerticalType } from '@/lib/api';
import { SITE_CONFIG } from '@/lib/siteConfig';

export const Contact: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    vertical: 'PHARMACY' as VerticalType,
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
      toast.success(res.message || 'Message received by our team!');
      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        vertical: 'PHARMACY',
        subject: '',
        message: '',
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to submit inquiry');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#F6F3EC] text-[#0A1628] dark:bg-[#0A1628] dark:text-[#F6F3EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#1E6F78] dark:text-[#C8A45D]">
            Direct Team Channel
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Message the <span className="text-[#1E6F78] dark:text-[#C8A45D]">JahanSaaS Team</span>
          </h1>
          <p className="mt-4 text-base text-[#0A1628]/75 dark:text-[#F6F3EC]/75">
            Discuss pharmacy, school, or business firm deployments with our team—or jump straight to our separate live product portal.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="surface-card rounded-2xl p-6 space-y-5">
              <div className="inline-flex items-center gap-3 bg-white rounded-xl px-3 py-2 border border-[#0A1628]/10">
                <img
                  src="/logo.png.jpeg"
                  alt="JahanSaaS Solutions"
                  className="h-10 w-auto object-contain"
                />
              </div>

              <h2 className="text-xl font-bold">Direct Channels</h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1E6F78] dark:text-[#C8A45D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Headquarters</p>
                    <p className="text-[#0A1628]/70 dark:text-[#F6F3EC]/70">{SITE_CONFIG.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#1E6F78] dark:text-[#C8A45D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Phone / Direct Messaging</p>
                    <p className="text-[#0A1628]/70 dark:text-[#F6F3EC]/70">{SITE_CONFIG.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#1E6F78] dark:text-[#C8A45D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Official Email</p>
                    <p className="text-[#0A1628]/70 dark:text-[#F6F3EC]/70">{SITE_CONFIG.email}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#0A1628]/10 dark:border-[#F6F3EC]/10 space-y-2.5">
                <a
                  href={SITE_CONFIG.teamMessageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#1E6F78] text-[#F6F3EC] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Instant Team Message</span>
                </a>
                <a
                  href={SITE_CONFIG.productPortalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-4 rounded-xl border border-[#0A1628]/20 dark:border-[#F6F3EC]/20 font-semibold text-sm flex items-center justify-center gap-2 hover:border-[#C8A45D] transition-colors"
                >
                  <span>Open Live Product Portal</span>
                  <ArrowUpRight className="w-4 h-4 text-[#1E6F78] dark:text-[#C8A45D]" />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Full Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ayesha Siddiqui"
                  className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Email *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="ayesha@organization.com"
                  className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Phone</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+92 300 0000000"
                  className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Organization</label>
                <input
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Beacon Academy / Pharmacy"
                  className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Sector</label>
                <select
                  value={form.vertical}
                  onChange={(e) => setForm({ ...form, vertical: e.target.value as VerticalType })}
                  className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
                >
                  <option value="PHARMACY">Pharmacy</option>
                  <option value="SCHOOL">School / Academy</option>
                  <option value="ENTERPRISE">Business Firm</option>
                  <option value="CLINIC">Clinic</option>
                  <option value="RETAIL">Retail</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Subject *</label>
              <input
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Schedule a walkthrough or request a quote"
                className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Message *</label>
              <textarea
                required
                rows={5}
                minLength={10}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share your requirements, branch count, and timeline..."
                className="w-full rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white dark:bg-[#0A1628] px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6F78] dark:focus:border-[#C8A45D]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-[#0A1628] text-[#F6F3EC] dark:bg-[#C8A45D] dark:text-[#0A1628] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Sending Message...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
