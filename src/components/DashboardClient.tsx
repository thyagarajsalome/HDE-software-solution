'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { HDELogo } from './HDELogo';

export interface OrderRecord {
  id: string;
  user_id: string | null;
  client_name: string;
  client_email: string;
  client_phone: string;
  timeline: string;
  selected_apps: string[];
  scopes: string[];
  description: string;
  status: string;
  created_at: string;
}

interface DashboardClientProps {
  userId: string;
  userEmail: string;
  initialOrders: OrderRecord[];
}

const APP_OPTIONS = [
  'Frontend Web App',
  'Backend & APIs',
  'Full Stack SaaS',
  'AI Integration',
  'Mobile App',
  'Desktop & CAD',
  'CLI & DevOps',
  'Custom Software',
  'API Gateway',
];

export const DashboardClient: React.FC<DashboardClientProps> = ({
  userId,
  userEmail,
  initialOrders,
}) => {
  const [orders, setOrders] = useState<OrderRecord[]>(initialOrders);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [timeline, setTimeline] = useState('Standard (3-6 Weeks)');
  const [selectedApps, setSelectedApps] = useState<string[]>(['Full Stack SaaS']);
  const [description, setDescription] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const toggleApp = (appName: string) => {
    setSelectedApps((prev) =>
      prev.includes(appName) ? prev.filter((item) => item !== appName) : [...prev, appName]
    );
  };

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!description.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please describe your project requirements before saving.',
      });
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setStatusMessage({
        type: 'error',
        text: 'Supabase client is unavailable. Check environment variables.',
      });
      return;
    }

    setIsSaving(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .insert({
          user_id: userId,
          client_name: clientName.trim() || userEmail,
          client_email: userEmail,
          client_phone: clientPhone.trim(),
          timeline,
          selected_apps: selectedApps.length > 0 ? selectedApps : ['Custom Software'],
          scopes: ['From Scratch to Production'],
          description: description.trim(),
          status: 'submitted',
        })
        .select('*')
        .single();

      if (error) {
        setStatusMessage({ type: 'error', text: error.message });
        return;
      }

      if (data) {
        setOrders((prev) => [data as OrderRecord, ...prev]);
        setDescription('');
        setClientPhone('');
        setStatusMessage({
          type: 'success',
          text: 'Project inquiry saved securely to PostgreSQL.',
        });
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleWithdrawOrder = async (orderId: string) => {
    setStatusMessage(null);
    const supabase = createClient();
    if (!supabase) return;

    const { data, error } = await supabase
      .from('orders')
      .update({ status: 'withdrawn' })
      .eq('id', orderId)
      .eq('user_id', userId)
      .select('*')
      .single();

    if (error) {
      setStatusMessage({ type: 'error', text: error.message });
      return;
    }

    if (data) {
      setOrders((prev) =>
        prev.map((row) => (row.id === orderId ? (data as OrderRecord) : row))
      );
      setStatusMessage({ type: 'success', text: 'Inquiry marked as withdrawn.' });
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    setStatusMessage(null);
    const supabase = createClient();
    if (!supabase) return;

    const { error } = await supabase
      .from('orders')
      .delete()
      .eq('id', orderId)
      .eq('user_id', userId);

    if (error) {
      setStatusMessage({ type: 'error', text: error.message });
      return;
    }

    setOrders((prev) => prev.filter((row) => row.id !== orderId));
    setStatusMessage({ type: 'success', text: 'Inquiry deleted from database.' });
  };

  return (
    <div className="min-h-screen bg-bg text-ink">
      <div className="max-w-[1440px] mx-auto border-x border-line min-h-screen flex flex-col">
        <header className="border-b border-line bg-bg/90 sticky top-0 z-30 backdrop-blur-md">
          <div className="px-4 sm:px-6 lg:px-8 min-h-[72px] py-2 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link href="/" aria-label="HDE Software Studio Home">
                <HDELogo size={36} />
              </Link>
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 border border-line text-accent">
                CLIENT PORTAL
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden md:inline font-mono text-xs text-muted">
                {userEmail}
              </span>
              <Link
                href="/"
                className="px-3 min-h-[38px] inline-flex items-center border border-line hover:border-line-strong font-mono text-[11px] uppercase tracking-[0.12em] text-muted hover:text-ink transition-colors"
              >
                Studio Home
              </Link>
              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 min-h-[38px] bg-invert-bg text-invert-fg font-mono text-[11px] uppercase tracking-[0.14em] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Log Out</span>
                </button>
              </form>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-12 py-12 max-w-6xl w-full mx-auto space-y-10 text-left">
          <div className="border-b border-line pb-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted mb-2">
              [ AUTHENTICATED WORKSPACE // {userEmail} ]
            </div>
            <h1 className="font-display uppercase text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Your Project Inquiries &amp; Database Records
            </h1>
          </div>

          {statusMessage && (
            <div
              role={statusMessage.type === 'error' ? 'alert' : 'status'}
              aria-live="polite"
              className={`border p-3.5 font-mono text-xs flex items-center gap-2 ${
                statusMessage.type === 'error'
                  ? 'border-rose-500/60 bg-bg-sunken text-rose-500'
                  : 'border-emerald-500/50 bg-bg-sunken text-emerald-500'
              }`}
            >
              {statusMessage.type === 'error' ? (
                <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: New Database Entry Form */}
            <section
              aria-labelledby="new-inquiry-heading"
              className="lg:col-span-5 border border-line bg-bg-raised p-6"
            >
              <h2
                id="new-inquiry-heading"
                className="font-display uppercase text-lg font-bold text-ink pb-3 mb-5 border-b border-line"
              >
                Submit &amp; Store New Inquiry
              </h2>

              <form onSubmit={handleCreateOrder} className="space-y-4">
                <div>
                  <label
                    htmlFor="dash-client-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                  >
                    Name / Organization
                  </label>
                  <input
                    id="dash-client-name"
                    name="clientName"
                    type="text"
                    autoComplete="name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Acme Engineering"
                    className="w-full min-h-[48px] bg-bg-sunken border border-line-strong/70 text-ink font-mono text-base sm:text-sm p-3 focus:border-ink transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="dash-phone"
                      className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="dash-phone"
                      name="clientPhone"
                      type="tel"
                      autoComplete="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+91..."
                      className="w-full min-h-[48px] bg-bg-sunken border border-line-strong/70 text-ink font-mono text-base sm:text-sm p-3 focus:border-ink transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dash-timeline"
                      className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                    >
                      Timeline
                    </label>
                    <select
                      id="dash-timeline"
                      name="timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full min-h-[48px] bg-bg-sunken border border-line-strong/70 text-ink font-mono text-base sm:text-sm p-3 focus:border-ink transition-colors"
                    >
                      <option value="Urgent (1-2 Weeks)">Urgent (1-2 Weeks)</option>
                      <option value="Standard (3-6 Weeks)">Standard (3-6 Weeks)</option>
                      <option value="Comprehensive (2-3 Months)">Comprehensive (2-3 Months)</option>
                      <option value="Ongoing Retainer / Hosting">Ongoing Retainer / Hosting</option>
                    </select>
                  </div>
                </div>

                <fieldset>
                  <legend className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                    Application Stack
                  </legend>
                  <div className="flex flex-wrap gap-1.5">
                    {APP_OPTIONS.map((appName) => {
                      const active = selectedApps.includes(appName);
                      return (
                        <button
                          key={appName}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleApp(appName)}
                          className={`px-2.5 min-h-[34px] font-mono text-[10px] uppercase tracking-wider border cursor-pointer transition-colors ${
                            active
                              ? 'bg-invert-bg text-invert-fg border-invert-bg font-semibold'
                              : 'bg-bg text-muted border-line hover:border-line-strong hover:text-ink'
                          }`}
                        >
                          {appName}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="dash-description"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                  >
                    Project Requirements <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="dash-description"
                    name="description"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe features, integrations, and goals..."
                    className="w-full bg-bg-sunken border border-line-strong/70 text-ink font-mono text-base sm:text-sm p-3 focus:border-ink transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="btn-sheen w-full inline-flex items-center justify-center gap-2 px-5 min-h-[48px] py-3 bg-invert-bg text-invert-fg font-mono uppercase text-[11px] tracking-[0.14em] font-semibold hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>{isSaving ? 'Saving to Database...' : 'Save Project Inquiry'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </form>
            </section>

            {/* Right: Stored Inquiries List */}
            <section
              aria-labelledby="saved-inquiries-heading"
              className="lg:col-span-7 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h2
                  id="saved-inquiries-heading"
                  className="font-display uppercase text-lg font-bold text-ink"
                >
                  Stored Inquiries ({orders.length})
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-wider text-faint">
                  RLS Enforced &bull; PostgreSQL
                </span>
              </div>

              {orders.length === 0 ? (
                <div className="border border-line bg-bg-raised p-8 text-center font-mono text-xs text-muted">
                  No stored inquiries yet. Submit the form on the left or configure a project on the studio page.
                </div>
              ) : (
                <ul className="space-y-4">
                  {orders.map((order) => (
                    <li
                      key={order.id}
                      className="border border-line bg-bg-raised p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-line">
                        <div className="font-mono text-xs font-bold text-ink">
                          {order.client_name || order.client_email}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-line text-accent">
                            {order.status}
                          </span>
                          <span className="font-mono text-[10px] text-faint">
                            {new Date(order.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {order.selected_apps?.map((app) => (
                          <span
                            key={app}
                            className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-line bg-bg text-muted"
                          >
                            {app}
                          </span>
                        ))}
                        <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-line text-faint">
                          {order.timeline}
                        </span>
                      </div>

                      <p className="font-sans text-xs sm:text-sm text-muted whitespace-pre-line">
                        {order.description || 'No additional notes provided.'}
                      </p>

                      <div className="pt-3 border-t border-line flex items-center justify-end gap-2">
                        {order.status !== 'withdrawn' && (
                          <button
                            type="button"
                            onClick={() => handleWithdrawOrder(order.id)}
                            className="px-3 min-h-[34px] border border-line hover:border-line-strong font-mono text-[10px] uppercase tracking-wider text-muted hover:text-ink transition-colors cursor-pointer"
                          >
                            Withdraw
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteOrder(order.id)}
                          aria-label={`Delete inquiry from ${new Date(order.created_at).toLocaleDateString()}`}
                          className="inline-flex items-center gap-1 px-3 min-h-[34px] border border-line hover:border-rose-500/70 font-mono text-[10px] uppercase tracking-wider text-muted hover:text-rose-500 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};
