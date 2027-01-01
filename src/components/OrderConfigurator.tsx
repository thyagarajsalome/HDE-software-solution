'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  MessageCircle,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Send,
} from 'lucide-react';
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

interface SubmissionState {
  savedToDatabase: boolean;
  notifiedByEmail: boolean;
  orderId: string | null;
  specText: string;
  email: string;
}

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
  const [website, setWebsite] = useState(''); // Honeypot field for bots
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState<SubmissionState | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const confirmationHeadingRef = useRef<HTMLHeadingElement>(null);
  const toastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialDescription) {
      setDescription(initialDescription);
      setSubmitted(null);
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

  useEffect(() => {
    if (submitted && confirmationHeadingRef.current) {
      confirmationHeadingRef.current.focus();
    }
  }, [submitted]);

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

  const handleCopy = (textOverride?: string) => {
    const text = textOverride ?? generateSpecificationText();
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

  const openMailClient = (specText: string) => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${selectedApps.join(', ') || 'Custom Software'} - ${clientName || 'New inquiry'}`
    );
    const body = encodeURIComponent(specText);
    window.location.href = `mailto:thyagaraja1983@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleWhatsApp = (textOverride?: string) => {
    const specText = textOverride ?? generateSpecificationText();
    const text = encodeURIComponent(specText);
    window.open(`https://wa.me/919113989237?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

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
      website,
      timestamp: new Date().toISOString(),
    };

    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        setSubmitError(
          result?.error || 'Could not send your request right now. Please try WhatsApp or email.'
        );
        return;
      }

      setSubmitted({
        savedToDatabase: Boolean(result?.savedToDatabase),
        notifiedByEmail: Boolean(result?.notifiedByEmail),
        orderId: typeof result?.orderId === 'string' ? result.orderId : null,
        specText,
        email: trimmedEmail,
      });

      showToast(
        result?.savedToDatabase
          ? 'Request saved. We will reply within 24 hours.'
          : 'Request prepared. Use WhatsApp or email below to send it.'
      );
    } catch {
      setSubmitError(
        'Network error while saving your request. You can still send it directly via WhatsApp or email below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setSubmitError(null);
    setDescription('');
    setClientPhone('');
  };

  return (
    <section
      ref={sectionRef}
      id="order"
      className="bg-bg border-t border-line py-20 px-4 sm:px-6 lg:px-8"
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
            Tell us what you want to build. We&apos;ll save your request and reply with an honest Yes or No within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="rounded-3xl bg-bg-raised border border-line shadow-card p-6 sm:p-10 text-center space-y-6">
            <div className="w-14 h-14 rounded-full bg-success-soft text-success flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
            </div>

            <div className="space-y-2 max-w-lg mx-auto">
              <h3
                ref={confirmationHeadingRef}
                tabIndex={-1}
                className="font-display font-semibold text-2xl sm:text-3xl text-ink outline-none"
              >
                {submitted.savedToDatabase
                  ? 'Request received!'
                  : 'Almost done — send your summary'}
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {submitted.savedToDatabase ? (
                  <>
                    We saved your project request and will reply to{' '}
                    <strong className="text-ink font-medium">{submitted.email}</strong> within 24 hours.
                  </>
                ) : (
                  <>
                    We couldn&apos;t save directly to the database right now. Please send your summary using WhatsApp or email below.
                  </>
                )}
              </p>
              {submitted.orderId && (
                <p className="text-xs text-muted pt-1">
                  Reference ID:{' '}
                  <code className="font-mono bg-bg border border-line px-2 py-0.5 rounded-md text-ink">
                    {submitted.orderId.slice(0, 8)}
                  </code>
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleWhatsApp(submitted.specText)}
                className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-full bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm font-medium transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => openMailClient(submitted.specText)}
                className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-full border border-line hover:bg-bg-sunken bg-bg text-ink text-sm font-medium transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 text-muted" aria-hidden="true" />
                <span>Open email app</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy(submitted.specText)}
                className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-full border border-line hover:bg-bg-sunken bg-bg text-ink text-sm font-medium transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-success" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-muted" aria-hidden="true" />
                    <span>Copy summary</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-4 border-t border-line/80">
              <button
                type="button"
                onClick={handleReset}
                className="text-sm font-medium text-accent hover:underline cursor-pointer"
              >
                Submit another request
              </button>
            </div>
          </div>
        ) : (
          <form
            action="/api/order"
            method="POST"
            onSubmit={handleSubmit}
            aria-labelledby="order-heading"
            noValidate
            className="rounded-3xl bg-bg-raised border border-line shadow-card p-6 sm:p-10 space-y-8"
          >
            {/* Silent honeypot field hidden from human users & assistive tech */}
            <div aria-hidden="true" className="visually-hidden">
              <label htmlFor="order-website">Leave this field empty</label>
              <input
                id="order-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            {submitError && (
              <div
                role="alert"
                className="rounded-2xl border border-danger/40 bg-bg p-4 text-sm text-danger flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{submitError}</span>
              </div>
            )}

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
            <details className="group rounded-2xl bg-bg border border-line px-4 py-3">
              <summary className="flex items-center justify-between gap-2 text-sm font-medium text-ink cursor-pointer select-none">
                <span>Preview request summary</span>
                <ChevronDown
                  className="w-4 h-4 text-muted transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="pt-3 space-y-2">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleCopy()}
                    className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full border border-line bg-bg-raised hover:bg-bg-sunken text-xs font-medium text-ink cursor-pointer"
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
                <pre className="rounded-xl bg-bg-raised border border-line p-4 font-mono text-xs leading-relaxed text-ink overflow-x-auto whitespace-pre-wrap">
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
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{isSubmitting ? 'Sending request...' : 'Submit project request'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleWhatsApp()}
                className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full border border-line hover:border-line-strong bg-bg hover:bg-bg-sunken text-ink text-sm sm:text-base font-medium transition-colors active:scale-[0.98] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-success" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </button>
            </div>

            <p className="text-center text-xs sm:text-sm text-muted">
              No spam. Reply within 24 hours &middot;{' '}
              <a href="mailto:thyagaraja1983@gmail.com" className="text-accent hover:underline">
                thyagaraja1983@gmail.com
              </a>{' '}
              &middot;{' '}
              <a href="tel:+919113989237" className="text-accent hover:underline">
                +91 9113989237
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
