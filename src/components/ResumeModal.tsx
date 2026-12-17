import { useEffect } from 'react';
import { Printer, X, Mail, Phone, MapPin } from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  PROJECTS,
  SITE_CONFIG,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="print-only-sheet relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-zinc-800 bg-[#0b0b0e] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 bg-[#0e0e12] px-6 py-4">
          <div>
            <h2 id="resume-modal-title" className="text-base font-semibold text-zinc-100">
              Resume Preview — {SITE_CONFIG.fullName}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Tip: Set <code className="font-mono text-indigo-300">SITE_CONFIG.resumePdfUrl</code>{' '}
              to a hosted PDF path in <code className="font-mono text-zinc-300">public/</code> for direct download.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-800 bg-[#101014] text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="print-scroll-body overflow-y-auto px-6 py-7 sm:px-10 sm:py-9 space-y-8 text-sm leading-relaxed text-zinc-300">
          {/* Header */}
          <div className="border-b border-zinc-800 pb-6">
            <h3 className="text-2xl font-bold tracking-tight text-zinc-50">
              {SITE_CONFIG.fullName}
            </h3>
            <p className="mt-1 text-sm font-medium text-indigo-300">{SITE_CONFIG.role}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                {SITE_CONFIG.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-zinc-500" />
                {SITE_CONFIG.email}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Phone className="h-3.5 w-3.5 text-zinc-500" />
                {SITE_CONFIG.phone}
              </span>
            </div>
          </div>

          {/* Summary */}
          <section className="space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-300">
              Summary
            </h4>
            <p className="text-zinc-300">
              Software Development Engineer focused on backend engineering, applied AI workflows,
              and scalable software systems—turning complex data, LLM reasoning, and business rules
              into reliable, verifiable products.
            </p>
          </section>

          {/* Experience */}
          <section className="space-y-5">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-300">
              Experience
            </h4>
            {EXPERIENCES.map((exp) => (
              <div key={exp.company} className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-semibold text-zinc-100">{exp.role}</span>
                    <span className="text-zinc-500"> · </span>
                    <span className="text-zinc-200">{exp.company}</span>
                  </div>
                  <span className="font-mono text-xs text-zinc-400">
                    {exp.period} · {exp.location}
                  </span>
                </div>
                <ul className="list-disc space-y-1.5 pl-5 text-xs sm:text-sm text-zinc-300">
                  {exp.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Projects */}
          <section className="space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-300">
              Selected Projects
            </h4>
            <div className="space-y-4">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="space-y-1.5 border-b border-zinc-800/70 pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-zinc-100">{project.title}</p>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {project.stack.join(' · ')}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400">{project.description}</p>
                  <ul className="list-disc space-y-1 pl-5 text-xs text-zinc-300">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="space-y-2.5">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-300">
              Education
            </h4>
            <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-zinc-800/80 bg-[#101014] p-4">
              <div>
                <p className="font-semibold text-zinc-100">{EDUCATION.degree}</p>
                <p className="text-xs text-zinc-400">{EDUCATION.institution}</p>
              </div>
              <div className="text-right font-mono text-xs">
                <p className="text-indigo-300 font-medium">{EDUCATION.grade}</p>
                <p className="text-zinc-500">{EDUCATION.period}</p>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section className="space-y-2.5">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-300">
              Technical Skills
            </h4>
            <div className="grid gap-2 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.key} className="text-xs">
                  <span className="font-semibold text-zinc-100">{cat.title}: </span>
                  <span className="text-zinc-400">{cat.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section className="space-y-2.5">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-300">
              Achievements
            </h4>
            <div className="grid gap-3 sm:grid-cols-3">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.title}
                  className="rounded-lg border border-zinc-800/80 bg-[#101014] p-3"
                >
                  <p className="font-mono text-sm font-semibold text-zinc-100 tabular-nums">
                    {ach.metric}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-indigo-300">{ach.title}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
