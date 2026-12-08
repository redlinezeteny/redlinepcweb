import { useEffect, useRef, useState } from 'react';
import { ChevronDown, RefreshCw } from 'lucide-react';
import { ALLOWED_SERVICES, BUSINESS_HOURS, CONTACT_CONFIG } from '../data/copy';
import { isSupabaseConfigured, saveAppointmentRequest } from '../lib/supabase';
import type { Lang, ServiceCode } from '../types';
import { MagneticButton } from './MagneticButton';
import { SpotlightHeading } from './SpotlightHeading';

interface ContactViewProps {
  lang: Lang;
  selectedService: ServiceCode | '';
  prefillText: string;
  prefillNonce: number;
  t: (key: string) => string;
  onServiceChange: (service: ServiceCode | '') => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
  spam?: string;
}

interface MathChallenge {
  a: number;
  b: number;
}

interface SubmittedSummary {
  name: string;
  email: string;
  serviceLabel: string;
  message: string;
}

const COOLDOWN_MS = 60000;
const MIN_HUMAN_TIME_MS = 2500;
const LAST_SUBMIT_KEY = 'redlinepc_last_submit';

function createMathChallenge(): MathChallenge {
  return {
    a: Math.floor(Math.random() * 8) + 2,
    b: Math.floor(Math.random() * 8) + 1,
  };
}

function cleanInput(str: string, singleLine: boolean): string {
  let cleaned = str.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  if (singleLine) {
    cleaned = cleaned.replace(/[\r\n]+/g, ' ').replace(/\s{2,}/g, ' ');
  }
  return cleaned.trim();
}

export function ContactView({
  lang,
  selectedService,
  prefillText,
  prefillNonce,
  t,
  onServiceChange,
}: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceCode | ''>(selectedService);
  const [message, setMessage] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [challenge, setChallenge] = useState<MathChallenge>(() => createMathChallenge());
  const [spamAnswer, setSpamAnswer] = useState('');

  const [triedSubmit, setTriedSubmit] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [alertKey, setAlertKey] = useState<string | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [summary, setSummary] = useState<SubmittedSummary | null>(null);

  const bootTimeRef = useRef<number>(Date.now());
  const lastSubmitMemRef = useRef<number>(0);
  const lastAutoPrefillRef = useRef<string>('');
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const serviceSelectRef = useRef<HTMLSelectElement>(null);
  const msgInputRef = useRef<HTMLTextAreaElement>(null);
  const spamInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSummary(null);
      setAlertKey(null);
    }
  }, [selectedService]);

  useEffect(() => {
    if (!prefillText || prefillNonce === 0) return;
    setMessage((prev) => {
      if (prev.trim() === '' || prev === lastAutoPrefillRef.current) {
        lastAutoPrefillRef.current = prefillText;
        return prefillText;
      }
      return prev;
    });
  }, [prefillText, prefillNonce]);

  const serviceOptions: { value: ServiceCode; labelKey: string }[] = [
    { value: 'cleaning', labelKey: 'form.opt.cleaning' },
    { value: 'repaste', labelKey: 'form.opt.repaste' },
    { value: 'upgrade', labelKey: 'form.opt.upgrade' },
    { value: 'windows', labelKey: 'form.opt.windows' },
    { value: 'maintenance', labelKey: 'form.opt.maintenance' },
    { value: 'build', labelKey: 'form.opt.build' },
    { value: 'console', labelKey: 'form.opt.console' },
    { value: 'diagnostics', labelKey: 'form.opt.diagnostics' },
  ];

  const computeErrors = (
    nextName: string,
    nextEmail: string,
    nextService: ServiceCode | '',
    nextMsg: string,
    nextSpamAnswer: string
  ): FieldErrors => {
    const cleanName = cleanInput(nextName, true);
    const cleanEmail = cleanInput(nextEmail, true).toLowerCase();
    const cleanMsg = cleanInput(nextMsg, false);

    const nextErrs: FieldErrors = {};
    if (cleanName.length < 2 || cleanName.length > 80) nextErrs.name = 'err.name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail) || cleanEmail.length > 120) {
      nextErrs.email = 'err.email';
    }
    if (!nextService || !ALLOWED_SERVICES.includes(nextService)) {
      nextErrs.service = 'err.service';
    }
    if (cleanMsg.length < 10 || cleanMsg.length > 1500 || /(.)\1{11,}/.test(cleanMsg)) {
      nextErrs.message = 'err.msg';
    } else if ((cleanMsg.match(/https?:\/\/|www\./gi) ?? []).length >= 2) {
      nextErrs.message = 'err.spamLinks';
    }

    const parsedSpam = Number.parseInt(nextSpamAnswer.trim(), 10);
    if (!Number.isFinite(parsedSpam) || parsedSpam !== challenge.a + challenge.b) {
      nextErrs.spam = 'err.spamCheck';
    }

    return nextErrs;
  };

  const handleFieldUpdate = (
    nextName: string,
    nextEmail: string,
    nextService: ServiceCode | '',
    nextMsg: string,
    nextSpamAnswer: string
  ) => {
    setAlertKey(null);
    if (triedSubmit) {
      setErrors(computeErrors(nextName, nextEmail, nextService, nextMsg, nextSpamAnswer));
    }
  };

  const handleRefreshChallenge = () => {
    setChallenge(createMathChallenge());
    setSpamAnswer('');
    setAlertKey(null);
    if (triedSubmit) {
      setErrors((prev) => ({ ...prev, spam: 'err.spamCheck' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    setAlertKey(null);
    setTriedSubmit(true);

    const nextErrors = computeErrors(name, email, service, message, spamAnswer);
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameInputRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailInputRef.current?.focus();
      return;
    }
    if (nextErrors.service) {
      serviceSelectRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      msgInputRef.current?.focus();
      return;
    }
    if (nextErrors.spam) {
      spamInputRef.current?.focus();
      return;
    }

    if (gotcha.trim() !== '' || Date.now() - bootTimeRef.current < MIN_HUMAN_TIME_MS) {
      setAlertKey('err.bot');
      return;
    }

    let storedLastSubmit = 0;
    try {
      storedLastSubmit = Number(localStorage.getItem(LAST_SUBMIT_KEY) || '0');
    } catch {
      storedLastSubmit = 0;
    }
    const lastSubmit = Math.max(storedLastSubmit, lastSubmitMemRef.current);

    if (lastSubmit && Date.now() - lastSubmit < COOLDOWN_MS) {
      setAlertKey('err.cooldown');
      return;
    }

    const notifyEmail = CONTACT_CONFIG.notifyEmail.trim();
    const w3Key = CONTACT_CONFIG.web3formsKey.trim();
    const customUrl = CONTACT_CONFIG.endpointUrl.trim();
    const hasSupabase = isSupabaseConfigured();
    const hasFormSubmit = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(notifyEmail);
    const hasWeb3 = w3Key.length >= 10;
    const hasCustom = /^https:\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(customUrl);
    const hasEmailDelivery = hasFormSubmit || hasWeb3 || hasCustom;

    if (!hasSupabase && !hasEmailDelivery) {
      setAlertKey('err.noEndpoint');
      return;
    }

    const cleanName = cleanInput(name, true);
    const cleanEmail = cleanInput(email, true).toLowerCase();
    const cleanMsg = cleanInput(message, false);
    const chosenOption = serviceOptions.find((o) => o.value === service);
    const serviceLabel = chosenOption ? t(chosenOption.labelKey) : service;

    setIsSending(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const sendViaWeb3Forms = async () => {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: w3Key,
            subject: `[RedlinePC] ${serviceLabel} - ${cleanName}`,
            from_name: 'RedlinePC Website',
            name: cleanName,
            email: cleanEmail,
            replyto: cleanEmail,
            service: `${serviceLabel} (${service})`,
            language: lang.toUpperCase(),
            message: cleanMsg,
          }),
        });

        const data = (await res.json().catch(() => ({}))) as { success?: boolean };
        if (!res.ok || !data.success) {
          throw new Error(`HTTP ${res.status}`);
        }
      };

      const sendViaFormSubmit = async () => {
        const res = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(notifyEmail)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            signal: controller.signal,
            body: JSON.stringify({
              name: cleanName,
              email: cleanEmail,
              _replyto: cleanEmail,
              _subject: `[RedlinePC] ${serviceLabel} - ${cleanName}`,
              _template: 'table',
              _honey: gotcha,
              _captcha: 'false',
              service: `${serviceLabel} (${service})`,
              language: lang.toUpperCase(),
              message: cleanMsg,
            }),
          }
        );

        const data = (await res.json().catch(() => ({}))) as {
          success?: boolean | string;
          message?: string;
        };
        const okFlag = data.success === true || data.success === 'true';
        const needsActivation = /activation/i.test(String(data.message ?? ''));
        if (!res.ok || (!okFlag && !needsActivation)) {
          throw new Error(`HTTP ${res.status}`);
        }
      };

      const sendEmailNotification = async () => {
        if (hasWeb3) {
          try {
            await sendViaWeb3Forms();
            return;
          } catch (web3Err) {
            if (hasFormSubmit) {
              await sendViaFormSubmit();
              return;
            }
            throw web3Err;
          }
        }

        if (hasFormSubmit) {
          await sendViaFormSubmit();
          return;
        }

        const res = await fetch(customUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: controller.signal,
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            _replyto: cleanEmail,
            service: `${serviceLabel} (${service})`,
            message: cleanMsg,
            _subject: `[RedlinePC] ${serviceLabel} - ${cleanName}`,
            _gotcha: gotcha,
          }),
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
      };

      if (hasSupabase && hasEmailDelivery) {
        const results = await Promise.allSettled([
          saveAppointmentRequest({
            name: cleanName,
            email: cleanEmail,
            serviceCode: service as ServiceCode,
            serviceLabel,
            message: cleanMsg,
            lang,
          }),
          sendEmailNotification(),
        ]);
        if (results[0].status === 'rejected' && results[1].status === 'rejected') {
          throw results[1].reason ?? results[0].reason;
        }
      } else if (hasSupabase) {
        await saveAppointmentRequest({
          name: cleanName,
          email: cleanEmail,
          serviceCode: service as ServiceCode,
          serviceLabel,
          message: cleanMsg,
          lang,
        });
      } else {
        await sendEmailNotification();
      }

      const now = Date.now();
      lastSubmitMemRef.current = now;
      try {
        localStorage.setItem(LAST_SUBMIT_KEY, String(now));
      } catch {
        // Ignore storage errors
      }

      setSummary({
        name: cleanName,
        email: cleanEmail,
        serviceLabel,
        message: cleanMsg,
      });
    } catch {
      setAlertKey('err.network');
    } finally {
      window.clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setService('');
    onServiceChange('');
    setMessage('');
    setSpamAnswer('');
    setChallenge(createMathChallenge());
    bootTimeRef.current = Date.now();
    lastAutoPrefillRef.current = '';
    setTriedSubmit(false);
    setErrors({});
    setAlertKey(null);
    setSummary(null);
    window.setTimeout(() => nameInputRef.current?.focus(), 40);
  };

  const inputBaseClass =
    'w-full min-h-[46px] rounded-[10px] border bg-[var(--bg)] px-3.5 py-3 text-base text-[var(--ink)] transition-colors duration-150 focus:outline-none';

  return (
    <section aria-labelledby="h-contact" className="mx-auto max-w-[960px] px-4 sm:px-6">
      <div className="pt-7 pb-6 md:pt-16 md:pb-10">
        <SpotlightHeading
          as="h1"
          id="h-contact"
          text={t('contact.title')}
          className="mb-2.5 text-[clamp(2rem,8vw,3.15rem)] font-bold tracking-[-0.035em] text-balance text-[var(--ink)]"
        />
        <p className="max-w-[520px] text-[0.98rem] text-[var(--ink-2)] sm:text-[1.08rem]">
          {t('contact.sub')}
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 pb-12 md:grid-cols-[1.2fr_0.8fr] md:gap-14 md:pb-20">
        <div>
          {summary ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-[var(--line)] bg-[var(--ok-bg)] p-6"
            >
              <h2 className="mb-1.5 text-xl font-semibold text-[var(--ok)]">{t('form.okTitle')}</h2>
              <p className="text-[0.92rem] text-[var(--ink-2)]">{t('form.okDesc')}</p>
              <div className="my-4 grid gap-1.5 border-t border-[var(--line)] pt-3.5 text-[0.92rem] break-words text-[var(--ink)]">
                <div>
                  <strong>{t('sum.name')}: </strong>
                  {summary.name}
                </div>
                <div>
                  <strong>{t('sum.email')}: </strong>
                  {summary.email}
                </div>
                <div>
                  <strong>{t('sum.service')}: </strong>
                  {summary.serviceLabel}
                </div>
                <div className="whitespace-pre-line">
                  <strong>{t('sum.msg')}: </strong>
                  {summary.message}
                </div>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="group inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 bg-transparent px-0.5 py-2 text-[0.95rem] font-medium text-[var(--accent-ink)] underline-offset-4 hover:underline"
              >
                <span>{t('form.again')}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
                >
                  ›
                </span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} method="POST" noValidate className="relative">
              <div
                className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
                aria-hidden="true"
              >
                <label htmlFor="i-gotcha">Leave this field empty</label>
                <input
                  id="i-gotcha"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={gotcha}
                  onChange={(e) => setGotcha(e.target.value)}
                />
              </div>

              <div className="mb-4.5">
                <label
                  htmlFor="i-name"
                  className="mb-1.5 block text-[0.86rem] font-medium text-[var(--ink-2)]"
                >
                  {t('form.name')}
                </label>
                <input
                  ref={nameInputRef}
                  id="i-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder={t('form.namePh')}
                  value={name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setName(val);
                    handleFieldUpdate(val, email, service, message, spamAnswer);
                  }}
                  aria-describedby="e-name"
                  aria-invalid={Boolean(errors.name)}
                  className={`${inputBaseClass} ${
                    errors.name
                      ? 'border-[var(--err)]'
                      : 'border-[var(--line-strong)] focus:border-[var(--accent)]'
                  }`}
                />
                <span
                  id="e-name"
                  aria-live="polite"
                  className="mt-1 block min-h-[1.15em] text-[0.82rem] text-[var(--err)]"
                >
                  {errors.name ? t(errors.name) : ''}
                </span>
              </div>

              <div className="mb-4.5">
                <label
                  htmlFor="i-email"
                  className="mb-1.5 block text-[0.86rem] font-medium text-[var(--ink-2)]"
                >
                  {t('form.email')}
                </label>
                <input
                  ref={emailInputRef}
                  id="i-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  maxLength={120}
                  placeholder={t('form.emailPh')}
                  value={email}
                  onChange={(e) => {
                    const val = e.target.value;
                    setEmail(val);
                    handleFieldUpdate(name, val, service, message, spamAnswer);
                  }}
                  aria-describedby="e-email"
                  aria-invalid={Boolean(errors.email)}
                  className={`${inputBaseClass} ${
                    errors.email
                      ? 'border-[var(--err)]'
                      : 'border-[var(--line-strong)] focus:border-[var(--accent)]'
                  }`}
                />
                <span
                  id="e-email"
                  aria-live="polite"
                  className="mt-1 block min-h-[1.15em] text-[0.82rem] text-[var(--err)]"
                >
                  {errors.email ? t(errors.email) : ''}
                </span>
              </div>

              <div className="mb-4.5">
                <label
                  htmlFor="i-service"
                  className="mb-1.5 block text-[0.86rem] font-medium text-[var(--ink-2)]"
                >
                  {t('form.service')}
                </label>
                <div className="relative">
                  <select
                    ref={serviceSelectRef}
                    id="i-service"
                    name="service"
                    required
                    value={service}
                    onChange={(e) => {
                      const val = e.target.value as ServiceCode | '';
                      setService(val);
                      onServiceChange(val);
                      handleFieldUpdate(name, email, val, message, spamAnswer);
                    }}
                    aria-describedby="e-service"
                    aria-invalid={Boolean(errors.service)}
                    className={`${inputBaseClass} cursor-pointer appearance-none pr-10 ${
                      errors.service
                        ? 'border-[var(--err)]'
                        : 'border-[var(--line-strong)] focus:border-[var(--accent)]'
                    }`}
                  >
                    <option value="">{t('form.opt0')}</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {t(opt.labelKey)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-3)]"
                  />
                </div>
                <span
                  id="e-service"
                  aria-live="polite"
                  className="mt-1 block min-h-[1.15em] text-[0.82rem] text-[var(--err)]"
                >
                  {errors.service ? t(errors.service) : ''}
                </span>
              </div>

              <div className="mb-4.5">
                <label
                  htmlFor="i-msg"
                  className="mb-1.5 block text-[0.86rem] font-medium text-[var(--ink-2)]"
                >
                  {t('form.msg')}
                </label>
                <textarea
                  ref={msgInputRef}
                  id="i-msg"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={1500}
                  placeholder={t('form.msgPh')}
                  value={message}
                  onChange={(e) => {
                    const val = e.target.value;
                    setMessage(val);
                    handleFieldUpdate(name, email, service, val, spamAnswer);
                  }}
                  aria-describedby="e-msg"
                  aria-invalid={Boolean(errors.message)}
                  className={`${inputBaseClass} min-h-[124px] resize-y ${
                    errors.message
                      ? 'border-[var(--err)]'
                      : 'border-[var(--line-strong)] focus:border-[var(--accent)]'
                  }`}
                />
                <span
                  id="e-msg"
                  aria-live="polite"
                  className="mt-1 block min-h-[1.15em] text-[0.82rem] text-[var(--err)]"
                >
                  {errors.message ? t(errors.message) : ''}
                </span>
              </div>

              <div className="mb-5 rounded-xl border border-[var(--line)] bg-[var(--bg-alt)] p-3.5 sm:p-4">
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="i-spam"
                    className="text-[0.86rem] font-medium text-[var(--ink)]"
                  >
                    {t('form.spamLabel')}:{' '}
                    <span className="font-mono-tech font-semibold text-[var(--accent-ink)]">
                      {t('form.spamQuestion')} {challenge.a} + {challenge.b}?
                    </span>
                  </label>
                  <span className="text-xs text-[var(--ink-3)]">{t('form.spamHint')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    ref={spamInputRef}
                    id="i-spam"
                    name="spam_check"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="off"
                    maxLength={3}
                    required
                    placeholder={t('form.spamPh')}
                    value={spamAnswer}
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^\d]/g, '');
                      setSpamAnswer(val);
                      handleFieldUpdate(name, email, service, message, val);
                    }}
                    aria-describedby="e-spam"
                    aria-invalid={Boolean(errors.spam)}
                    className={`${inputBaseClass} font-mono-tech max-w-[140px] ${
                      errors.spam
                        ? 'border-[var(--err)]'
                        : 'border-[var(--line-strong)] focus:border-[var(--accent)]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handleRefreshChallenge}
                    aria-label={t('form.spamRefresh')}
                    title={t('form.spamRefresh')}
                    className="grid h-[46px] w-[46px] shrink-0 cursor-pointer place-items-center rounded-[10px] border border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] active:scale-95"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </button>
                </div>
                <span
                  id="e-spam"
                  aria-live="polite"
                  className="mt-1 block min-h-[1.15em] text-[0.82rem] text-[var(--err)]"
                >
                  {errors.spam ? t(errors.spam) : ''}
                </span>
              </div>

              {alertKey && (
                <div
                  role="alert"
                  className="mb-4 rounded-[10px] bg-[var(--err-bg)] px-3.5 py-3 text-[0.88rem] text-[var(--err)]"
                >
                  {t(alertKey)}
                </div>
              )}

              <MagneticButton
                type="submit"
                disabled={isSending}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2.5 text-[0.95rem] font-medium whitespace-nowrap text-[var(--on-accent)] transition-colors duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65 sm:min-h-[44px] sm:w-auto sm:text-[0.94rem]"
              >
                {isSending ? t('form.sending') : t('form.send')}
              </MagneticButton>
            </form>
          )}
        </div>

        <aside className="space-y-5 border-t border-[var(--line)] pt-4">
          <div>
            <h2 className="mb-2 text-base font-semibold text-[var(--ink)]">
              {t('contact.directH')}
            </h2>
            <p className="text-[0.92rem] leading-relaxed text-[var(--ink-2)]">
              {t('contact.directP')}
            </p>
          </div>

          <div className="space-y-3 border-t border-[var(--line)] pt-4 text-[0.88rem]">
            <div>
              <div className="text-xs font-semibold tracking-wider text-[var(--ink-3)] uppercase">
                {t('contact.hoursH')}
              </div>
              <dl className="mt-1.5 space-y-1">
                {BUSINESS_HOURS.map((row) => (
                  <div key={row.id} className="flex items-baseline justify-between gap-3">
                    <dt className="text-[var(--ink-2)]">{t(row.dayKey)}</dt>
                    <dd className="font-mono-tech text-right text-[var(--ink)]">
                      {t(row.hoursKey)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <div className="text-xs font-semibold tracking-wider text-[var(--ink-3)] uppercase">
                {t('contact.coverageLabel')}
              </div>
              <div className="mt-1 text-[var(--ink)]">{t('contact.coverageList')}</div>
            </div>
            <div>
              <div className="text-xs font-semibold tracking-wider text-[var(--ink-3)] uppercase">
                {t('contact.paymentLabel')}
              </div>
              <div className="mt-1 text-[var(--ink)]">{t('contact.paymentValue')}</div>
            </div>
          </div>

          <div className="flex flex-col gap-1 border-t border-[var(--line)] pt-3">
            <a
              href="https://www.instagram.com/redline_pc_hun/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 py-2 text-[0.95rem] font-medium text-[var(--accent-ink)] underline-offset-4 hover:underline"
            >
              Instagram (@redline_pc_hun) ↗
            </a>
            <a
              href="https://linktr.ee/officialredlinepc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 py-2 text-[0.95rem] font-medium text-[var(--accent-ink)] underline-offset-4 hover:underline"
            >
              {t('contact.lt')} ↗
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
