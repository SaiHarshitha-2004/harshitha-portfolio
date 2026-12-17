import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Cloud,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layout,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Server,
  Wrench,
} from 'lucide-react';
import { Hero3DScene } from './components/Hero3DScene';
import { HeroCanvas } from './components/HeroCanvas';
import { Navbar } from './components/Navbar';
import { ProjectDiagram } from './components/ProjectDiagrams';
import { ResumeModal } from './components/ResumeModal';
import { Reveal } from './components/Reveal';
import { Tilt3DCard } from './components/Tilt3DCard';
import { Toast } from './components/Toast';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  FOCUS_AREAS,
  HERO_SUMMARY,
  NAV_ITEMS,
  PROJECTS,
  SITE_CONFIG,
  SKILL_CATEGORIES,
  SKILL_FILTERS,
  SkillCategoryKey,
} from './data/portfolioData';

const SKILL_ICON_MAP: Record<Exclude<SkillCategoryKey, 'All'>, typeof Code2> = {
  Programming: Code2,
  Backend: Server,
  Frontend: Layout,
  Databases: Database,
  AI: Cpu,
  Cloud: Cloud,
  Tools: Wrench,
};

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedSkillFilter, setSelectedSkillFilter] = useState<SkillCategoryKey>('All');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [noteName, setNoteName] = useState('');
  const [noteSubject, setNoteSubject] = useState('');
  const [noteMessage, setNoteMessage] = useState('');
  const [highlightedTarget, setHighlightedTarget] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (highlightTimerRef.current) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const handleInspectSection = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedTarget(targetId);
      if (highlightTimerRef.current) {
        window.clearTimeout(highlightTimerRef.current);
      }
      highlightTimerRef.current = window.setTimeout(() => {
        setHighlightedTarget((prev) => (prev === targetId ? null : prev));
      }, 2400);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleResumeAction = () => {
    if (SITE_CONFIG.resumePdfUrl.trim()) {
      const link = document.createElement('a');
      link.href = SITE_CONFIG.resumePdfUrl;
      link.download = 'Sai_Harshitha_M_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setResumeOpen(true);
    }
  };

  const handleSocialClick = (platform: 'GitHub' | 'LinkedIn') => {
    const configKey = platform === 'GitHub' ? 'githubUrl' : 'linkedinUrl';
    showToast(
      `${platform} link is not set yet. Add your profile URL to SITE_CONFIG.${configKey} in src/data/portfolioData.ts.`
    );
  };

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      showToast(`Unable to copy automatically. Value: ${value}`);
    }
  };

  const buildMailtoDetails = () => {
    const subjectText =
      noteSubject.trim() || `Portfolio Inquiry from ${noteName.trim() || 'Visitor'}`;
    const bodyLines = [
      noteName.trim() ? `From: ${noteName.trim()}` : '',
      '',
      noteMessage.trim(),
    ]
      .filter((line, idx) => line !== '' || idx === 1)
      .join('\n');

    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyLines)}`;

    return { subjectText, bodyLines, mailtoUrl };
  };

  const handleSendNote = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { mailtoUrl } = buildMailtoDetails();
    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.target = '_top';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    showToast(
      `Opening your email client for ${SITE_CONFIG.email}. If no mail app opens, use "Copy Message" to paste it directly.`
    );
  };

  const handleCopyNote = async () => {
    const { subjectText, bodyLines } = buildMailtoDetails();
    const formatted = `To: ${SITE_CONFIG.email}\nSubject: ${subjectText}\n\n${bodyLines}`;
    try {
      await navigator.clipboard.writeText(formatted);
      showToast('Formatted message copied to clipboard.');
    } catch {
      showToast(`Please copy manually and send to ${SITE_CONFIG.email}.`);
    }
  };

  const filteredSkills =
    selectedSkillFilter === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.key === selectedSkillFilter);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar activeSection={activeSection} onResumeClick={handleResumeAction} />

      <main className="no-print">
        {/* SECTION 2: HERO */}
        <section
          id="home"
          className="relative overflow-hidden border-b border-zinc-900 pt-20 pb-20 sm:pt-28 sm:pb-24"
        >
          <HeroCanvas />

          <div className="relative z-10 mx-auto max-w-6xl px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">
                  SOFTWARE DEVELOPMENT ENGINEER
                </p>

                <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]">
                  Building Intelligent Systems. Engineering What&apos;s Next.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                  I&apos;m Sai Harshitha, a Software Development Engineer focused on backend
                  engineering, AI-powered applications, agent orchestration, and scalable software
                  systems.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={scrollToProjects}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                  >
                    <span>Explore My Work</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleResumeAction}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-zinc-800 bg-[#101014] px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-700 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                  >
                    <Download className="h-4 w-4 text-indigo-400" />
                    <span>Download Resume</span>
                  </button>

                  <div className="flex items-center gap-2 sm:ml-2">
                    {SITE_CONFIG.githubUrl.trim() ? (
                      <a
                        href={SITE_CONFIG.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile"
                        title="GitHub"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 bg-[#101014] text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSocialClick('GitHub')}
                        aria-label="GitHub profile"
                        title="GitHub"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 bg-[#101014] text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                      >
                        <Github className="h-4 w-4" />
                      </button>
                    )}
                    {SITE_CONFIG.linkedinUrl.trim() ? (
                      <a
                        href={SITE_CONFIG.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn profile"
                        title="LinkedIn"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 bg-[#101014] text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSocialClick('LinkedIn')}
                        aria-label="LinkedIn profile"
                        title="LinkedIn"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 bg-[#101014] text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                      >
                        <Linkedin className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Hero3DScene onInspectSection={handleInspectSection} />
              </div>
            </div>

            {/* Bottom Summary Strip (4 items) */}
            <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-800/90 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_SUMMARY.map((item) => (
                <div key={item.label} className="bg-[#0d0d11] px-5 py-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-mono text-sm font-medium text-zinc-100 tabular-nums">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: ABOUT */}
        <section id="about" className="border-b border-zinc-900 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">About</p>
              <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl [text-wrap:balance]">
                Engineering reliable systems behind intelligent products.
              </h2>

              <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
                {/* Left Column: Narrative + Education Card */}
                <div className="space-y-8 lg:col-span-5">
                  <div className="space-y-4 text-base leading-relaxed text-zinc-400">
                    <p>
                      I&apos;m <span className="font-medium text-zinc-100">{SITE_CONFIG.fullName}</span>, a
                      Software Development Engineer at{' '}
                      <span className="font-medium text-zinc-100">Snaphomz</span> with prior
                      experience at{' '}
                      <span className="font-medium text-zinc-100">Inncircles Technologies</span>.
                    </p>
                    <p>
                      I focus on backend engineering and applied AI—combining structured data, LLM
                      reasoning, and deterministic rules into fast, verifiable products.
                    </p>
                  </div>

                  {/* Education Card */}
                  <div className="rounded-xl border border-zinc-800 bg-[#0d0d11] p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2.5 text-indigo-300">
                        <GraduationCap className="h-4 w-4 shrink-0" />
                        <span className="font-mono text-xs uppercase tracking-[0.18em]">
                          Education
                        </span>
                      </div>
                      <span className="font-mono text-xs font-medium text-indigo-300 tabular-nums">
                        {EDUCATION.grade}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-semibold text-zinc-100">
                      {EDUCATION.degree}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">{EDUCATION.institution}</p>
                    <p className="mt-3 font-mono text-xs text-zinc-500">{EDUCATION.period}</p>
                  </div>
                </div>

                {/* Right Column: Core Engineering Focus List (01–05) */}
                <div className="divide-y divide-zinc-900 rounded-xl border border-zinc-800/90 bg-[#0b0b0e] lg:col-span-7">
                  {FOCUS_AREAS.map((area) => (
                    <div
                      key={area.index}
                      className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-start sm:gap-6"
                    >
                      <span className="font-mono text-xs font-semibold text-indigo-400 tabular-nums sm:pt-1">
                        {area.index}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-zinc-100">{area.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 4: EXPERIENCE */}
        <section id="experience" className="border-b border-zinc-900 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">
                Experience
              </p>
              <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl [text-wrap:balance]">
                Production engineering across AI systems and full-stack platforms.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
                Delivering measurable gains in evaluation reliability, backend modularity, API
                throughput, and automated quality engineering.
              </p>

              <div className="mt-14 space-y-8">
                {EXPERIENCES.map((exp) => {
                  const isHighlighted = highlightedTarget === exp.id;
                  return (
                  <article
                    key={exp.company}
                    id={exp.id}
                    className={`scroll-mt-24 rounded-xl border bg-[#0d0d11] p-6 sm:p-8 transition-[border-color,box-shadow] duration-300 ${
                      isHighlighted
                        ? 'border-indigo-400/80 ring-2 ring-indigo-500/40'
                        : 'border-zinc-800'
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-xl font-bold text-zinc-50 sm:text-2xl">
                            {exp.company}
                          </h3>
                          {exp.badge && (
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-indigo-300">
                              · {exp.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-base font-medium text-indigo-300">{exp.role}</p>
                      </div>

                      <div className="font-mono text-xs text-zinc-400 sm:text-right">
                        <p className="text-zinc-200">{exp.period}</p>
                        <p className="mt-1 text-zinc-500">{exp.location}</p>
                      </div>
                    </div>

                    <p className="mt-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {exp.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-zinc-400">
                      {exp.stack.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-3">
                          <span className="text-zinc-300">{tech}</span>
                          {idx < exp.stack.length - 1 && (
                            <span aria-hidden="true" className="text-zinc-700">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 border-t border-zinc-800/80 pt-5">
                      <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
                        Key Contributions &amp; Outcomes
                      </h4>
                      <ul className="mt-3.5 space-y-2.5">
                        {exp.contributions.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 5: FEATURED PROJECTS */}
        <section id="projects" className="border-b border-zinc-900 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">
                Featured Projects
              </p>
              <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl [text-wrap:balance]">
                Selected work &amp; applied AI engineering.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
                Highlights from building conversational AI workflows, multimodal property
                insights, deterministic financial tooling, and automated onboarding pipelines.
              </p>
            </Reveal>

            <div className="mt-14 space-y-12">
              {PROJECTS.map((project, index) => {
                const reverseOrder = index % 2 === 1;
                const projectAnchorId = `project-${project.id}`;
                const isHighlighted = highlightedTarget === projectAnchorId;
                return (
                  <Reveal key={project.id}>
                    <article
                      id={projectAnchorId}
                      className={`scroll-mt-24 overflow-hidden rounded-xl border bg-[#0d0d11] transition-[border-color,box-shadow] duration-300 ${
                        isHighlighted
                          ? 'border-indigo-400/80 ring-2 ring-indigo-500/40'
                          : 'border-zinc-800'
                      }`}
                    >
                      <div className="grid items-stretch lg:grid-cols-12">
                        {/* Architecture Diagram + Metrics Column */}
                        <div
                          className={`flex flex-col justify-between border-zinc-800/80 bg-[#0b0b0e] p-6 sm:p-8 lg:col-span-6 ${
                            reverseOrder
                              ? 'lg:order-2 lg:border-l'
                              : 'lg:order-1 lg:border-r'
                          } border-b lg:border-b-0`}
                        >
                          <div>
                            <p className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-300">
                              {project.label}
                            </p>
                            <div className="mt-5 rounded-lg border border-zinc-800/90 bg-[#09090b] p-4">
                              <ProjectDiagram id={project.id} />
                            </div>
                          </div>

                          {project.results && project.results.length > 0 && (
                            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {project.results.map((res) => (
                                <div
                                  key={res.label}
                                  className="rounded-lg border border-zinc-800 bg-[#101014] px-4 py-3"
                                >
                                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                                    {res.label}
                                  </p>
                                  <p className="mt-1 font-mono text-sm font-semibold text-indigo-300 tabular-nums">
                                    {res.value}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Narrative & Engineering Details Column */}
                        <div
                          className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 ${
                            reverseOrder ? 'lg:order-1' : 'lg:order-2'
                          }`}
                        >
                          <div>
                            <h3 className="text-xl font-bold tracking-tight text-zinc-50 sm:text-2xl">
                              {project.title}
                            </h3>
                            <p className="mt-1.5 text-sm font-medium text-indigo-300">
                              {project.subtitle}
                            </p>
                            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                              {project.description}
                            </p>

                            <div className="mt-6">
                              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
                                Key Highlights
                              </h4>
                              <ul className="mt-3 space-y-2.5">
                                {project.highlights.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-400"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="mt-7 border-t border-zinc-800/80 pt-5">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-zinc-400">
                              {project.stack.map((tech, idx) => (
                                <span key={tech} className="inline-flex items-center gap-3">
                                  <span className="text-zinc-200">{tech}</span>
                                  {idx < project.stack.length - 1 && (
                                    <span aria-hidden="true" className="text-zinc-700">
                                      ·
                                    </span>
                                  )}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6: SKILLS */}
        <section id="skills" className="border-b border-zinc-900 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">Skills</p>
              <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl [text-wrap:balance]">
                Technical stack &amp; engineering capabilities.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
                Core languages, backend frameworks, AI orchestration tooling, databases, and cloud
                infrastructure used in production.
              </p>

              {/* Filter Tabs */}
              <div
                className="mt-8 flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Filter skills by category"
              >
                {SKILL_FILTERS.map((filter) => {
                  const active = selectedSkillFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedSkillFilter(filter)}
                      className={`whitespace-nowrap shrink-0 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer ${
                        active
                          ? 'border-indigo-500/60 bg-indigo-500/15 text-indigo-200'
                          : 'border-zinc-800 bg-[#0d0d11] text-zinc-400 hover:border-zinc-700 hover:text-zinc-100'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>

              {/* Skill Cards Grid */}
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredSkills.map((category) => {
                  const IconComponent = SKILL_ICON_MAP[category.key];
                  return (
                    <Tilt3DCard
                      key={category.key}
                      intensity={6}
                      className="rounded-xl border border-zinc-800 bg-[#0d0d11] p-6 transition-colors hover:border-indigo-500/40"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#101014] text-indigo-300">
                            <IconComponent className="h-4 w-4" />
                          </div>
                          <h3 className="text-base font-semibold text-zinc-100">
                            {category.title}
                          </h3>
                        </div>
                        <span className="font-mono text-xs text-zinc-500 tabular-nums">
                          {category.items.length}
                        </span>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {category.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-zinc-800/90 bg-[#101014] px-2.5 py-1 font-mono text-xs text-zinc-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </Tilt3DCard>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 7: ACHIEVEMENTS */}
        <section id="achievements" className="scroll-mt-24 border-b border-zinc-900 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">
                Achievements
              </p>
              <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl [text-wrap:balance]">
                Competitive problem solving &amp; verified fundamentals.
              </h2>

              <div className="mt-12 grid gap-6 md:grid-cols-3">
                {ACHIEVEMENTS.map((item) => (
                  <Tilt3DCard
                    key={item.title}
                    intensity={6}
                    className={`rounded-xl border bg-[#0d0d11] p-6 sm:p-7 transition-[border-color,box-shadow] duration-300 hover:border-indigo-500/40 ${
                      highlightedTarget === 'achievements'
                        ? 'border-indigo-400/80 ring-2 ring-indigo-500/40'
                        : 'border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-3xl font-bold tracking-tight text-zinc-50 tabular-nums">
                        {item.metric}
                      </span>
                      <Award className="h-5 w-5 text-indigo-400" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-indigo-300">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </Tilt3DCard>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 8: CONTACT */}
        <section id="contact" className="py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
                {/* Left Column: Direct Details */}
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">
                    Contact
                  </p>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl [text-wrap:balance]">
                    Let&apos;s build something meaningful.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-zinc-400">
                    Open to discussing backend engineering, applied AI workflows, and software
                    engineering opportunities. Reach out directly via email or phone.
                  </p>

                  <div className="mt-8 space-y-4">
                    {/* Email Card */}
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-[#0d0d11] p-4">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                          Email
                        </p>
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="mt-1 block truncate text-sm font-medium text-zinc-100 transition-colors hover:text-indigo-300"
                        >
                          {SITE_CONFIG.email}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('email', SITE_CONFIG.email)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-zinc-800 bg-[#101014] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white cursor-pointer"
                      >
                        {copiedField === 'email' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-indigo-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Phone Card */}
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-[#0d0d11] p-4">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                          Phone
                        </p>
                        <a
                          href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, '')}`}
                          className="mt-1 block font-mono text-sm font-medium text-zinc-100 tabular-nums transition-colors hover:text-indigo-300"
                        >
                          {SITE_CONFIG.phone}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('phone', SITE_CONFIG.phone)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-zinc-800 bg-[#101014] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white cursor-pointer"
                      >
                        {copiedField === 'phone' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-indigo-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Location + Social Links */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-900 pt-6">
                    <div className="inline-flex items-center gap-2 text-sm text-zinc-400">
                      <MapPin className="h-4 w-4 text-indigo-400" />
                      <span>{SITE_CONFIG.location}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {SITE_CONFIG.githubUrl.trim() ? (
                        <a
                          href={SITE_CONFIG.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub"
                          className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-[#101014] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                          <ExternalLink className="h-3 w-3 text-zinc-500" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSocialClick('GitHub')}
                          aria-label="GitHub"
                          className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-[#101014] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white cursor-pointer"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                          <ExternalLink className="h-3 w-3 text-zinc-500" />
                        </button>
                      )}
                      {SITE_CONFIG.linkedinUrl.trim() ? (
                        <a
                          href={SITE_CONFIG.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="LinkedIn"
                          className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-[#101014] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                        >
                          <Linkedin className="h-3.5 w-3.5" />
                          <span>LinkedIn</span>
                          <ExternalLink className="h-3 w-3 text-zinc-500" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSocialClick('LinkedIn')}
                          aria-label="LinkedIn"
                          className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-[#101014] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white cursor-pointer"
                        >
                          <Linkedin className="h-3.5 w-3.5" />
                          <span>LinkedIn</span>
                          <ExternalLink className="h-3 w-3 text-zinc-500" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column: Interactive "Send a Note" Form */}
                <div className="rounded-xl border border-zinc-800 bg-[#0d0d11] p-6 sm:p-8 lg:col-span-7">
                  <div className="flex items-center justify-between gap-4 border-b border-zinc-800/80 pb-5">
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-100">Send a Note</h3>
                      <p className="mt-1 text-xs text-zinc-400">
                        Opens your default email client pre-addressed to {SITE_CONFIG.email}
                      </p>
                    </div>
                    <Mail className="h-5 w-5 text-indigo-400 shrink-0" />
                  </div>

                  <form onSubmit={handleSendNote} className="mt-6 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-xs uppercase tracking-[0.14em] text-zinc-400"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={noteName}
                          onChange={(e) => setNoteName(e.target.value)}
                          placeholder="Jane Doe"
                          className="mt-2 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block font-mono text-xs uppercase tracking-[0.14em] text-zinc-400"
                        >
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={noteSubject}
                          onChange={(e) => setNoteSubject(e.target.value)}
                          placeholder="Backend Engineering Role / Collaboration"
                          className="mt-2 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-xs uppercase tracking-[0.14em] text-zinc-400"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={noteMessage}
                        onChange={(e) => setNoteMessage(e.target.value)}
                        placeholder="Share a quick note about your team, system challenge, or opportunity..."
                        className="mt-2 w-full resize-y rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                        <Phone className="h-3.5 w-3.5" />
                        Or call directly: {SITE_CONFIG.phone}
                      </span>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={handleCopyNote}
                          className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-zinc-800 bg-[#101014] px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Message</span>
                        </button>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                        >
                          <Send className="h-4 w-4" />
                          <span>Open in Email Client</span>
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* SECTION 9: FOOTER */}
      <footer className="no-print border-t border-zinc-900 bg-[#09090b] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights reserved.</p>
          <p className="font-mono text-zinc-400">
            {SITE_CONFIG.role} · {SITE_CONFIG.location}
          </p>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
