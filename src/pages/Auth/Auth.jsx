import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCheck,
  CircleCheck,
  Clock,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  MessageSquare,
  PhoneCall,
  Play,
  Sparkles,
  User,
} from 'lucide-react';
import { useAuth } from '../../auth/AuthProvider';
import styles from './Auth.module.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PIPELINE_DEMOS = [
  {
    id: 'rahul',
    lead: 'Rahul Sharma',
    company: '12-rep sales team',
    tabLabel: 'Rahul S. · Pricing',
    duration: '3m 02s',
    intent: 'Interested · Pro Plan',
    stage: 'Contacted',
    summary:
      'Evaluating the Pro plan for a 12-rep team. Main question is annual billing; requested a demo on Friday.',
    whatsappMsg:
      'Hi Rahul, thanks for speaking with us! Here is the Pro plan annual breakdown and your Friday demo link.',
    sentDelay: '2m 41s after hangup',
    endpoint: 'POST /api/calls → 201 Created',
  },
  {
    id: 'ananya',
    lead: 'Ananya Verma',
    company: 'Fintech ops',
    tabLabel: 'Ananya V. · Demo',
    duration: '4m 18s',
    intent: 'Demo Booked',
    stage: 'Converted',
    summary:
      'Comparing CRM webhooks vs direct REST integration. Confirmed Tuesday 11:00 AM walkthrough with engineering.',
    whatsappMsg:
      'Hi Ananya, your Tuesday 11:00 AM engineering walkthrough is confirmed. Calendar invite & webhook spec attached.',
    sentDelay: '1m 54s after hangup',
    endpoint: 'POST /api/followups → Queued',
  },
  {
    id: 'vikram',
    lead: 'Vikram Patel',
    company: 'B2B SaaS',
    tabLabel: 'Vikram P. · API',
    duration: '2m 15s',
    intent: 'Technical Eval',
    stage: 'Contacted',
    summary:
      'Asked about Redis retry budgets and bearer key rotation. Requested API quickstart and sample cURL payload.',
    whatsappMsg:
      'Hi Vikram, here is the LeadPulse API quickstart with Redis retry config and bearer key rotation steps.',
    sentDelay: '1m 12s after hangup',
    endpoint: 'GET /api/leads/score → 92/100',
  },
];

function evaluatePassword(pw) {
  if (!pw) return { score: 0, label: '', hasMinLen: false, hasMix: false };
  const hasMinLen = pw.length >= 6;
  const hasLongLen = pw.length >= 10;
  const hasMix = /[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(pw);
  const hasCase = /[A-Z]/.test(pw) && /[a-z]/.test(pw);

  let score = 1;
  if (hasMinLen) score += 1;
  if (hasMix) score += 1;
  if (hasLongLen || hasCase) score += 1;

  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  return { score, label: labels[score], hasMinLen, hasMix };
}

export default function Auth({ mode = 'signin' }) {
  const isSignup = mode === 'signup';
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, signUp } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [activeDemoId, setActiveDemoId] = useState(PIPELINE_DEMOS[0].id);

  const destination = location.state?.from ?? '/app';
  const pwStrength = useMemo(() => evaluatePassword(password), [password]);
  const activeDemo = useMemo(
    () => PIPELINE_DEMOS.find((p) => p.id === activeDemoId) ?? PIPELINE_DEMOS[0],
    [activeDemoId]
  );

  function validateEmail(value) {
    const trimmed = value.trim();
    if (!trimmed) return 'Please enter your work email.';
    if (!EMAIL_RE.test(trimmed)) return 'Enter a valid email like alex@company.com.';
    return '';
  }

  function validatePassword(value) {
    if (!value) return 'Please enter your password.';
    if (isSignup && value.length < 6) return 'Password must be at least 6 characters.';
    return '';
  }

  function handleModeSwitch(targetMode) {
    if ((targetMode === 'signup') === isSignup) return;
    setFormError('');
    setFieldErrors({});
    setSuccessMsg('');
    navigate(targetMode === 'signup' ? '/signup' : '/signin', {
      replace: true,
      state: location.state,
    });
  }

  function handleEmailChange(e) {
    const val = e.target.value;
    setEmail(val);
    if (formError) setFormError('');
    if (fieldErrors.email && !validateEmail(val)) {
      setFieldErrors((prev) => ({ ...prev, email: '' }));
    }
  }

  function handlePasswordChange(e) {
    const val = e.target.value;
    setPassword(val);
    if (formError) setFormError('');
    if (fieldErrors.password && !validatePassword(val)) {
      setFieldErrors((prev) => ({ ...prev, password: '' }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError('');

    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);
    if (emailErr || passwordErr) {
      setFieldErrors({ email: emailErr, password: passwordErr });
      return;
    }

    setBusy(true);
    try {
      if (isSignup) {
        await signUp({
          email: email.trim(),
          password,
          name: name.trim() || undefined,
        });
        setSuccessMsg('Workspace created — opening dashboard…');
      } else {
        await signIn({ email: email.trim(), password });
        setSuccessMsg('Signed in — opening dashboard…');
      }
      navigate(destination, { replace: true });
    } catch (err) {
      setFormError(err.message ?? 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function useDemoAccount() {
    setFormError('');
    setFieldErrors({});
    setBusy(true);
    try {
      await signIn({ email: 'demo@leadpulse.dev', password: 'demo1234' });
      setSuccessMsg('Demo workspace ready — opening…');
      navigate('/app', { replace: true });
    } catch (err) {
      setFormError(
        err.message ?? 'The demo account is unavailable. Make sure the server is running.'
      );
    } finally {
      setBusy(false);
    }
  }

  const displayEmail = email.trim() || 'you@company.com';
  const displayWorkspace = name.trim() ? `${name.trim()}'s workspace` : 'Your workspace';

  return (
    <div className={styles.page} data-surface="marketing">
      {/* ── Top navigation matching Landing page ── */}
      <header className={styles.nav}>
        <Link to="/" className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true">
            <span /><span /><span /><span /><span /><span />
          </span>
          <span className={styles.brandName}>
            Lead<em>Pulse</em>
          </span>
        </Link>

        <div className={styles.navActions}>
          <Link to="/docs" className={styles.navLink}>
            API Docs
          </Link>
          <Link to="/" className={styles.backBtn}>
            <ArrowLeft size={14} aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </header>

      {/* ── Unified 2-Pane Workspace Container ── */}
      <main className={styles.main}>
        <div className={styles.shell}>
          {/* Left Pane: Clean, Easy Auth Form */}
          <section className={styles.formPane}>
            <div className={styles.modeSwitch} role="tablist" aria-label="Authentication mode">
              <button
                type="button"
                role="tab"
                aria-selected={!isSignup}
                className={styles.modeTab}
                data-active={!isSignup || undefined}
                onClick={() => handleModeSwitch('signin')}
                disabled={busy}
              >
                Sign in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isSignup}
                className={styles.modeTab}
                data-active={isSignup || undefined}
                onClick={() => handleModeSwitch('signup')}
                disabled={busy}
              >
                Create account
              </button>
            </div>

            <div className={styles.cardHeader}>
              <h1 className={styles.title}>
                {isSignup ? (
                  <>
                    Start <em className={styles.titleAccent}>converting.</em>
                  </>
                ) : (
                  <>
                    Welcome <em className={styles.titleAccent}>back.</em>
                  </>
                )}
              </h1>
              <p className={styles.subtitle}>
                {isSignup
                  ? 'Create your LeadPulse workspace to transcribe calls and automate WhatsApp follow-ups.'
                  : 'Sign in to open your live call pipeline, AI summaries, and follow-up queue.'}
              </p>
            </div>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              {isSignup ? (
                <div className={styles.fieldGroup}>
                  <label className={styles.label} htmlFor="auth-name">
                    Full name <span className={styles.optionalTag}>Optional</span>
                  </label>
                  <div className={styles.inputWrap}>
                    <User size={16} className={styles.inputIcon} aria-hidden="true" />
                    <input
                      id="auth-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Alex Moreau"
                      className={styles.input}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={busy}
                    />
                  </div>
                </div>
              ) : null}

              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="auth-email">
                  Work email
                </label>
                <div className={styles.inputWrap} data-invalid={!!fieldErrors.email || undefined}>
                  <Mail size={16} className={styles.inputIcon} aria-hidden="true" />
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    placeholder="you@company.com"
                    className={styles.input}
                    value={email}
                    onChange={handleEmailChange}
                    onBlur={() =>
                      setFieldErrors((prev) => ({ ...prev, email: validateEmail(email) }))
                    }
                    disabled={busy}
                    aria-invalid={!!fieldErrors.email}
                    aria-describedby={fieldErrors.email ? 'auth-email-error' : undefined}
                  />
                </div>
                {fieldErrors.email ? (
                  <p id="auth-email-error" className={styles.fieldError} role="alert">
                    {fieldErrors.email}
                  </p>
                ) : null}
              </div>

              <div className={styles.fieldGroup}>
                <div className={styles.labelRow}>
                  <label className={styles.label} htmlFor="auth-password">
                    Password
                  </label>
                  {isSignup && pwStrength.label ? (
                    <span className={styles.strengthLabel} data-level={pwStrength.score}>
                      {pwStrength.label}
                    </span>
                  ) : null}
                </div>
                <div className={styles.inputWrap} data-invalid={!!fieldErrors.password || undefined}>
                  <Lock size={16} className={styles.inputIcon} aria-hidden="true" />
                  <input
                    id="auth-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={isSignup ? 'new-password' : 'current-password'}
                    required
                    minLength={6}
                    placeholder={isSignup ? 'Create a password (6+ chars)' : 'Enter your password'}
                    className={`${styles.input} ${styles.inputWithToggle}`}
                    value={password}
                    onChange={handlePasswordChange}
                    onBlur={() =>
                      setFieldErrors((prev) => ({
                        ...prev,
                        password: validatePassword(password),
                      }))
                    }
                    disabled={busy}
                    aria-invalid={!!fieldErrors.password}
                    aria-describedby={fieldErrors.password ? 'auth-password-error' : undefined}
                  />
                  <button
                    type="button"
                    className={styles.pwToggle}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    disabled={busy}
                  >
                    {showPassword ? (
                      <EyeOff size={16} aria-hidden="true" />
                    ) : (
                      <Eye size={16} aria-hidden="true" />
                    )}
                  </button>
                </div>

                {isSignup ? (
                  <div className={styles.strengthWrap} aria-live="polite">
                    <div className={styles.strengthBars} aria-hidden="true">
                      {[1, 2, 3, 4].map((step) => (
                        <span
                          key={step}
                          className={styles.strengthBar}
                          data-filled={pwStrength.score >= step || undefined}
                          data-level={pwStrength.score}
                        />
                      ))}
                    </div>
                    <div className={styles.reqPills}>
                      <span className={styles.reqPill} data-met={pwStrength.hasMinLen || undefined}>
                        <Check size={11} aria-hidden="true" />
                        6+ characters
                      </span>
                      <span className={styles.reqPill} data-met={pwStrength.hasMix || undefined}>
                        <Check size={11} aria-hidden="true" />
                        Number or symbol
                      </span>
                    </div>
                  </div>
                ) : null}

                {fieldErrors.password ? (
                  <p id="auth-password-error" className={styles.fieldError} role="alert">
                    {fieldErrors.password}
                  </p>
                ) : null}
              </div>

              {formError ? (
                <div className={styles.errorBanner} role="alert">
                  {formError}
                </div>
              ) : null}

              {successMsg ? (
                <div className={styles.successBanner} role="status">
                  <CircleCheck size={16} aria-hidden="true" />
                  <span>{successMsg}</span>
                </div>
              ) : null}

              <button type="submit" className={styles.submitBtn} disabled={busy}>
                {busy ? (
                  <>
                    <span className={styles.btnSpinner} aria-hidden="true" />
                    {isSignup ? 'Creating workspace…' : 'Signing in…'}
                  </>
                ) : (
                  <>
                    {isSignup ? 'Start Free' : 'Sign in'}
                    <ArrowRight size={16} aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            {!isSignup ? (
              <>
                <div className={styles.divider}>
                  <span>or explore instantly</span>
                </div>

                <button
                  type="button"
                  className={styles.demoCardBtn}
                  onClick={useDemoAccount}
                  disabled={busy}
                >
                  <span className={styles.demoCardIcon} aria-hidden="true">
                    <Sparkles size={16} />
                  </span>
                  <span className={styles.demoCardText}>
                    <strong>Try the Demo Workspace</strong>
                    <span>demo@leadpulse.dev · 64 leads &amp; 152 calls</span>
                  </span>
                  <ArrowRight size={15} className={styles.demoCardArrow} aria-hidden="true" />
                </button>
              </>
            ) : null}

            <p className={styles.switchMode}>
              {isSignup ? 'Already have an account?' : 'New to LeadPulse?'}{' '}
              <Link to={isSignup ? '/signin' : '/signup'}>
                {isSignup ? 'Sign in' : 'Create a free account'}
              </Link>
            </p>
          </section>

          {/* Right Pane: LeadPulse End-to-End Workflow Preview */}
          <aside className={styles.showcasePane} aria-label="How LeadPulse works">
            <div className={styles.showcaseTop}>
              <span className={styles.showcaseBadge}>
                <Sparkles size={12} aria-hidden="true" />
                How LeadPulse Works
              </span>
              <h2 className={styles.showcaseTitle}>
                From hangup to{' '}
                <em className={styles.titleAccent}>WhatsApp follow-up</em> in minutes.
              </h2>
            </div>

            {/* Interactive call switcher */}
            <div className={styles.previewTabs} role="tablist" aria-label="Sample call flows">
              {PIPELINE_DEMOS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.id === activeDemo.id}
                  className={styles.previewTab}
                  data-active={item.id === activeDemo.id || undefined}
                  onClick={() => setActiveDemoId(item.id)}
                >
                  {item.tabLabel}
                </button>
              ))}
            </div>

            {/* Connected 3-Step Pipeline Flow */}
            <div className={styles.pipelineFlow}>
              {/* Step 1: Call Logged & Transcribed */}
              <div className={styles.flowCard}>
                <div className={styles.flowCardHead}>
                  <span className={styles.flowStepLabel}>
                    <PhoneCall size={13} aria-hidden="true" />
                    1. Call Logged
                  </span>
                  <span className={styles.flowEndpoint}>{activeDemo.endpoint}</span>
                </div>
                <div className={styles.callRow}>
                  <div className={styles.callPlayBtn} aria-hidden="true">
                    <Play size={11} />
                  </div>
                  <div className={styles.callLeadInfo}>
                    <strong>{activeDemo.lead}</strong>
                    <span>{activeDemo.company}</span>
                  </div>
                  <div className={styles.miniWaveBars} aria-hidden="true">
                    <span className={styles.waveBarSm} />
                    <span className={styles.waveBarMd} />
                    <span className={styles.waveBarLg} />
                    <span className={styles.waveBarXl} />
                    <span className={styles.waveBarMd} />
                    <span className={styles.waveBarLg} />
                    <span className={styles.waveBarSm} />
                    <span className={styles.waveBarMd} />
                  </div>
                  <span className={styles.callDuration}>{activeDemo.duration}</span>
                </div>
              </div>

              {/* Step 2: AI Intent & Summary */}
              <div className={styles.flowCard}>
                <div className={styles.flowCardHead}>
                  <span className={styles.flowStepLabel}>
                    <Sparkles size={13} aria-hidden="true" />
                    2. AI Summary &amp; Intent
                  </span>
                  <span className={styles.intentPill}>{activeDemo.intent}</span>
                </div>
                <p className={styles.flowSummary}>{activeDemo.summary}</p>
              </div>

              {/* Step 3: Automated WhatsApp Follow-up */}
              <div className={styles.flowCardWhatsapp}>
                <div className={styles.flowCardHead}>
                  <span className={styles.flowStepLabelGreen}>
                    <MessageSquare size={13} aria-hidden="true" />
                    3. Automated WhatsApp Follow-up
                  </span>
                  <span className={styles.sentDelay}>
                    <Clock size={11} aria-hidden="true" />
                    {activeDemo.sentDelay}
                  </span>
                </div>
                <div className={styles.whatsappBubble}>
                  <p>{activeDemo.whatsappMsg}</p>
                  <span className={styles.whatsappTick} aria-hidden="true">
                    <CheckCheck size={13} />
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Live Workspace Identity Bar */}
            <div className={styles.workspaceBar}>
              <div className={styles.workspaceLeft}>
                <span className={styles.workspaceDot} aria-hidden="true" />
                <strong>{displayWorkspace}</strong>
                <span className={styles.workspaceEmail}>{displayEmail}</span>
              </div>
              <span className={styles.workspaceKey}>
                <KeyRound size={12} aria-hidden="true" />
                LP_KEY_••••
              </span>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
