import { Bot, Cog, CornerDownLeft, UserRound } from 'lucide-react';
import { useState } from 'react';
import type { Lane, WorkflowContent } from '../../content';

/*
 * V1 renders the workflow as a static, accessible sequence: phases → stages,
 * each stage tagged with the lane that leads it. The legend filters lanes.
 *
 * The data model (phases, stages, lead/support lanes) is deliberately the same
 * one a future animated version would consume — see docs/ROADMAP.md.
 */

const laneStyles: Record<Lane, { text: string; border: string; bg: string; dot: string; icon: typeof Bot }> = {
  human: { text: 'text-human', border: 'border-human/40', bg: 'bg-human/10', dot: 'bg-human', icon: UserRound },
  ai: { text: 'text-ai', border: 'border-ai/40', bg: 'bg-ai/10', dot: 'bg-ai', icon: Bot },
  automation: { text: 'text-automation', border: 'border-automation/40', bg: 'bg-automation/10', dot: 'bg-automation', icon: Cog },
};

const laneOrder: Lane[] = ['human', 'ai', 'automation'];

export function WorkflowDiagram({ workflow }: { workflow: WorkflowContent }) {
  const [focusLane, setFocusLane] = useState<Lane | null>(null);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="lane-legend-label" className="eyebrow">
          Who leads each stage
        </p>
        <div role="group" aria-labelledby="lane-legend-label" className="flex flex-wrap gap-2">
          {laneOrder.map((lane) => {
            const style = laneStyles[lane];
            const Icon = style.icon;
            const pressed = focusLane === lane;
            return (
              <button
                key={lane}
                type="button"
                aria-pressed={pressed}
                onClick={() => setFocusLane(pressed ? null : lane)}
                title={workflow.lanes[lane].description}
                className={`inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-sm transition-colors ${
                  pressed ? `${style.border} ${style.bg} ${style.text}` : 'border-line text-ink-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                <Icon size={15} aria-hidden="true" className={style.text} />
                {workflow.lanes[lane].label}
              </button>
            );
          })}
        </div>
      </div>

      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 lg:gap-3" aria-label="Engineering workflow phases">
        {workflow.phases.map((phase, phaseIndex) => (
          <li key={phase.id} className="relative flex flex-col" data-reveal>
            <div className="mb-3 flex items-baseline gap-2 px-1">
              <span className="font-mono text-xs text-accent">{String(phaseIndex + 1).padStart(2, '0')}</span>
              <h3 className="font-semibold tracking-[-0.01em]">{phase.title}</h3>
            </div>
            <p className="mb-4 px-1 text-sm leading-snug text-ink-subtle lg:min-h-[2.5rem]">{phase.intent}</p>

            <ol className="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-line bg-surface p-2">
              {phase.stages.map((stage) => {
                const style = laneStyles[stage.lead];
                // Dimming changes borders, backgrounds and text tone only — text stays above WCAG AA contrast.
                const dimmed = focusLane !== null && stage.lead !== focusLane && !stage.support?.includes(focusLane);
                const isLead = focusLane === stage.lead;
                return (
                  <li
                    key={stage.id}
                    className={`rounded-[var(--radius-md)] border p-3.5 transition-[border-color,background-color] duration-300 ${
                      isLead ? `${style.border} ${style.bg}` : dimmed ? 'border-transparent bg-transparent' : 'border-line/70 bg-canvas/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className={`text-[0.9375rem] leading-snug font-medium ${dimmed ? 'text-ink-muted' : 'text-ink'}`}>{stage.title}</h4>
                      <span className={`mt-1.5 size-2 shrink-0 rounded-full ${dimmed ? 'bg-line-strong' : style.dot}`} aria-hidden="true" />
                    </div>
                    <p className={`mt-1.5 text-[0.8125rem] leading-snug ${dimmed ? 'text-ink-subtle' : 'text-ink-muted'}`}>{stage.summary}</p>
                    <p className="mt-2.5 font-mono text-[0.6875rem] tracking-[0.06em] uppercase">
                      <span className={style.text}>{workflow.lanes[stage.lead].label}</span>
                      {stage.support && stage.support.length > 0 && (
                        <span className="text-ink-muted">
                          {' '}
                          · with {stage.support.map((lane) => (lane === 'human' ? 'me' : lane === 'ai' ? 'AI' : 'automation')).join(', ')}
                        </span>
                      )}
                    </p>
                  </li>
                );
              })}
            </ol>
          </li>
        ))}
      </ol>

      <p className="mt-5 flex items-center gap-2.5 px-1 text-sm text-ink-subtle">
        <CornerDownLeft size={15} aria-hidden="true" className="text-accent" />
        {workflow.loopNote}
      </p>
    </div>
  );
}
