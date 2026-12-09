import { useRef, useState } from 'react';
import {
  BarChart3,
  Boxes,
  Cloud,
  Database,
  Globe,
  KeyRound,
  Layers,
  MessageCircle,
  PhoneCall,
  Radio,
  Send,
  Terminal,
  Workflow,
} from 'lucide-react';
import { AnimatedBeam } from '../../../components/ui/AnimatedBeam';
import styles from '../Landing.module.css';

const NODE_INFO = {
  hub: 'LeadPulse Core · Transcribes calls, extracts intent, and queues follow-ups on Redis + BullMQ.',
  dialer: 'Inbound Dialer → LeadPulse · Streams call audio, duration, and lead metadata on hangup.',
  rest: 'REST API → LeadPulse · One bearer-authenticated POST /api/calls endpoint from any backend.',
  webhooks: 'Webhooks → LeadPulse · Triggers automated lead scoring and status transitions in real time.',
  whatsapp: 'LeadPulse → WhatsApp · Dispatches personalized follow-ups within minutes of hangup.',
  postgres: 'LeadPulse → Postgres · Persists every transcript, AI summary, and audit trail.',
  analytics: 'LeadPulse → Dashboard · Updates live pipeline conversion metrics and queue latency.',
};

const INTEGRATIONS = [
  { id: 'whatsapp', icon: MessageCircle, name: 'WhatsApp', note: 'Delivery' },
  { id: 'redis', icon: Layers, name: 'Redis', note: 'Queue' },
  { id: 'postgres', icon: Database, name: 'Postgres', note: 'Storage' },
  { id: 'bullmq', icon: Boxes, name: 'BullMQ', note: 'Jobs' },
  { id: 'express', icon: Terminal, name: 'Express', note: 'Runtime' },
  { id: 'webhooks', icon: Radio, name: 'Webhooks', note: 'Events' },
  { id: 'jwt', icon: KeyRound, name: 'JWT', note: 'Auth' },
  { id: 'workflow', icon: Workflow, name: 'Workflows', note: 'Routing' },
  { id: 'cloud', icon: Cloud, name: 'Self-hosted', note: 'Deploy' },
  { id: 'cdn', icon: Globe, name: 'Any stack', note: 'REST' },
  { id: 'send', icon: Send, name: 'Send API', note: 'Outbound' },
];

export default function Integrations() {
  const containerRef = useRef(null);
  const dialerRef = useRef(null);
  const restRef = useRef(null);
  const webhooksRef = useRef(null);
  const hubRef = useRef(null);
  const whatsappRef = useRef(null);
  const postgresRef = useRef(null);
  const analyticsRef = useRef(null);

  const [activeNode, setActiveNode] = useState('hub');

  return (
    <section className={styles.section} id="integrations">
      <div className={styles.sectionHead}>
        <span className={styles.sectionLabel}>Integrations</span>
        <h2 className={styles.sectionTitle}>
          It drops into the stack you already run.
        </h2>
        <p className={styles.sectionBody}>
          LeadPulse is a REST service with a dashboard attached. Anything that can send an HTTP
          request can log a call.
        </p>
      </div>

      {/* Interactive Animated Beam Architecture Hub */}
      <div className={styles.beamStage} ref={containerRef}>
        <div className={styles.beamGrid}>
          {/* Left column: Inbound sources */}
          <div className={styles.beamCol}>
            <button
              type="button"
              ref={dialerRef}
              className={styles.beamNode}
              data-active={activeNode === 'dialer' || undefined}
              onMouseEnter={() => setActiveNode('dialer')}
              onFocus={() => setActiveNode('dialer')}
            >
              <span className={styles.beamIcon}>
                <PhoneCall size={18} aria-hidden="true" />
              </span>
              <span className={styles.beamText}>
                <strong>Phone &amp; Dialer</strong>
                <span>Hangup events</span>
              </span>
            </button>

            <button
              type="button"
              ref={restRef}
              className={styles.beamNode}
              data-active={activeNode === 'rest' || undefined}
              onMouseEnter={() => setActiveNode('rest')}
              onFocus={() => setActiveNode('rest')}
            >
              <span className={styles.beamIcon}>
                <Terminal size={18} aria-hidden="true" />
              </span>
              <span className={styles.beamText}>
                <strong>REST API</strong>
                <span>POST /api/calls</span>
              </span>
            </button>

            <button
              type="button"
              ref={webhooksRef}
              className={styles.beamNode}
              data-active={activeNode === 'webhooks' || undefined}
              onMouseEnter={() => setActiveNode('webhooks')}
              onFocus={() => setActiveNode('webhooks')}
            >
              <span className={styles.beamIcon}>
                <Radio size={18} aria-hidden="true" />
              </span>
              <span className={styles.beamText}>
                <strong>Webhooks</strong>
                <span>CRM triggers</span>
              </span>
            </button>
          </div>

          {/* Center hub: LeadPulse AI + Redis */}
          <div className={styles.beamCenter}>
            <button
              type="button"
              ref={hubRef}
              className={styles.beamHub}
              data-active={activeNode === 'hub' || undefined}
              onMouseEnter={() => setActiveNode('hub')}
              onFocus={() => setActiveNode('hub')}
            >
              <span className={styles.beamHubMark} aria-hidden="true">
                <span /><span /><span /><span /><span /><span />
              </span>
              <span className={styles.beamHubTitle}>LeadPulse</span>
              <span className={styles.beamHubSub}>AI + Redis Queue</span>
            </button>
          </div>

          {/* Right column: Automated outputs */}
          <div className={styles.beamCol}>
            <button
              type="button"
              ref={whatsappRef}
              className={styles.beamNode}
              data-active={activeNode === 'whatsapp' || undefined}
              onMouseEnter={() => setActiveNode('whatsapp')}
              onFocus={() => setActiveNode('whatsapp')}
            >
              <span className={styles.beamIconGreen}>
                <MessageCircle size={18} aria-hidden="true" />
              </span>
              <span className={styles.beamText}>
                <strong>WhatsApp</strong>
                <span>Auto follow-up</span>
              </span>
            </button>

            <button
              type="button"
              ref={postgresRef}
              className={styles.beamNode}
              data-active={activeNode === 'postgres' || undefined}
              onMouseEnter={() => setActiveNode('postgres')}
              onFocus={() => setActiveNode('postgres')}
            >
              <span className={styles.beamIcon}>
                <Database size={18} aria-hidden="true" />
              </span>
              <span className={styles.beamText}>
                <strong>Postgres</strong>
                <span>Call &amp; lead store</span>
              </span>
            </button>

            <button
              type="button"
              ref={analyticsRef}
              className={styles.beamNode}
              data-active={activeNode === 'analytics' || undefined}
              onMouseEnter={() => setActiveNode('analytics')}
              onFocus={() => setActiveNode('analytics')}
            >
              <span className={styles.beamIcon}>
                <BarChart3 size={18} aria-hidden="true" />
              </span>
              <span className={styles.beamText}>
                <strong>Dashboard</strong>
                <span>Live pipeline</span>
              </span>
            </button>
          </div>
        </div>

        <div className={styles.beamStatusBar} aria-live="polite">
          <span className={styles.beamStatusDot} aria-hidden="true" />
          <span>{NODE_INFO[activeNode]}</span>
        </div>

        {/* Inbound beams: Left -> Center Hub */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={dialerRef}
          toRef={hubRef}
          curvature={55}
          duration={4.2}
          gradientStartColor="#1E6BE8"
          gradientStopColor="#4A8EF0"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={restRef}
          toRef={hubRef}
          curvature={0}
          duration={3.8}
          delay={0.4}
          gradientStartColor="#1E6BE8"
          gradientStopColor="#0a1628"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={webhooksRef}
          toRef={hubRef}
          curvature={-55}
          duration={4.6}
          delay={0.8}
          gradientStartColor="#1E6BE8"
          gradientStopColor="#4A8EF0"
        />

        {/* Outbound beams: Center Hub -> Right */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={hubRef}
          toRef={whatsappRef}
          curvature={55}
          duration={4.0}
          delay={0.2}
          gradientStartColor="#1E6BE8"
          gradientStopColor="#16a34a"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={hubRef}
          toRef={postgresRef}
          curvature={0}
          duration={4.4}
          delay={0.6}
          gradientStartColor="#0a1628"
          gradientStopColor="#1E6BE8"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={hubRef}
          toRef={analyticsRef}
          curvature={-55}
          duration={4.8}
          delay={1.0}
          gradientStartColor="#1E6BE8"
          gradientStopColor="#16a34a"
        />
      </div>

      <ul className={styles.integrationGrid}>
        {INTEGRATIONS.map((integration) => {
          const Icon = integration.icon;
          return (
            <li key={integration.id} className={styles.integration}>
              <span className={styles.integrationIcon}>
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className={styles.integrationName}>{integration.name}</span>
              <span className={styles.integrationNote}>{integration.note}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
