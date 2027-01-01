'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Mail, MessageCircle, Copy, Check, AlertCircle, ChevronDown } from 'lucide-react';
import { gsap, useGSAP } from '@/lib/gsap';

interface OrderConfiguratorProps {
  initialDescription?: string;
  initialAppType?: string;
  initialScopes?: string[];
  requestKey?: number;
}

const availableAppTypes = [
  { id: 'web', name: 'Frontend Web App' },
  { id: 'backend', name: 'Backend & APIs' },
  { id: 'saas', name: 'Full Stack SaaS' },
  { id: 'ai', name: 'AI Integration' },
  { id: 'mobile', name: 'Mobile App' },
  { id: 'desktop', name: 'Desktop & CAD' },
  { id: 'cli', name: 'CLI & DevOps' },
  { id: 'custom', name: 'Custom Software' },
  { id: 'api', name: 'API Gateway' },
];

const lifecycleScopeOptions = [
  'From Scratch to Production',
  'Existing Code Refactoring & Audit',
  'Bug Fixing & Performance Optimization',
  'Cloud Hosting & Maintenance (24/7)',
  'API & 3rd Party Integrations',
  'UI/UX Design & Design Systems',
];

export const OrderConfigurator: React.FC<OrderConfiguratorProps> = ({
  initialDescription = '',
  initialAppType = '',
  initialScopes = [],
  requestKey = 0,
}) => {
  const [selectedApps, setSelectedApps] = useState<string[]>(['Full Stack SaaS']);
  const [scopes, setScopes] = useState<string[]>([
    'From Scratch to Production',
    'Cloud Hosting & Maintenance (24/7)',
  ]);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [clientPhone, setClientPhone] = useState('');
  const [timeline, setTimeline] = useState('Standard (3-6 Weeks)');
  const [description, setDescription] = useState(initialDescription);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const toastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialDescription) {
      setDescription(initialDescription);
    }
  }, [initialDescription, requestKey]);

  useEffect(() => {
    if (initialAppType) {
      setSelectedApps((prev) => (prev.includes(initialAppType) ? prev : [...prev, initialAppType]));
    }
  }, [initialAppType, requestKey]);

  useEffect(() => {
    if (initialScopes && initialScopes.length > 0) {
      setScopes((prev) => Array.from(new Set([...prev, ...initialScopes])));
    }
  }, [initialScopes, requestKey]);

  useGSAP(
    () => {
      if (toastMessage && toastRef.current) {
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(
            toastRef.current,
            { y: 16, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.25,
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
            }
          );
        });
      }
    },
    { dependencies: [toastMessage] }
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const toggleAppType = (name: string) => {
    setSelectedApps((prev) =>
      prev.includes(name) ? prev.filter((a) => a !== name) : [...prev, name]
    );
  };

  const toggleScope = (scopeName: string) => {
    setScopes((prev) =>
      prev.includes(scopeName)
        ? prev.filter((s) => s !== scopeName)
        : [...prev, scopeName]
    );
  };

  const generateSpecificationText = (): string => {
    const appsText = selectedApps.join(', ') || 'Custom Application';
    const scopesText = scopes.map((s) => `- ${s}`).join('\n') || '- None specified';

    return `HDE Project Inquiry
-------------------
Name: ${clientName || 'Not specified'}
Email: ${clientEmail || 'Not specified'}
Phone / WhatsApp: ${clientPhone || 'Not specified'}
Timeline: ${timeline}

What to build:
- ${appsText}

Support needed:
${scopesText}

Project summary:
${description || 'Custom software project'}`;
  };

  const handleCopy = () => {
    const text = generateSpecificationText();
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        showToast('Project summary copied to clipboard.');
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {
        showToast('Please select and copy the summary manually.');
      });
  };

  const validateEmailValue = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address so we can reply.';
    }
    return null;
  };

  const handleSubmitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = clientEmail.trim();
    const validationErr = validateEmailValue(trimmedEmail);
    if (validationErr) {
      setEmailError(validationErr);
      showToast('Please enter a valid email address first.');
      emailInputRef.current?.focus();
      return;
    }

    setEmailError(null);
    setIsSubmitting(true);

    const specText = generateSpecificationText();
    const payload = {
      clientName,
      clientEmail: trimmedEmail,
      clientPhone,
      timeline,
      selectedApps,
      scopes,
      description,
      specText,
      timestamp: new Date().toISOString(),
    };

    let savedToDatabase = false;
    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        const result = await response.json();
        savedToDatabase = Boolean(result?.savedToDatabase);
      }
    } catch {
      console.log('Background API log completed');
    }

    const subject = encodeURIComponent(
      `Project Inquiry: ${selectedApps.join(', ')} - ${clientName || 'New inquiry'}`
    );
    const body = encodeURIComponent(specText);
    window.location.href = `mailto:thyagaraja1983@gmail.com?subject=${subject}&body=${body}`;

    setIsSubmitting(false);
    showToast(
      savedToDatabase
        ? 'Saved to database & opening your email app...'
        : 'Opening your email app with the summary...'
    );
  };

  const handleWhatsApp = () => {
    const specText = generateSpecificationText();
    const text = encodeURIComponent(specText);
    window.open(`https://wa.me/919113989237?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      ref={sectionRef}
      id="order"
      className="bg-bg-raised border-t border-line py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <div role="status" aria-live="polite" aria-atomic="true">
          {toastMessage && (
            <div
              ref={toastRef}
              className="fixed bottom-6 right-6 z-50 rounded-full bg-ink text-bg px-5 py-3 text-sm font-medium shadow-card-hover flex items-center gap-2"
            >
              <Check className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              <span>{toastMessage}</span>
            </div>
          )}
        </div>

        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2
            id="order-heading"
            className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink mb-3"
          >
            Start a project
          </h2>
          <p className="text-base sm:text-lg text-muted">
            Tell us what you want to build. We&apos;ll save your request and reply with an honest Yes or No.
          </p>
        </div>

        <form
          onSubmit={handleSubmitEmail}
          aria-labelledby="order-heading"
          noValidate
          className="rounded-3xl bg-bg border border-line shadow-card p-6 sm:p-10 space-y-8"
        >
          {/* Step 1: What to build */}
          <fieldset>
            <legend className="font-display font-semibold text-base text-ink mb-3">
              1. What do you want to build?
            </legend>
            <div className="flex flex-wrap gap-2">
              {availableAppTypes.map((app) => {
                const isSelected = selectedApps.includes(app.name);
                return (
                  <button
                    key={app.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleAppType(app.name)}
                    className={`px-4 min-h-[40px] rounded-full text-sm font-medium border transition-colors active:scale-[0.97] cursor-pointer ${
                      isSelected
                        ? 'bg-accent-soft text-accent-ink border-accent/50'
                        : 'bg-bg text-muted border-line hover:border-line-strong hover:text-ink'
                    }`}
                  >
                    {app.name}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Step 2: Scope checkboxes */}
          <fieldset className="pt-6 border-t border-line/80">
            <legend className="font-display font-semibold text-base text-ink mb-3">
              2. What help do you need?
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {lifecycleScopeOptions.map((scope, idx) => {
                const scopeId = `order-scope-${idx}`;
                const isChecked = scopes.includes(scope);
                return (
                  <label
                    key={scope}
                    htmlFor={scopeId}
                    className={`rounded-xl border px-3.5 py-3 min-h-[48px] flex items-center gap-3 cursor-pointer select-none transition-colors ${
                      isChecked
                        ? 'bg-accent-soft/60 border-accent/40 text-ink font-medium'
                        : 'bg-bg border-line text-muted hover:border-line-strong'
                    }`}
                  >
                    <input
                      id={scopeId}
                      type="checkbox"
                      name="scopes"
                      value={scope}
                      checked={isChecked}
                      onChange={() => toggleScope(scope)}
                      className="w-4 h-4 accent-[var(--accent)] cursor-pointer flex-shrink-0"
                    />
                    <span className="text-sm">{scope}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Step 3: Contact details */}
          <fieldset className="pt-6 border-t border-line/80 space-y-4">
            <legend className="font-display font-semibold text-base text-ink mb-1">
              3. Your details
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="order-client-name"
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  Name or company
                </label>
                <input
                  id="order-client-name"
                  name="clientName"
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Your name"
                  className="w-full min-h-[48px] rounded-xl bg-bg border border-line-strong text-ink text-base sm:text-sm px-3.5 py-2.5 focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="order-client-email"
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  Email address <span className="text-danger" aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailInputRef}
                  id="order-client-email"
                  name="clientEmail"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  value={clientEmail}
                  onChange={(e) => {
                    setClientEmail(e.target.value);
                    if (emailError && !validateEmailValue(e.target.value)) {
                      setEmailError(null);
                    }
                  }}
                  onBlur={(e) => {
                    if (e.target.value.trim().length > 0) {
                      setEmailError(validateEmailValue(e.target.value));
                    }
                  }}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={emailError ? 'client-email-error' : undefined}
                  className={`w-full min-h-[48px] rounded-xl bg-bg border text-ink text-base sm:text-sm px-3.5 py-2.5 transition-colors ${
                    emailError
                      ? 'border-danger focus:border-danger'
                      : 'border-line-strong focus:border-accent'
                  }`}
                />
                {emailError && (
                  <p
                    id="client-email-error"
                    className="text-sm text-danger mt-1.5 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>{emailError}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="order-client-phone"
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  Phone or WhatsApp <span className="text-muted font-normal">(optional)</span>
                </label>
                <input
                  id="order-client-phone"
                  name="clientPhone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  enterKeyHint="next"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="+91..."
                  className="w-full min-h-[48px] rounded-xl bg-bg border border-line-strong text-ink text-base sm:text-sm px-3.5 py-2.5 focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="order-timeline"
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  Target timeline
                </label>
                <select
                  id="order-timeline"
                  name="timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full min-h-[48px] rounded-xl bg-bg border border-line-strong text-ink text-base sm:text-sm px-3.5 py-2.5 focus:border-accent transition-colors cursor-pointer"
                >
                  <option value="Urgent (1-2 Weeks)">Urgent (1–2 weeks)</option>
                  <option value="Standard (3-6 Weeks)">Standard (3–6 weeks)</option>
                  <option value="Comprehensive (2-3 Months)">Comprehensive (2–3 months)</option>
                  <option value="Ongoing Retainer / Hosting">Ongoing support / hosting</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="order-description"
                className="block text-sm font-medium text-ink mb-1.5"
              >
                Project summary
              </label>
              <textarea
                id="order-description"
                name="description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe what you'd like to build, key features, or any issues with your current app..."
                className="w-full rounded-xl bg-bg border border-line-strong text-ink text-base sm:text-sm px-3.5 py-3 focus:border-accent transition-colors"
              />
            </div>
          </fieldset>

          {/* Collapsible Summary Preview */}
          <details className="group rounded-2xl bg-bg-raised border border-line px-4 py-3">
            <summary className="flex items-center justify-between gap-2 text-sm font-medium text-ink cursor-pointer select-none">
              <span>Preview request summary</span>
              <div className="flex items-center gap-3">
                <ChevronDown
                  className="w-4 h-4 text-muted transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </div>
            </summary>
            <div className="pt-3 space-y-2">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full border border-line bg-bg hover:bg-bg-sunken text-xs font-medium text-ink cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy text</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="rounded-xl bg-bg border border-line p-4 font-mono text-xs leading-relaxed text-ink overflow-x-auto whitespace-pre-wrap">
                {generateSpecificationText()}
              </pre>
            </div>
          </details>

          {/* Submit Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm sm:text-base font-medium transition-colors shadow-sm active:scale-[0.98] cursor-pointer disabled:opacity-60"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{isSubmitting ? 'Saving...' : 'Send request by email'}</span>
            </button>

            <button
              type="button"
              onClick={handleWhatsApp}
              className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full border border-line hover:border-line-strong bg-bg hover:bg-bg-sunken text-ink text-sm sm:text-base font-medium transition-colors active:scale-[0.98] cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-success" aria-hidden="true" />
              <span>Send on WhatsApp</span>
            </button>
          </div>

          <p className="text-center text-xs sm:text-sm text-muted">
            Or reach us directly at{' '}
            <a href="mailto:thyagaraja1983@gmail.com" className="text-accent hover:underline">
              thyagaraja1983@gmail.com
            </a>{' '}
            &middot;{' '}
            <a href="tel:+919113989237" className="text-accent hover:underline">
              +91 9113989237
            </a>
          </p>
        </form>
      </div>
    </section>
  );
};
