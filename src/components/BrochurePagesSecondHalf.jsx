import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Calendar,
  Check,
  Clock,
  Cloud,
  Code2,
  Copy,
  Database,
  Eye,
  FileText,
  Globe,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  PenTool,
  Phone,
  Search,
  Settings,
  User,
  Users,
  UtensilsCrossed,
  Workflow,
} from 'lucide-react';
import { BROCHURE_META } from '../data/brochureData';
import {
  CosmoClubSalesMockup,
  MsAcademyMockup,
  PageFooter,
  PageHeader,
  SectionEyebrow,
} from './BrochureShared';

export function MsAcademyPage({ page }) {
  const capIcons = {
    code: Code2,
    cloud: Cloud,
    database: Database,
    settings: Settings,
    chart: BarChart3,
  };

  return (
    <div className="flex h-full w-full flex-col brochure-paper px-7 py-5 sm:px-9 sm:py-6 text-[#0D2235]">
      <PageHeader sectionLabel={page.headerSection} />

      <SectionEyebrow>{page.eyebrow}</SectionEyebrow>
      <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#0D2235]">
        {page.title}
      </h2>
      <p className="font-serif-editorial text-xs text-[#147B77] mb-3">
        {page.subtitle}
      </p>

      {/* 4 Metadata chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3.5">
        {page.meta.map((m, idx) => (
          <div
            key={m.label}
            className="rounded-lg border border-[#0D2235]/10 bg-white px-2.5 py-1.5 flex items-center gap-2"
          >
            <span
              className={`h-6 w-0.5 rounded-full shrink-0 ${
                idx % 2 === 0 ? 'bg-[#147B77]' : 'bg-[#E5A436]'
              }`}
            />
            <div className="min-w-0">
              <p className="text-[7px] font-bold tracking-wider text-[#0D2235]/55 uppercase">
                {m.label}
              </p>
              <p className="truncate text-[10.5px] font-extrabold text-[#0D2235]">
                {m.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Illustrative Interface */}
      <MsAcademyMockup />

      <p className="mt-3 font-serif-editorial text-[10px] leading-relaxed text-[#0D2235]/85">
        {page.summary}
      </p>

      {/* Technical Capabilities Demonstrated */}
      <div className="mt-3 flex-1">
        <p className="text-[8.5px] font-bold tracking-[0.16em] uppercase text-[#147B77] mb-1.5">
          TECHNICAL CAPABILITIES DEMONSTRATED
        </p>
        <div className="divide-y divide-[#0D2235]/10">
          {page.capabilities.map((cap) => {
            const Icon = capIcons[cap.icon] || Code2;
            return (
              <div key={cap.num} className="flex items-start gap-2.5 py-1.5">
                <span className="text-xs font-extrabold text-[#E5A436] w-3 shrink-0">
                  {cap.num}
                </span>
                <Icon className="h-3.5 w-3.5 text-[#147B77] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold text-[#0D2235]">
                    {cap.title}
                  </p>
                  <p className="font-serif-editorial text-[9.5px] text-[#0D2235]/75 leading-snug">
                    {cap.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Technology Used */}
      <div className="mt-2">
        <p className="text-[8px] font-bold tracking-[0.16em] uppercase text-[#147B77] mb-1.5">
          TECHNOLOGY USED
        </p>
        <div className="flex flex-wrap gap-1.5">
          {page.techUsed.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-[#0D2235] px-3 py-1 text-[9px] font-semibold text-white"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <PageFooter pageNumber={page.pageNumber} />
    </div>
  );
}

export function CosmoClubPage({ page }) {
  const modIcons = [
    UtensilsCrossed,
    Workflow,
    User,
    BarChart3,
    FileText,
  ];

  return (
    <div className="flex h-full w-full flex-col brochure-paper px-7 py-5 sm:px-9 sm:py-6 text-[#0D2235]">
      <PageHeader sectionLabel={page.headerSection} />

      <SectionEyebrow>{page.eyebrow}</SectionEyebrow>
      <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#0D2235]">
        {page.title}
      </h2>
      <p className="font-serif-editorial text-xs text-[#147B77] mb-2.5">
        {page.subtitle}
      </p>

      {/* 2 Meta chips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2.5">
        {page.meta.map((m, idx) => (
          <div
            key={m.label}
            className="rounded-lg border border-[#0D2235]/10 bg-white px-3 py-1.5 flex items-center gap-2"
          >
            <span
              className={`h-6 w-0.5 rounded-full shrink-0 ${
                idx === 0 ? 'bg-[#147B77]' : 'bg-[#E5A436]'
              }`}
            />
            <div>
              <p className="text-[7px] font-bold tracking-wider text-[#0D2235]/55 uppercase">
                {m.label}
              </p>
              <p className="text-[10.5px] font-extrabold text-[#0D2235]">
                {m.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="font-serif-editorial text-[10px] leading-relaxed text-[#0D2235]/85 mb-2.5">
        {page.summary}
      </p>

      <CosmoClubSalesMockup />

      {/* Key Modules Implemented */}
      <div className="mt-3">
        <p className="text-[8.5px] font-bold tracking-[0.16em] uppercase text-[#147B77] mb-2">
          KEY MODULES IMPLEMENTED
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {page.modules.map((mod, idx) => {
            const Icon = modIcons[idx % modIcons.length];
            return (
              <div
                key={mod.num}
                className="rounded-xl border border-[#0D2235]/10 bg-white p-2 flex flex-col"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-extrabold text-[#E5A436]">
                    {mod.num}
                  </span>
                  <Icon className="h-3 w-3 text-[#147B77]" />
                </div>
                <p className="text-[7.5px] font-extrabold leading-tight text-[#0D2235] mb-1">
                  {mod.title}
                </p>
                <ul className="space-y-0.5">
                  {mod.items.map((item) => (
                    <li
                      key={item}
                      className="text-[7px] leading-tight text-[#0D2235]/75"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom 3 columns: Tech stack, Implementation experience, Demonstrates */}
      <div className="mt-3 grid grid-cols-12 gap-3 flex-1 items-stretch">
        <div className="col-span-12 sm:col-span-3">
          <p className="text-[8px] font-bold tracking-[0.14em] uppercase text-[#147B77] mb-1.5">
            TECHNOLOGY STACK
          </p>
          <div className="flex flex-wrap gap-1">
            {page.techStack.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[#0D2235]/15 bg-white px-2 py-0.5 text-[7.5px] font-semibold text-[#0D2235]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="col-span-12 sm:col-span-5">
          <p className="text-[8px] font-bold tracking-[0.14em] uppercase text-[#147B77] mb-1.5">
            IMPLEMENTATION EXPERIENCE
          </p>
          <ul className="space-y-0.5">
            {page.implementationExperience.map((item) => (
              <li
                key={item}
                className="flex items-start gap-1 text-[8px] leading-tight text-[#0D2235]/80"
              >
                <span className="text-[#E5A436] font-bold">^</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 sm:col-span-4 rounded-xl bg-[#147B77] p-3 text-white bg-concentric-arcs flex flex-col justify-center">
          <p className="text-[7.5px] font-bold tracking-[0.16em] text-[#E5A436] uppercase mb-1">
            WHAT THIS DEMONSTRATES
          </p>
          <p className="font-serif-editorial text-[8.5px] leading-snug text-white/95">
            {page.demonstrates}
          </p>
        </div>
      </div>

      <PageFooter pageNumber={page.pageNumber} />
    </div>
  );
}

export function ProposedStaffErpPage({ page }) {
  const [activeStep, setActiveStep] = useState(null);
  const modIcons = [
    User,
    Clock,
    Calendar,
    Briefcase,
    Workflow,
    Layers,
    LayoutGrid,
  ];

  return (
    <div className="flex h-full w-full flex-col brochure-paper px-7 py-5 sm:px-9 sm:py-6 text-[#0D2235]">
      <PageHeader sectionLabel={page.headerSection} />

      <div className="flex items-start justify-between gap-3">
        <div>
          <SectionEyebrow>{page.eyebrow}</SectionEyebrow>
          <h2 className="text-xl sm:text-2xl font-extrabold leading-tight tracking-tight text-[#0D2235]">
            {page.title}
          </h2>
        </div>
        <span className="shrink-0 rounded-full bg-[#E5A436] px-3 py-1 text-[8.5px] font-extrabold tracking-widest text-[#0D2235] uppercase">
          {page.statusBadge}
        </span>
      </div>

      <p className="mt-2 font-serif-editorial text-[9.5px] leading-relaxed text-[#0D2235]/85">
        {page.summary}
      </p>

      {/* Dark Navy 4-step workflow bar */}
      <div className="mt-3 rounded-xl bg-[#0D2235] px-3 py-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {page.flowSteps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <React.Fragment key={step.role}>
                <button
                  type="button"
                  onClick={() => setActiveStep(isActive ? null : idx)}
                  className={`flex items-center gap-2 rounded-lg px-2 py-1 text-left transition cursor-pointer ${
                    isActive ? 'bg-white/10 ring-1 ring-[#E5A436]' : 'hover:bg-white/5'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
                      idx === 3
                        ? 'bg-[#E5A436] text-[#0D2235]'
                        : idx === 0
                          ? 'bg-[#147B77]/40 text-white border border-white/25'
                          : 'bg-[#147B77] text-white'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="leading-tight">
                    <p className="text-[9px] font-bold text-white">{step.role}</p>
                    <p className="text-[7.5px] text-white/65">{step.action}</p>
                  </div>
                </button>
                {idx < page.flowSteps.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[#E5A436] shrink-0 hidden sm:block" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Proposed Modules 2-column grid */}
      <div className="mt-3 flex-1">
        <p className="text-[8.5px] font-bold tracking-[0.16em] uppercase text-[#147B77] mb-2">
          PROPOSED MODULES
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {page.modules.map((mod, idx) => {
            const Icon = modIcons[idx % modIcons.length];
            return (
              <div
                key={mod.num}
                className="rounded-xl border border-[#0D2235]/10 bg-white px-3 py-2 flex items-start gap-2.5"
              >
                <span className="text-sm font-extrabold text-[#E5A436] shrink-0 leading-none mt-0.5">
                  {mod.num}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-[8.5px] font-extrabold text-[#0D2235]">
                      {mod.title}
                    </p>
                    <Icon className="h-3 w-3 text-[#147B77] shrink-0" />
                  </div>
                  <ul className="mt-1 space-y-0.5">
                    {mod.items.map((item) => (
                      <li
                        key={item}
                        className="text-[7.5px] leading-tight text-[#0D2235]/75"
                      >
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          {/* 8th slot: Implementation Approach teal card */}
          <div className="rounded-xl bg-[#147B77] p-3 text-white flex flex-col justify-center">
            <p className="text-[8px] font-bold tracking-[0.14em] text-[#E5A436] uppercase mb-1">
              IMPLEMENTATION APPROACH
            </p>
            <p className="font-serif-editorial text-[8.5px] leading-snug text-white/95">
              {page.implementationApproach}
            </p>
          </div>
        </div>
      </div>

      {/* Goal + Disclaimer */}
      <div className="mt-2.5 grid grid-cols-12 gap-3 items-center">
        <p className="col-span-12 sm:col-span-7 font-serif-editorial text-[9.5px] leading-snug text-[#0D2235]">
          <strong className="font-extrabold">Our goal:</strong> {page.goal}
        </p>
        <div className="col-span-12 sm:col-span-5 rounded-lg border-l-2 border-[#E5A436] bg-white px-2.5 py-1.5 text-[7.5px] leading-snug text-[#0D2235]/75">
          {page.disclaimer}
        </div>
      </div>

      <PageFooter pageNumber={page.pageNumber} />
    </div>
  );
}

export function TechnologyPage({ page }) {
  const catIcons = [Code2, Settings, Database, Cloud];

  return (
    <div className="flex h-full w-full flex-col brochure-paper px-7 py-5 sm:px-9 sm:py-6 text-[#0D2235]">
      <PageHeader sectionLabel={page.headerSection} />

      <div className="grid grid-cols-12 gap-3 items-center">
        <div className="col-span-12 sm:col-span-9">
          <SectionEyebrow>TECHNOLOGY &amp; DELIVERY</SectionEyebrow>
          <h2 className="text-xl sm:text-2xl font-extrabold leading-tight tracking-tight text-[#0D2235]">
            {page.title}
          </h2>
          <p className="mt-1.5 font-serif-editorial text-[10px] leading-relaxed text-[#0D2235]/80">
            {page.intro}
          </p>
        </div>
        {/* Stacked isometric layers visual */}
        <div className="hidden sm:flex col-span-3 justify-end">
          <div className="relative h-16 w-20 flex flex-col items-center justify-center">
            <div className="h-5 w-14 rotate-12 -skew-x-12 rounded bg-[#0D2235] shadow-xs" />
            <div className="h-5 w-14 rotate-12 -skew-x-12 rounded bg-[#147B77] -mt-2 shadow-xs" />
            <div className="h-5 w-14 rotate-12 -skew-x-12 rounded bg-[#E5A436] -mt-2 shadow-xs" />
          </div>
        </div>
      </div>

      {/* Technologies We Have Worked With */}
      <div className="mt-4">
        <p className="text-[8.5px] font-bold tracking-[0.16em] uppercase text-[#147B77] mb-2">
          TECHNOLOGIES WE HAVE WORKED WITH
        </p>
        <div className="divide-y divide-[#0D2235]/10 border-y border-[#0D2235]/10">
          {page.categories.map((cat, idx) => {
            const Icon = catIcons[idx % catIcons.length];
            return (
              <div
                key={cat.label}
                className="flex flex-wrap items-center gap-3 py-2.5"
              >
                <div className="flex items-center gap-2.5 w-48 shrink-0">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg text-white ${
                      cat.tone === 'teal' ? 'bg-[#147B77]' : 'bg-[#0D2235]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[9.5px] font-extrabold tracking-wide text-[#0D2235]">
                    {cat.label}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#0D2235]/15 bg-white px-3 py-1 text-[9.5px] font-medium text-[#0D2235]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom 2 columns: Technical Focus & Delivery Commitment */}
      <div className="mt-4 grid grid-cols-12 gap-4 flex-1 items-stretch">
        <div className="col-span-12 sm:col-span-6 flex flex-col justify-center">
          <p className="text-[9px] font-bold tracking-[0.14em] uppercase text-[#147B77] mb-2.5">
            OUR TECHNICAL FOCUS
          </p>
          <ul className="space-y-2">
            {page.technicalFocus.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 font-serif-editorial text-[10.5px] text-[#0D2235]/85"
              >
                <span className="text-[#E5A436] font-bold">^</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 sm:col-span-6 rounded-2xl bg-[#0D2235] p-4 text-white bg-concentric-arcs flex flex-col justify-between">
          <p className="text-[8px] font-bold tracking-[0.16em] text-[#E5A436] uppercase mb-2">
            OUR DELIVERY COMMITMENT
          </p>
          <div className="space-y-2.5">
            {page.commitments.map((c) => (
              <div
                key={c.title}
                className="grid grid-cols-12 gap-2 items-baseline border-b border-white/10 pb-1.5 last:border-b-0 last:pb-0"
              >
                <span className="col-span-5 text-[10px] font-extrabold tracking-wide text-white">
                  {c.title}
                </span>
                <span className="col-span-7 text-[9px] text-white/75 leading-snug">
                  {c.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-3 font-serif-editorial text-[9.5px] text-[#0D2235]/75">
        {page.footnote}
      </p>

      <PageFooter pageNumber={page.pageNumber} />
    </div>
  );
}

export function WhyWebifyzPage({ page }) {
  const reasonIcons = [Layers, Search, PenTool, Eye, Code2, Users];

  return (
    <div className="flex h-full w-full flex-col brochure-paper px-7 py-5 sm:px-9 sm:py-6 text-[#0D2235]">
      <PageHeader sectionLabel={page.headerSection} />

      <SectionEyebrow>WHY CHOOSE WEBIFYZ?</SectionEyebrow>
      <h2 className="text-xl sm:text-2xl font-extrabold leading-tight tracking-tight text-[#0D2235]">
        {page.title}
      </h2>
      <p className="mt-1.5 font-serif-editorial text-[10px] leading-relaxed text-[#0D2235]/80">
        {page.intro}
      </p>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
        {page.reasons.map((r, idx) => {
          const Icon = reasonIcons[idx % reasonIcons.length];
          return (
            <div
              key={r.num}
              className="rounded-xl border border-[#0D2235]/10 bg-white p-3.5 flex flex-col justify-between hover:border-[#147B77]/45 transition"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`text-xl font-extrabold leading-none ${
                      r.accent === 'gold' ? 'text-[#E5A436]' : 'text-[#147B77]'
                    }`}
                  >
                    {r.num}
                  </span>
                  <Icon className="h-4 w-4 text-[#0D2235]/70" />
                </div>
                <h3 className="text-[10px] font-extrabold tracking-wide text-[#0D2235]">
                  {r.title}
                </h3>
                <p className="mt-1 font-serif-editorial text-[9.5px] leading-snug text-[#0D2235]/75">
                  {r.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom dark banner */}
      <div className="mt-4 rounded-xl bg-[#0D2235] p-4 text-white bg-concentric-arcs flex items-center gap-3.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E5A436] text-xs font-extrabold text-[#0D2235]">
          W
        </div>
        <div>
          <p className="text-[8px] font-bold tracking-[0.16em] text-[#E5A436] uppercase">
            {page.closingBanner.eyebrow}
          </p>
          <p className="mt-0.5 text-xs font-bold leading-snug text-white">
            {page.closingBanner.body}
          </p>
        </div>
      </div>

      <PageFooter pageNumber={page.pageNumber} />
    </div>
  );
}

export function FoundersPage({ page }) {
  return (
    <div className="flex h-full w-full flex-col brochure-paper px-7 py-5 sm:px-9 sm:py-6 text-[#0D2235]">
      <PageHeader sectionLabel={page.headerSection} />

      <SectionEyebrow>MEET OUR FOUNDERS</SectionEyebrow>
      <h2 className="text-xl sm:text-2xl font-extrabold leading-tight tracking-tight text-[#0D2235]">
        {page.title}
      </h2>
      <p className="mt-1 font-serif-editorial text-xs font-medium text-[#147B77]">
        {page.subtitle}
      </p>
      <p className="mt-1.5 font-serif-editorial text-[9.5px] leading-relaxed text-[#0D2235]/80">
        {page.intro}
      </p>

      {/* 4 Founder Cards */}
      <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1">
        {page.founders.map((f) => (
          <div
            key={f.name}
            className="group flex flex-col overflow-hidden rounded-xl border border-[#147B77]/30 bg-white shadow-2xs"
          >
            <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#0D2235]/5">
              <img
                src={f.photo}
                alt={f.name}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-2.5">
              <h3 className="text-[10.5px] font-extrabold leading-tight text-[#0D2235]">
                {f.name}
              </h3>
              <p className="mt-0.5 font-serif-editorial text-[9px] font-semibold text-[#147B77]">
                {f.role}
              </p>
              <p className="mt-1.5 font-serif-editorial text-[8.5px] leading-snug text-[#0D2235]/75">
                {f.bio}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* What Brings Us Together */}
      <div className="mt-3 text-center">
        <p className="text-[8.5px] font-bold tracking-[0.16em] uppercase text-[#147B77] mb-2">
          WHAT BRINGS US TOGETHER
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {page.sharedValues.map((val) => (
            <span
              key={val}
              className="rounded-full border border-[#0D2235]/30 bg-white px-3 py-1 text-[8.5px] font-semibold text-[#0D2235]"
            >
              {val}
            </span>
          ))}
        </div>
      </div>

      {/* Our Promise */}
      <div className="mt-3 rounded-lg bg-[#147B77] px-4 py-3 text-white">
        <p className="text-[8px] font-bold tracking-[0.16em] text-[#E5A436] uppercase">
          {page.promise.eyebrow}
        </p>
        <p className="mt-1 font-serif-editorial text-[10px] leading-snug text-white/95">
          {page.promise.body}
        </p>
      </div>

      <PageFooter pageNumber={page.pageNumber} />
    </div>
  );
}

export function ContactBackCoverPage({ page, onOpenPdfMode }) {
  const [copiedField, setCopiedField] = useState(null);

  const copyValue = (key, value) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1600);
  };

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F5F2EB] text-[#0D2235]">
      {/* Top-right decorative teal angled corner */}
      <div className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rotate-45 bg-[#0B423D]" />
      <div className="pointer-events-none absolute right-14 top-0 h-44 w-7 rotate-45 bg-[#147B77]/80" />

      {/* Right-side angled building image */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-[68%] w-[52%] [clip-path:polygon(72%_0,100%_0,100%_100%,0_100%)] overflow-hidden">
        <img
          src={page.buildingImage}
          alt="Modern corporate architecture"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Bottom-left deep teal corner with W watermark */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-52 w-[82%] bg-[#0B423D] [clip-path:polygon(0_16%,100%_100%,0_100%)]">
        <div className="absolute bottom-4 left-6 text-[84px] font-black leading-none text-white/10 select-none">
          W
        </div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 px-7 pt-8 sm:px-9 sm:pt-10">
        <div className="flex items-center gap-3">
          <img
            src={BROCHURE_META.logoMark}
            alt="Webifyz mark"
            className="h-7 w-auto object-contain"
          />
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#147B77]">
            {BROCHURE_META.companyName}
          </span>
        </div>

        <h2 className="mt-7 font-serif-editorial text-3xl sm:text-4xl font-bold text-[#0D2235]">
          Partner With <span className="text-[#147B77]">Us</span>
        </h2>

        <p className="mt-2 max-w-xs font-serif-editorial text-xs sm:text-[13px] leading-relaxed text-[#0D2235]/80">
          {page.subtitle}
        </p>

        <div className="mt-4 h-[2px] w-14 bg-[#E5A436]" />

        {/* Contact list + QR/Quick card */}
        <div className="mt-6 grid grid-cols-12 gap-4 items-center max-w-md">
          <div className="col-span-12 sm:col-span-8 space-y-3">
            <a
              href={`tel:${BROCHURE_META.contact.phone.replace(/\s+/g, '')}`}
              className="group flex items-center gap-3 hover:translate-x-0.5 transition"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#147B77] text-white">
                <Phone className="h-4 w-4" />
              </span>
              <span className="font-serif-editorial text-xs sm:text-[13px] font-bold text-[#0D2235] group-hover:text-[#147B77]">
                {BROCHURE_META.contact.phone}
              </span>
            </a>

            <div className="flex items-center gap-3">
              <a
                href={`mailto:${BROCHURE_META.contact.email}`}
                className="group flex items-center gap-3 hover:translate-x-0.5 transition"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#147B77] text-white">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="font-serif-editorial text-xs sm:text-[13px] font-bold text-[#0D2235] group-hover:text-[#147B77]">
                  {BROCHURE_META.contact.email}
                </span>
              </a>
              <button
                type="button"
                onClick={() => copyValue('email', BROCHURE_META.contact.email)}
                className="no-print rounded p-1 text-[#0D2235]/50 hover:bg-white hover:text-[#147B77] cursor-pointer"
                title="Copy email"
              >
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-[#147B77]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <a
              href={BROCHURE_META.contact.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 hover:translate-x-0.5 transition"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#147B77] text-white">
                <Globe className="h-4 w-4" />
              </span>
              <span className="font-serif-editorial text-xs sm:text-[13px] font-bold text-[#0D2235] group-hover:text-[#147B77]">
                {BROCHURE_META.contact.website}
              </span>
            </a>

            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#147B77] text-white">
                <MapPin className="h-4 w-4" />
              </span>
              <span className="font-serif-editorial text-xs sm:text-[13px] font-bold text-[#0D2235] leading-snug">
                {BROCHURE_META.contact.location}
              </span>
            </div>
          </div>

          {/* Scan to contact card */}
          <div className="col-span-12 sm:col-span-4 flex flex-col items-center sm:border-l sm:border-[#147B77]/35 sm:pl-4">
            <a
              href={`mailto:${BROCHURE_META.contact.email}?subject=Inquiry%20via%20Webifyz%20Brochure`}
              className="flex h-20 w-20 flex-col items-center justify-center rounded-xl bg-white p-2 shadow-sm border border-[#0D2235]/10 hover:border-[#147B77] transition"
              title="Email Webifyz directly"
            >
              <img
                src={BROCHURE_META.logoMark}
                alt="Webifyz Contact"
                className="h-8 w-auto object-contain mb-1"
              />
              <span className="text-[7px] font-bold uppercase tracking-wider text-[#147B77]">
                Get in Touch
              </span>
            </a>
            <p className="mt-2 text-center text-[10px] font-bold text-[#0D2235] leading-tight">
              Scan to
              <span className="block">contact us!</span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom quick PDF switch pill (non-printing) */}
      <div className="relative z-10 px-7 pb-5 sm:px-9 flex justify-end no-print">
        <button
          type="button"
          onClick={onOpenPdfMode}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[10px] font-bold text-[#0D2235] shadow-md hover:bg-[#E5A436] transition cursor-pointer"
        >
          View Original PDF <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
