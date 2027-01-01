'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LogOut, Plus, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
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
          text: 'Project request saved.',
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
      setStatusMessage({ type: 'success', text: 'Request marked as withdrawn.' });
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
    setStatusMessage({ type: 'success', text: 'Request deleted.' });
  };

  return (
    <div className="min-h-screen bg-bg-raised text-ink flex flex-col">
      <header className="border-b border-line bg-bg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[64px] py-2 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" aria-label="HDE Software Solutions Home">
              <HDELogo size={32} />
            </Link>
            <span className="hidden sm:inline text-xs font-medium px-2.5 py-1 rounded-full bg-accent-soft text-accent-ink">
              Client Portal
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-sm text-muted">{userEmail}</span>
            <Link
              href="/"
              className="px-4 h-9 inline-flex items-center rounded-full border border-line hover:bg-bg-sunken text-sm font-medium text-ink transition-colors"
            >
              Home
            </Link>
            <form action="/auth/signout" method="post">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm font-medium transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Log out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
        <div>
          <h1 className="font-display font-semibold text-3xl tracking-tight text-ink">
            Your project requests
          </h1>
          <p className="text-sm text-muted mt-1">Signed in as {userEmail}</p>
        </div>

        {statusMessage && (
          <div
            role={statusMessage.type === 'error' ? 'alert' : 'status'}
            aria-live="polite"
            className={`rounded-2xl border p-4 text-sm flex items-center gap-2 ${
              statusMessage.type === 'error'
                ? 'border-danger/40 bg-bg text-danger'
                : 'border-success/40 bg-success-soft text-success'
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
          <section
            aria-labelledby="new-inquiry-heading"
            className="lg:col-span-5 rounded-3xl border border-line bg-bg shadow-card p-6 sm:p-7"
          >
            <h2
              id="new-inquiry-heading"
              className="font-display font-semibold text-lg text-ink mb-5"
            >
              New request
            </h2>

            <form onSubmit={handleCreateOrder} className="space-y-4">
              <div>
                <label
                  htmlFor="dash-client-name"
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  Name or company
                </label>
                <input
                  id="dash-client-name"
                  name="clientName"
                  type="text"
                  autoComplete="name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Your company or name"
                  className="w-full min-h-[46px] rounded-xl bg-bg border border-line-strong text-ink text-base sm:text-sm px-3.5 py-2.5 focus:border-accent transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="dash-phone"
                    className="block text-sm font-medium text-ink mb-1.5"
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
                    className="w-full min-h-[46px] rounded-xl bg-bg border border-line-strong text-ink text-base sm:text-sm px-3.5 py-2.5 focus:border-accent transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dash-timeline"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    Timeline
                  </label>
                  <select
                    id="dash-timeline"
                    name="timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl bg-bg border border-line-strong text-ink text-base sm:text-sm px-3.5 py-2.5 focus:border-accent transition-colors"
                  >
                    <option value="Urgent (1-2 Weeks)">Urgent (1–2 weeks)</option>
                    <option value="Standard (3-6 Weeks)">Standard (3–6 weeks)</option>
                    <option value="Comprehensive (2-3 Months)">Comprehensive (2–3 months)</option>
                    <option value="Ongoing Retainer / Hosting">Ongoing support / hosting</option>
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className="text-sm font-medium text-ink mb-2">App type</legend>
                <div className="flex flex-wrap gap-1.5">
                  {APP_OPTIONS.map((appName) => {
                    const active = selectedApps.includes(appName);
                    return (
                      <button
                        key={appName}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleApp(appName)}
                        className={`px-3 min-h-[34px] rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                          active
                            ? 'bg-accent-soft text-accent-ink border-accent/40'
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
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  Project summary <span className="text-danger" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="dash-description"
                  name="description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what you want to build..."
                  className="w-full rounded-xl bg-bg border border-line-strong text-ink text-base sm:text-sm px-3.5 py-3 focus:border-accent transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full h-11 rounded-full inline-flex items-center justify-center gap-2 bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm font-medium transition-colors cursor-pointer disabled:opacity-60"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{isSaving ? 'Saving...' : 'Save request'}</span>
              </button>
            </form>
          </section>

          <section aria-labelledby="saved-inquiries-heading" className="lg:col-span-7 space-y-4">
            <h2
              id="saved-inquiries-heading"
              className="font-display font-semibold text-lg text-ink"
            >
              Saved requests ({orders.length})
            </h2>

            {orders.length === 0 ? (
              <div className="rounded-2xl border border-line bg-bg p-8 text-center text-sm text-muted">
                No saved requests yet. Add one using the form.
              </div>
            ) : (
              <ul className="space-y-4">
                {orders.map((order) => (
                  <li
                    key={order.id}
                    className="rounded-2xl border border-line bg-bg p-5 space-y-3 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-line/80">
                      <span className="font-medium text-ink">
                        {order.client_name || order.client_email}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-accent-soft text-accent-ink capitalize">
                          {order.status}
                        </span>
                        <span className="text-xs text-muted">
                          {new Date(order.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {order.selected_apps?.map((app) => (
                        <span
                          key={app}
                          className="text-xs px-2.5 py-1 rounded-full bg-bg-sunken text-muted"
                        >
                          {app}
                        </span>
                      ))}
                      <span className="text-xs px-2.5 py-1 rounded-full bg-bg-sunken text-muted">
                        {order.timeline}
                      </span>
                    </div>

                    <p className="text-sm text-muted whitespace-pre-line leading-relaxed">
                      {order.description || 'No additional notes provided.'}
                    </p>

                    <div className="pt-3 border-t border-line/80 flex items-center justify-end gap-2">
                      {order.status !== 'withdrawn' && (
                        <button
                          type="button"
                          onClick={() => handleWithdrawOrder(order.id)}
                          className="px-3.5 h-8 rounded-full border border-line hover:bg-bg-sunken text-xs font-medium text-muted hover:text-ink transition-colors cursor-pointer"
                        >
                          Withdraw
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteOrder(order.id)}
                        aria-label={`Delete request from ${new Date(order.created_at).toLocaleDateString()}`}
                        className="inline-flex items-center gap-1 px-3.5 h-8 rounded-full border border-line hover:border-danger/60 text-xs font-medium text-muted hover:text-danger transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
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
  );
};
