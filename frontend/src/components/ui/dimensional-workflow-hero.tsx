import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  Database,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  Lock,
  MessageSquare,
  Pill,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type Side = 'left' | 'right';

export type IconName =
  | 'pill'
  | 'graduation-cap'
  | 'building-2'
  | 'shield-check'
  | 'database'
  | 'activity'
  | 'calendar'
  | 'file-text'
  | 'server'
  | 'layers'
  | 'check-circle'
  | 'sparkles'
  | 'globe'
  | 'lock'
  | 'bar-chart'
  | 'bell';

export interface ChapterStep {
  id: string;
  title: string;
  detail: string;
  metric?: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  icon: IconName;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  accent?: 'gold' | 'teal' | 'navy';
}

export interface DiagramEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
}

export interface WorkflowDiagram {
  title: string;
  subtitle: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface FinishedSite {
  domain: string;
  title: string;
  subtitle: string;
  statusLabel: string;
  highlights: { label: string; value: string }[];
  modules: { name: string; status: string; icon: IconName }[];
}

export interface ChapterBase {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  side: Side;
  icon: IconName;
  steps: ChapterStep[];
}

export interface WorkflowChapter extends ChapterBase {
  kind: 'workflow';
  diagram: WorkflowDiagram;
}

export interface BuildChapter extends ChapterBase {
  kind: 'build';
  finishedSite: FinishedSite;
}

export type Chapter = WorkflowChapter | BuildChapter;

export interface EmphasisText {
  prefix: string;
  highlight: string;
  suffix?: string;
}

export interface ScrollExperienceContent {
  badge: string;
  headline: EmphasisText;
  subheadline: string;
  logoSrc: string;
  logoAlt: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  chapters: Chapter[];
}

export interface ScrollExperienceMotion {
  scrub?: number | boolean;
  tiltMaxDeg?: number;
  enablePinning?: boolean;
}

interface DimensionalWorkflowHeroProps {
  content: ScrollExperienceContent;
  motionConfig?: ScrollExperienceMotion;
  className?: string;
}

const ICON_MAP: Record<IconName, React.ComponentType<{ className?: string }>> = {
  pill: Pill,
  'graduation-cap': GraduationCap,
  'building-2': Building2,
  'shield-check': ShieldCheck,
  database: Database,
  activity: Activity,
  calendar: Calendar,
  'file-text': FileText,
  server: Server,
  layers: Layers,
  'check-circle': CheckCircle2,
  sparkles: Sparkles,
  globe: Globe,
  lock: Lock,
  'bar-chart': BarChart3,
  bell: Bell,
};

function renderIcon(name: IconName, className = 'w-4 h-4') {
  const Icon = ICON_MAP[name] ?? Layers;
  return <Icon className={className} />;
}

const WorkflowDiagramStage: React.FC<{ diagram: WorkflowDiagram }> = ({ diagram }) => {
  const nodeMap = new Map(diagram.nodes.map((n) => [n.id, n]));

  return (
    <div className="relative w-full rounded-2xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white/95 dark:bg-[#0E1E36]/95 p-5 sm:p-7 shadow-editorial overflow-hidden">
      <div className="absolute inset-0 dwh-grid-bg opacity-60 pointer-events-none" />
      <div className="relative z-10 flex items-center justify-between gap-3 pb-4 border-b border-[#0A1628]/10 dark:border-[#F6F3EC]/10">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#1E6F78] dark:text-[#C8A45D]">
            System Architecture Flow
          </p>
          <h4 className="text-base sm:text-lg font-bold text-[#0A1628] dark:text-[#F6F3EC]">
            {diagram.title}
          </h4>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#1E6F78]/12 text-[#1E6F78] dark:bg-[#C8A45D]/15 dark:text-[#C8A45D] border border-[#1E6F78]/25 dark:border-[#C8A45D]/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live Blueprint
        </span>
      </div>

      <p className="relative z-10 mt-3 text-xs sm:text-sm text-[#0A1628]/70 dark:text-[#F6F3EC]/70">
        {diagram.subtitle}
      </p>

      {/* Desktop spatial node-edge canvas */}
      <div className="relative z-10 mt-5 hidden sm:block h-[270px] w-full">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="dwhEdgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1E6F78" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#C8A45D" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          {diagram.edges.map((edge) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const midX = (from.x + to.x) / 2;
            const pathD = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
            return (
              <g key={edge.id}>
                <path
                  d={pathD}
                  fill="none"
                  stroke="url(#dwhEdgeGrad)"
                  strokeWidth="0.7"
                  strokeDasharray="1.8 1.2"
                />
              </g>
            );
          })}
        </svg>

        {diagram.nodes.map((node) => {
          const accentClasses =
            node.accent === 'gold'
              ? 'border-[#C8A45D]/50 bg-[#F6F3EC] dark:bg-[#132542]'
              : node.accent === 'teal'
              ? 'border-[#1E6F78]/50 bg-white dark:bg-[#0D2137]'
              : 'border-[#0A1628]/20 dark:border-[#F6F3EC]/20 bg-white dark:bg-[#102038]';

          return (
            <div
              key={node.id}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className={cn(
                'dwh-node-card absolute w-[155px] rounded-xl border px-3 py-2.5 shadow-sm',
                accentClasses
              )}
            >
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#0A1628] text-[#C8A45D] dark:bg-[#C8A45D]/15 dark:text-[#C8A45D] flex items-center justify-center shrink-0">
                  {renderIcon(node.icon, 'w-3.5 h-3.5')}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#0A1628] dark:text-[#F6F3EC] truncate">
                    {node.label}
                  </p>
                  {node.sublabel && (
                    <p className="text-[10px] text-[#0A1628]/60 dark:text-[#F6F3EC]/60 truncate">
                      {node.sublabel}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile stacked node list */}
      <div className="relative z-10 mt-4 grid grid-cols-1 gap-2.5 sm:hidden">
        {diagram.nodes.map((node) => (
          <div
            key={node.id}
            className="flex items-center gap-3 rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-[#F6F3EC]/70 dark:bg-[#0A1628]/70 px-3 py-2.5"
          >
            <span className="w-8 h-8 rounded-lg bg-[#0A1628] text-[#C8A45D] flex items-center justify-center shrink-0">
              {renderIcon(node.icon, 'w-4 h-4')}
            </span>
            <div>
              <p className="text-xs font-semibold text-[#0A1628] dark:text-[#F6F3EC]">
                {node.label}
              </p>
              {node.sublabel && (
                <p className="text-[11px] text-[#0A1628]/65 dark:text-[#F6F3EC]/65">
                  {node.sublabel}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const FinishedSiteStage: React.FC<{ site: FinishedSite }> = ({ site }) => (
  <div className="relative w-full rounded-2xl border border-[#C8A45D]/35 bg-[#0A1628] text-[#F6F3EC] p-5 sm:p-7 shadow-editorial overflow-hidden">
    <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#1E6F78]/20 blur-3xl pointer-events-none" />
    <div className="relative z-10 flex items-center justify-between gap-3 pb-4 border-b border-white/10">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#C8A45D]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#1E6F78]" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="ml-2 text-xs font-mono text-[#F6F3EC]/70">{site.domain}</span>
      </div>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        {site.statusLabel}
      </span>
    </div>

    <div className="relative z-10 mt-5">
      <h4 className="text-lg sm:text-xl font-bold text-white">{site.title}</h4>
      <p className="mt-1 text-xs sm:text-sm text-[#F6F3EC]/75">{site.subtitle}</p>
    </div>

    <div className="relative z-10 mt-5 grid grid-cols-3 gap-2.5">
      {site.highlights.map((item) => (
        <div
          key={item.label}
          className="rounded-xl bg-white/5 border border-white/10 px-3 py-2.5"
        >
          <p className="text-[10px] uppercase tracking-wider text-[#F6F3EC]/60">{item.label}</p>
          <p className="mt-1 text-sm sm:text-base font-bold text-[#C8A45D]">{item.value}</p>
        </div>
      ))}
    </div>

    <div className="relative z-10 mt-4 space-y-2">
      {site.modules.map((mod) => (
        <div
          key={mod.name}
          className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#1E6F78]/30 text-[#C8A45D] flex items-center justify-center">
              {renderIcon(mod.icon, 'w-3.5 h-3.5')}
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#F6F3EC]">{mod.name}</span>
          </div>
          <span className="text-[11px] font-mono text-emerald-300">{mod.status}</span>
        </div>
      ))}
    </div>
  </div>
);

export const DimensionalWorkflowHero: React.FC<DimensionalWorkflowHeroProps> = ({
  content,
  motionConfig,
  className,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pinnedRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const enablePinning = motionConfig?.enablePinning ?? true;
  const tiltMax = motionConfig?.tiltMaxDeg ?? 5;

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      if (reduced || !isDesktop || !enablePinning || !pinnedRef.current) return;

      const total = content.chapters.length;
      if (total <= 1) return;

      const trigger = ScrollTrigger.create({
        trigger: pinnedRef.current,
        start: 'top top',
        end: () => `+=${total * 520}`,
        pin: true,
        scrub: motionConfig?.scrub ?? 0.6,
        onUpdate: (self) => {
          const next = Math.min(total - 1, Math.floor(self.progress * total));
          setActiveIndex(next);
          if (stageRef.current) {
            const wave = Math.sin(self.progress * Math.PI * 2);
            gsap.set(stageRef.current, {
              rotateY: wave * 2.5,
              rotateX: (0.5 - self.progress) * 2.5,
            });
          }
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: rootRef, dependencies: [content.chapters.length, enablePinning] }
  );

  const activeChapter = content.chapters[activeIndex] ?? content.chapters[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * tiltMax).toFixed(2)),
      ry: Number((nx * tiltMax).toFixed(2)),
    });
  };

  return (
    <section
      ref={rootRef}
      className={cn(
        'dwh-root bg-[#F6F3EC] text-[#0A1628] dark:bg-[#0A1628] dark:text-[#F6F3EC]',
        className
      )}
    >
      {/* Executive Hero Intro */}
      <div className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 border-b border-[#0A1628]/10 dark:border-[#F6F3EC]/10 overflow-hidden">
        <div className="absolute inset-0 dwh-grid-bg opacity-50 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[460px] h-[460px] rounded-full bg-[#1E6F78]/12 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full bg-[#C8A45D]/12 blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#C8A45D]/40 bg-white/80 dark:bg-[#102038]/80 backdrop-blur-sm text-xs font-semibold tracking-wide text-[#0A1628] dark:text-[#F6F3EC]">
              <span className="w-2 h-2 rounded-full bg-[#1E6F78]" />
              <span>{content.badge}</span>
            </div>

            <h1 className="mt-7 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#0A1628] dark:text-[#F6F3EC]">
              {content.headline.prefix}{' '}
              <span className="text-[#1E6F78] dark:text-[#C8A45D]">
                {content.headline.highlight}
              </span>
              {content.headline.suffix ? ` ${content.headline.suffix}` : ''}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#0A1628]/75 dark:text-[#F6F3EC]/75 max-w-2xl mx-auto leading-relaxed">
              {content.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={content.primaryCta.href}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#0A1628] text-[#F6F3EC] dark:bg-[#C8A45D] dark:text-[#0A1628] hover:opacity-90 transition-all shadow-editorial"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{content.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={content.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border border-[#1E6F78]/40 bg-white/80 dark:bg-[#102038]/80 text-[#0A1628] dark:text-[#F6F3EC] hover:border-[#C8A45D] transition-colors"
              >
                <span>{content.secondaryCta.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#1E6F78] dark:text-[#C8A45D]" />
              </a>
            </div>
          </div>

          {/* Logo Showcase Emblem — Preserving exact proportions & colors */}
          <div className="mt-12 max-w-md mx-auto rounded-2xl bg-white border border-[#0A1628]/10 shadow-editorial p-4 sm:p-5 flex items-center justify-center">
            <img
              src={content.logoSrc}
              alt={content.logoAlt}
              className="h-20 sm:h-24 w-auto object-contain"
            />
          </div>
        </div>
      </div>

      {/* Desktop Scroll-Driven Pinned Stage */}
      <div
        ref={pinnedRef}
        className="hidden lg:block relative min-h-screen bg-[#F6F3EC] dark:bg-[#0A1628]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-screen flex flex-col justify-center">
          {/* Chapter Selector Pills */}
          <div className="flex items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2.5">
              {content.chapters.map((chapter, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all border',
                      active
                        ? 'bg-[#0A1628] text-[#F6F3EC] border-[#0A1628] dark:bg-[#C8A45D] dark:text-[#0A1628] dark:border-[#C8A45D] shadow-sm'
                        : 'bg-white/75 dark:bg-[#102038]/75 text-[#0A1628]/75 dark:text-[#F6F3EC]/75 border-[#0A1628]/15 dark:border-[#F6F3EC]/15 hover:border-[#1E6F78]'
                    )}
                  >
                    {renderIcon(chapter.icon, 'w-3.5 h-3.5')}
                    <span>0{idx + 1}. {chapter.eyebrow}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-mono text-[#1E6F78] dark:text-[#C8A45D]">
              Scroll or select sector ({activeIndex + 1} / {content.chapters.length})
            </span>
          </div>

          {/* Two-Column Dimensional Layout */}
          <div
            className={cn(
              'grid grid-cols-12 gap-10 items-center',
              activeChapter.side === 'right' ? '' : ''
            )}
          >
            <div
              className={cn(
                'col-span-5 space-y-5',
                activeChapter.side === 'right' ? 'order-2' : 'order-1'
              )}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E6F78]/12 text-[#1E6F78] dark:bg-[#C8A45D]/15 dark:text-[#C8A45D] text-xs font-semibold">
                {renderIcon(activeChapter.icon, 'w-3.5 h-3.5')}
                <span>{activeChapter.eyebrow}</span>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#0A1628] dark:text-[#F6F3EC]">
                {activeChapter.title}
              </h2>

              <p className="text-sm sm:text-base text-[#0A1628]/75 dark:text-[#F6F3EC]/75 leading-relaxed">
                {activeChapter.description}
              </p>

              <div className="space-y-3 pt-2">
                {activeChapter.steps.map((step) => (
                  <div
                    key={step.id}
                    className="rounded-xl border border-[#0A1628]/12 dark:border-[#F6F3EC]/12 bg-white/80 dark:bg-[#102038]/80 px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#0A1628] dark:text-[#F6F3EC]">
                        {step.title}
                      </p>
                      {step.metric && (
                        <span className="text-[11px] font-mono font-semibold text-[#1E6F78] dark:text-[#C8A45D]">
                          {step.metric}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#0A1628]/65 dark:text-[#F6F3EC]/65">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={cn(
                'col-span-7 dwh-perspective',
                activeChapter.side === 'right' ? 'order-1' : 'order-2'
              )}
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
            >
              <div
                ref={stageRef}
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
                className="dwh-stage-card"
              >
                {activeChapter.kind === 'workflow' ? (
                  <WorkflowDiagramStage diagram={activeChapter.diagram} />
                ) : (
                  <FinishedSiteStage site={activeChapter.finishedSite} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Clean Stacked Chapter Flow */}
      <div className="lg:hidden py-14 space-y-14 max-w-4xl mx-auto px-4 sm:px-6">
        {content.chapters.map((chapter, idx) => (
          <div key={chapter.id} className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E6F78]/12 text-[#1E6F78] dark:bg-[#C8A45D]/15 dark:text-[#C8A45D] text-xs font-semibold">
                {renderIcon(chapter.icon, 'w-3.5 h-3.5')}
                <span>0{idx + 1}. {chapter.eyebrow}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] dark:text-[#F6F3EC]">
                {chapter.title}
              </h2>
              <p className="text-sm text-[#0A1628]/75 dark:text-[#F6F3EC]/75 leading-relaxed">
                {chapter.description}
              </p>
            </div>

            {chapter.kind === 'workflow' ? (
              <WorkflowDiagramStage diagram={chapter.diagram} />
            ) : (
              <FinishedSiteStage site={chapter.finishedSite} />
            )}

            <div className="grid sm:grid-cols-3 gap-3">
              {chapter.steps.map((step) => (
                <div
                  key={step.id}
                  className="rounded-xl border border-[#0A1628]/12 dark:border-[#F6F3EC]/12 bg-white/85 dark:bg-[#102038]/85 p-3.5"
                >
                  <p className="text-xs font-bold text-[#0A1628] dark:text-[#F6F3EC]">
                    {step.title}
                  </p>
                  <p className="mt-1 text-xs text-[#0A1628]/65 dark:text-[#F6F3EC]/65">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DimensionalWorkflowHero;
