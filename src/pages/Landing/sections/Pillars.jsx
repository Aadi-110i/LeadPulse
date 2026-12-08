import { useState } from 'react';
import { GitBranch, MessageSquare, PhoneCall } from 'lucide-react';
import PipelineCanvas from './PipelineCanvas';
import styles from '../Landing.module.css';

const PILLARS = [
  {
    id: 'capture',
    step: '01',
    tag: 'Capture',
    icon: PhoneCall,
    metric: 'POST /api/calls · ~120ms',
    title: 'Every call, on the record',
    body: 'Transcript, duration, sentiment and outcome attach to the lead itself instead of living in somebody’s notebook.',
  },
  {
    id: 'flow',
    step: '02',
    tag: 'Flow',
    icon: GitBranch,
    metric: 'AI Intent · Auto-scored',
    title: 'A pipeline that moves itself',
    body: 'Statuses update from the events your own systems emit, so the board is never a spreadsheet somebody forgot to share.',
  },
  {
    id: 'reply',
    step: '03',
    tag: 'Reply',
    icon: MessageSquare,
    metric: 'WhatsApp · Redis Queue',
    title: 'The follow-up lands on time',
    body: 'The reply goes out on WhatsApp minutes after hangup, carrying the context of the conversation it came from.',
  },
];

export default function Pillars() {
  const [activeId, setActiveId] = useState('capture');

  return (
    <section className={styles.section} id="pillars">
      <div className={styles.sectionHead}>
        <span className={styles.sectionLabel}>One pipeline</span>
        <h2 className={styles.sectionTitle}>
          Every call arrives with context, a summary and a next step.
        </h2>
      </div>

      {/* Interactive Three.js 3D Pipeline Stage */}
      <div className={styles.pipelineStageWrap}>
        <div className={styles.pipelineStageTop}>
          <span className={styles.pipelineStageBadge}>
            Interactive 3D Pipeline · Hover or select a stage below
          </span>
          <div className={styles.pipelineStageDots} aria-hidden="true">
            <span className={styles.stageDotBlue}>01 Capture</span>
            <span className={styles.stageDotNavy}>02 Flow</span>
            <span className={styles.stageDotGreen}>03 Reply</span>
          </div>
        </div>

        <PipelineCanvas activeStage={activeId} className={styles.pipelineCanvas} />
      </div>

      {/* Interactive 3-Stage Cards */}
      <div className={styles.pillarGrid}>
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          const isActive = pillar.id === activeId;
          return (
            <button
              key={pillar.id}
              type="button"
              className={styles.pillar}
              data-active={isActive || undefined}
              onMouseEnter={() => setActiveId(pillar.id)}
              onFocus={() => setActiveId(pillar.id)}
              onClick={() => setActiveId(pillar.id)}
            >
              <div className={styles.pillarTop}>
                <span className={styles.pillarIcon} aria-hidden="true">
                  <Icon size={17} />
                </span>
                <span className={styles.pillarMetric}>{pillar.metric}</span>
              </div>

              <div className={styles.pillarTagRow}>
                <span className={styles.pillarStep}>{pillar.step}</span>
                <span className={styles.pillarTagPill}>{pillar.tag}</span>
              </div>

              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarBody}>{pillar.body}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
