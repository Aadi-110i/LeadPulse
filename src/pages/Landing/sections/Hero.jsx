import { ArrowRight, CheckCheck, Clock, MessageSquare, Play, Shield, Sparkles } from 'lucide-react';
import { Button, Chip, CopyButton } from '../../../components/ui';
import styles from '../Landing.module.css';

const SAMPLE_SUMMARY =
  'Customer is evaluating the Pro plan. Main concern is pricing. Suggested a follow-up demo on Friday.';

const HERO_STATS = [
  { value: '7', label: 'REST endpoints' },
  { value: '2m 41s', label: 'median follow-up' },
  { value: '98.2%', label: 'delivery rate' },
];

const WAVE_HEIGHTS = [
  'waveSm', 'waveMd', 'waveLg', 'waveXl', 'waveMd', 'waveSm', 'waveLg', 'waveXl',
  'waveLg', 'waveMd', 'waveXl', 'waveLg', 'waveMd', 'waveSm', 'waveLg', 'waveXl',
  'waveMd', 'waveSm', 'waveLg', 'waveMd', 'waveSm', 'waveLg', 'waveMd', 'waveSm',
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Luminous glassmorphic oval dome */}
      <div className={styles.heroDome}>
        <span className={styles.heroEyebrow} data-anim="fade">
          <Sparkles size={13} aria-hidden="true" />
          AI-Powered Lead Intelligence
        </span>

        <h1 className={styles.heroTitle} data-anim="rise" data-anim-delay="1">
          Turn every call into a <em className={styles.heroAccent}>conversion.</em>
        </h1>

        <p className={styles.heroLede} data-anim="rise" data-anim-delay="2">
          Log the call. LeadPulse transcribes it, reads the intent, and sends the WhatsApp
          follow-up while the lead is still warm &mdash; one API, one queue, one dashboard.
        </p>

        <div className={styles.heroActions} data-anim="rise" data-anim-delay="3">
          <Button to="/signup" variant="primary" size="lg" className={styles.heroPrimaryBtn}>
            Start free
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <Button to="/docs" variant="secondary" size="lg">
            Read the API docs
          </Button>
        </div>

        <p className={styles.heroNote} data-anim="rise" data-anim-delay="4">
          <Shield size={13} aria-hidden="true" />
          One REST API. Bearer auth. No SDK to learn before you can log your first call.
        </p>
      </div>

      {/* Floating product window preview */}
      <aside className={styles.heroPanel} data-anim="panel" aria-label="LeadPulse call analysis preview">
        <div className={styles.heroWindowChrome}>
          <div className={styles.chromeDots} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className={styles.chromeUrl}>leadpulse.dev/app/calls</span>
          <Chip tone="accent">Analysed</Chip>
        </div>

        <div className={styles.heroWindowGrid}>
          <div className={styles.heroWindowLeft}>
            <div className={styles.heroPanelHead}>
              <span className="micro">Call record · lead_204</span>
              <span className={styles.heroLeadName}>Rahul Sharma · 3m 02s</span>
            </div>

            <div className={styles.heroAudioBar} aria-hidden="true">
              <span className={styles.heroPlayCircle}>
                <Play size={12} />
              </span>
              <div className={styles.heroWave}>
                {WAVE_HEIGHTS.map((cls, idx) => (
                  <span key={idx} className={styles[cls]} data-muted={idx > 16 || undefined} />
                ))}
              </div>
              <span className={styles.heroAudioTime}>3:02</span>
            </div>

            <div className={styles.summary}>
              <div className={styles.summaryHead}>
                <span className="micro">AI summary</span>
                <CopyButton value={SAMPLE_SUMMARY} label="Copy summary" copiedLabel="Copied" />
              </div>
              <p>{SAMPLE_SUMMARY}</p>
            </div>
          </div>

          <div className={styles.heroWindowRight}>
            <div className={styles.heroWhatsappCard}>
              <div className={styles.heroWhatsappHead}>
                <span className={styles.heroWhatsappLabel}>
                  <MessageSquare size={13} aria-hidden="true" />
                  Automated WhatsApp Follow-up
                </span>
                <span className={styles.followupMeta}>
                  <Clock size={12} aria-hidden="true" />
                  2m 41s after hangup
                </span>
              </div>
              <div className={styles.heroWhatsappBubble}>
                <p>
                  Hi Rahul, thanks for speaking with us! Here is the Pro plan breakdown and your
                  Friday demo link.
                </p>
                <CheckCheck size={14} aria-hidden="true" />
              </div>
              <div className={styles.followup}>
                <Chip tone="positive" dot>
                  Follow-up sent
                </Chip>
                <span className={styles.followupQueue}>Redis queue · 0 retries</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <dl className={styles.heroStats}>
        {HERO_STATS.map((stat) => (
          <div key={stat.label} className={styles.heroStat}>
            <dt className={styles.heroStatLabel}>{stat.label}</dt>
            <dd className={styles.heroStatValue}>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
