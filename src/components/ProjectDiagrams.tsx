import { useState } from 'react';
import { ProjectDiagramId } from '../data/portfolioData';

interface ProjectDiagramProps {
  id: ProjectDiagramId;
}

interface StageSpec {
  id: string;
  label: string;
  note: string;
}

const PROJECT_STAGES: Record<ProjectDiagramId, StageSpec[]> = {
  snappy: [
    {
      id: 'intent',
      label: 'User Intent',
      note: 'Resolves follow-up questions and location context across multi-turn conversations.',
    },
    {
      id: 'guardrails',
      label: 'Rule Guardrails',
      note: 'Validates inputs against deterministic rules before invoking any search or action tool.',
    },
    {
      id: 'tools',
      label: 'Typed Tools',
      note: 'Executes structured queries and filters with strict schema-enforced parameters.',
    },
    {
      id: 'verified',
      label: 'Verified Output',
      note: 'Checks execution results against expectations—lifting eval accuracy from 66% to 100%.',
    },
  ],
  'property-intel': [
    {
      id: 'structured',
      label: 'Structured Data',
      note: 'Normalizes property history, permits, and tabular records into clean evidence inputs.',
    },
    {
      id: 'vision',
      label: 'Visual Media',
      note: 'Categorizes property photos using vision models to surface visual cues.',
    },
    {
      id: 'synthesis',
      label: 'AI Synthesis',
      note: 'Runs decoupled FastAPI services across Claude, Gemini, and GPT-4o with typed schemas.',
    },
    {
      id: 'insights',
      label: 'Grounded Q&A',
      note: 'Outputs verifiable highlights, watch-outs, and page-aware answers tied to source data.',
    },
  ],
  'rent-vs-buy': [
    {
      id: 'context',
      label: 'Page Context',
      note: 'Captures live rates, rent assumptions, and equity parameters directly from the active view.',
    },
    {
      id: 'mascot',
      label: '3D Mascot UI',
      note: 'Pairs conversational guidance with a custom interactive 3D mascot modeled in Blender.',
    },
    {
      id: 'math',
      label: 'Deterministic Math',
      note: 'Delegates all financial calculations to deterministic code tools to prevent drift.',
    },
    {
      id: 'ui',
      label: 'Verified UI',
      note: 'Applies validated scenario deltas and safe UI updates with grounded explanations.',
    },
  ],
  'lead-pipeline': [
    {
      id: 'trigger',
      label: 'Lead Event',
      note: 'Receives real-time webhook payloads immediately when a prospective customer submits a form.',
    },
    {
      id: 'validate',
      label: 'Validation',
      note: 'Verifies contact fields and deduplicates records using idempotent request handling.',
    },
    {
      id: 'provision',
      label: 'Provisioning',
      note: 'Creates the user account and pre-populates saved properties matching city preferences.',
    },
    {
      id: 'route',
      label: 'Routing',
      note: 'Dispatches welcome messaging and assigns an agent—onboarding 20+ customers automatically.',
    },
  ],
};

function InteractiveDiagramSvg({
  id,
  activeStage,
  onSelect,
}: {
  id: ProjectDiagramId;
  activeStage: string;
  onSelect: (stageId: string) => void;
}) {
  const stages = PROJECT_STAGES[id];

  const boxStyle = (stageId: string) => {
    const isActive = activeStage === stageId;
    return {
      fill: isActive ? '#141626' : '#101014',
      stroke: isActive ? '#818cf8' : '#27272a',
      strokeWidth: isActive ? 1.6 : 1.2,
    };
  };

  if (id === 'snappy') {
    return (
      <svg
        viewBox="0 0 540 215"
        className="h-auto w-full select-none"
        role="img"
        aria-label="Interactive Guarded Multi-Turn AI Workflow"
      >
        <defs>
          <marker id="wf-arrow-1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0.5 L6.5,3.5 L0,6.5 Z" fill="#818cf8" />
          </marker>
        </defs>
        <text x="20" y="24" fill="#71717a" fontSize="10" fontFamily="JetBrains Mono, monospace">
          CLICK ANY STAGE TO INSPECT
        </text>

        <g className="cursor-pointer" onClick={() => onSelect(stages[0].id)}>
          <rect x="20" y="46" width="108" height="72" rx="8" {...boxStyle(stages[0].id)} />
          <text x="74" y="76" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            User Intent
          </text>
          <text x="74" y="95" textAnchor="middle" fill="#a1a1aa" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
            Context Tracking
          </text>
        </g>

        <line x1="128" y1="82" x2="152" y2="82" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-1)" />

        <g className="cursor-pointer" onClick={() => onSelect(stages[1].id)}>
          <rect x="156" y="46" width="114" height="72" rx="8" {...boxStyle(stages[1].id)} />
          <text x="213" y="76" textAnchor="middle" fill="#e0e7ff" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Rule Guardrails
          </text>
          <text x="213" y="95" textAnchor="middle" fill="#a5b4fc" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
            Input Validation
          </text>
        </g>

        <line x1="270" y1="82" x2="294" y2="82" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-1)" />

        <g className="cursor-pointer" onClick={() => onSelect(stages[2].id)}>
          <rect x="298" y="46" width="108" height="72" rx="8" {...boxStyle(stages[2].id)} />
          <text x="352" y="76" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Typed Tools
          </text>
          <text x="352" y="95" textAnchor="middle" fill="#a1a1aa" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
            Search &amp; Filter
          </text>
        </g>

        <line x1="406" y1="82" x2="430" y2="82" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-1)" />

        <g className="cursor-pointer" onClick={() => onSelect(stages[3].id)}>
          <rect x="434" y="46" width="88" height="72" rx="8" {...boxStyle(stages[3].id)} />
          <text x="478" y="76" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Verified
          </text>
          <text x="478" y="95" textAnchor="middle" fill="#a5b4fc" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
            Grounded Reply
          </text>
        </g>

        <rect x="20" y="140" width="502" height="58" rx="8" fill="#0d0d11" stroke="#27272a" strokeWidth="1.1" />
        <text x="36" y="164" fill="#a1a1aa" fontSize="10" fontFamily="JetBrains Mono, monospace">
          EVALUATION BENCHMARK
        </text>
        <text x="504" y="164" textAnchor="end" fill="#818cf8" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          66% → 100%
        </text>
        <rect x="36" y="176" width="468" height="8" rx="4" fill="#18181b" />
        <rect x="36" y="176" width="468" height="8" rx="4" fill="#6366f1" fillOpacity="0.85" />
      </svg>
    );
  }

  if (id === 'property-intel') {
    return (
      <svg
        viewBox="0 0 540 215"
        className="h-auto w-full select-none"
        role="img"
        aria-label="Interactive Multimodal Data Synthesis Workflow"
      >
        <defs>
          <marker id="wf-arrow-2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0.5 L6.5,3.5 L0,6.5 Z" fill="#818cf8" />
          </marker>
        </defs>
        <text x="20" y="24" fill="#71717a" fontSize="10" fontFamily="JetBrains Mono, monospace">
          CLICK ANY STAGE TO INSPECT
        </text>

        <g className="cursor-pointer" onClick={() => onSelect(stages[0].id)}>
          <rect x="20" y="42" width="144" height="66" rx="8" {...boxStyle(stages[0].id)} />
          <text x="92" y="71" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Structured Data
          </text>
          <text x="92" y="90" textAnchor="middle" fill="#a1a1aa" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
            Property Records
          </text>
        </g>

        <g className="cursor-pointer" onClick={() => onSelect(stages[1].id)}>
          <rect x="20" y="128" width="144" height="66" rx="8" {...boxStyle(stages[1].id)} />
          <text x="92" y="157" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Visual Media
          </text>
          <text x="92" y="176" textAnchor="middle" fill="#a1a1aa" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
            Vision Analysis
          </text>
        </g>

        <path d="M164,75 L190,75 L190,104 L208,104" fill="none" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-2)" />
        <path d="M164,161 L190,161 L190,130 L208,130" fill="none" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-2)" />

        <g className="cursor-pointer" onClick={() => onSelect(stages[2].id)}>
          <rect x="212" y="58" width="150" height="118" rx="8" {...boxStyle(stages[2].id)} />
          <text x="287" y="92" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            AI Synthesis
          </text>
          <line x1="230" y1="104" x2="344" y2="104" stroke="#27272a" strokeWidth="1" />
          <text x="287" y="126" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Source Grounding
          </text>
          <text x="287" y="146" textAnchor="middle" fill="#a1a1aa" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Typed Schemas
          </text>
        </g>

        <line x1="362" y1="117" x2="390" y2="117" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-2)" />

        <g className="cursor-pointer" onClick={() => onSelect(stages[3].id)}>
          <rect x="394" y="58" width="128" height="118" rx="8" {...boxStyle(stages[3].id)} />
          <text x="458" y="92" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            User Insights
          </text>
          <line x1="410" y1="104" x2="506" y2="104" stroke="#27272a" strokeWidth="1" />
          <text x="458" y="126" textAnchor="middle" fill="#a1a1aa" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Highlights
          </text>
          <text x="458" y="146" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Contextual Q&amp;A
          </text>
        </g>
      </svg>
    );
  }

  if (id === 'rent-vs-buy') {
    return (
      <svg
        viewBox="0 0 540 215"
        className="h-auto w-full select-none"
        role="img"
        aria-label="Interactive Deterministic Financial Tool Calling Workflow"
      >
        <defs>
          <marker id="wf-arrow-3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0.5 L6.5,3.5 L0,6.5 Z" fill="#818cf8" />
          </marker>
        </defs>
        <text x="20" y="24" fill="#71717a" fontSize="10" fontFamily="JetBrains Mono, monospace">
          CLICK ANY STAGE TO INSPECT
        </text>

        <g className="cursor-pointer" onClick={() => onSelect(stages[0].id)}>
          <rect x="20" y="42" width="144" height="66" rx="8" {...boxStyle(stages[0].id)} />
          <text x="92" y="71" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Page Context
          </text>
          <text x="92" y="90" textAnchor="middle" fill="#a1a1aa" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
            Live Parameters
          </text>
        </g>

        <g className="cursor-pointer" onClick={() => onSelect(stages[1].id)}>
          <rect x="20" y="128" width="144" height="66" rx="8" {...boxStyle(stages[1].id)} />
          <text x="92" y="157" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            3D Mascot UI
          </text>
          <text x="92" y="176" textAnchor="middle" fill="#a5b4fc" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
            Blender Interactive
          </text>
        </g>

        <path d="M164,75 L190,75 L190,104 L208,104" fill="none" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-3)" />
        <path d="M164,161 L190,161 L190,130 L208,130" fill="none" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-3)" />

        <g className="cursor-pointer" onClick={() => onSelect(stages[2].id)}>
          <rect x="212" y="58" width="158" height="118" rx="8" {...boxStyle(stages[2].id)} />
          <text x="291" y="92" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Tool Orchestration
          </text>
          <line x1="230" y1="104" x2="352" y2="104" stroke="#27272a" strokeWidth="1" />
          <text x="291" y="126" textAnchor="middle" fill="#a1a1aa" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Deterministic Math
          </text>
          <text x="291" y="146" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Grounded Reasoning
          </text>
        </g>

        <line x1="370" y1="117" x2="394" y2="117" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-3)" />

        <g className="cursor-pointer" onClick={() => onSelect(stages[3].id)}>
          <rect x="398" y="66" width="124" height="102" rx="8" {...boxStyle(stages[3].id)} />
          <text x="460" y="100" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Verified UI
          </text>
          <line x1="414" y1="112" x2="506" y2="112" stroke="#27272a" strokeWidth="1" />
          <text x="460" y="134" textAnchor="middle" fill="#a1a1aa" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Scenario Delta
          </text>
          <text x="460" y="152" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Safe Actions
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 540 215"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Interactive Automated Customer Onboarding Lifecycle"
    >
      <defs>
        <marker id="wf-arrow-4" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6.5,3.5 L0,6.5 Z" fill="#818cf8" />
        </marker>
      </defs>
      <text x="20" y="24" fill="#71717a" fontSize="10" fontFamily="JetBrains Mono, monospace">
        CLICK ANY STAGE TO INSPECT
      </text>

      <g className="cursor-pointer" onClick={() => onSelect(stages[0].id)}>
        <rect x="20" y="46" width="106" height="78" rx="8" {...boxStyle(stages[0].id)} />
        <text x="73" y="76" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Lead Event
        </text>
        <text x="73" y="95" textAnchor="middle" fill="#a1a1aa" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
          Webhook Trigger
        </text>
      </g>

      <line x1="126" y1="85" x2="150" y2="85" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-4)" />

      <g className="cursor-pointer" onClick={() => onSelect(stages[1].id)}>
        <rect x="154" y="46" width="106" height="78" rx="8" {...boxStyle(stages[1].id)} />
        <text x="207" y="76" textAnchor="middle" fill="#e0e7ff" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Validation
        </text>
        <text x="207" y="95" textAnchor="middle" fill="#a5b4fc" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
          Verify Payload
        </text>
      </g>

      <line x1="260" y1="85" x2="284" y2="85" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-4)" />

      <g className="cursor-pointer" onClick={() => onSelect(stages[2].id)}>
        <rect x="288" y="46" width="106" height="78" rx="8" {...boxStyle(stages[2].id)} />
        <text x="341" y="76" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Provisioning
        </text>
        <text x="341" y="95" textAnchor="middle" fill="#a1a1aa" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
          Account &amp; Prefs
        </text>
      </g>

      <line x1="394" y1="85" x2="418" y2="85" stroke="#818cf8" strokeWidth="1.4" markerEnd="url(#wf-arrow-4)" />

      <g className="cursor-pointer" onClick={() => onSelect(stages[3].id)}>
        <rect x="422" y="46" width="100" height="78" rx="8" {...boxStyle(stages[3].id)} />
        <text x="472" y="76" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Routing
        </text>
        <text x="472" y="95" textAnchor="middle" fill="#a5b4fc" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
          Welcome &amp; Assign
        </text>
      </g>

      <rect x="20" y="144" width="502" height="52" rx="8" fill="#0d0d11" stroke="#27272a" strokeWidth="1.1" />
      <text x="38" y="174" fill="#a1a1aa" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        END-TO-END AUTOMATION
      </text>
      <text x="504" y="174" textAnchor="end" fill="#818cf8" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        20+ Customers Onboarded
      </text>
    </svg>
  );
}

export function ProjectDiagram({ id }: ProjectDiagramProps) {
  const stages = PROJECT_STAGES[id];
  const [activeStageId, setActiveStageId] = useState<string>(stages[0].id);
  const activeStage = stages.find((s) => s.id === activeStageId) ?? stages[0];

  return (
    <div className="space-y-3">
      <InteractiveDiagramSvg id={id} activeStage={activeStage.id} onSelect={setActiveStageId} />

      <div className="flex flex-wrap items-center gap-1.5 border-t border-zinc-800/80 pt-3">
        {stages.map((stage, idx) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStageId(stage.id)}
              className={`whitespace-nowrap rounded px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-500/50'
                  : 'bg-[#101014] text-zinc-400 border border-zinc-800 hover:text-zinc-200'
              }`}
            >
              {idx + 1}. {stage.label}
            </button>
          );
        })}
      </div>

      <p className="text-xs leading-relaxed text-zinc-300">{activeStage.note}</p>
    </div>
  );
}
