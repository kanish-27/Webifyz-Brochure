import React, { useState } from 'react';
import {
  BarChart3,
  Briefcase,
  Check,
  Cloud,
  Code2,
  Eye,
  Flag,
  FileCode2,
  GraduationCap,
  Headphones,
  Layers,
  Lightbulb,
  PenTool,
  Search,
  Settings,
  ShieldCheck,
  TrendingUp,
  Upload,
  User,
  UtensilsCrossed,
  Workflow,
  Wrench,
} from 'lucide-react';
import { BROCHURE_META } from '../data/brochureData';
import {
  EnterpriseHubDiagram,
  HospitalityKotMockup,
  PageFooter,
  PageHeader,
  PendingApprovalsMockup,
  SectionEyebrow,
} from './BrochureShared';

export function CoverPage({ page, onNavigatePage }) {
  const pillarIcons = [FileCode2, Cloud, Layers, Headphones];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F5F2EB] text-[#0D2235]">
      {/* Top branding + headline area */}
      <div className="relative z-10 px-7 pt-6 sm:px-9 sm:pt-8">
        <div className="flex items-center justify-between gap-4">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#147B77]">
            {BROCHURE_META.companyName}
          </span>
          <div className="flex-1 h-px bg-[#E5A436]/75 mx-3" />
          <img
            src={BROCHURE_META.logoMark}
            alt="Webifyz mark"
            className="h-8 w-auto object-contain"
          />
        </div>

        <div className="mt-6">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-extrabold tracking-[0.14em] text-[#0D2235]">
              {BROCHURE_META.companyName}
            </span>
            <span className="h-px w-24 bg-[#E5A436]/75" />
          </div>

          <h1 className="mt-2.5 text-[28px] sm:text-[34px] font-extrabold leading-[1.12] tracking-tight text-[#0D2235]">
            BUILDING DIGITAL SOLUTIONS
            <span className="block text-[#147B77]">FOR MODERN BUSINESSES</span>
          </h1>

          <p className="mt-2 font-serif-editorial text-[11px] tracking-[0.18em] text-[#0D2235]/80">
            {page.subTag}
          </p>

          <p className="mt-3 max-w-lg font-serif-editorial text-xs sm:text-[13px] leading-relaxed text-[#0D2235]/85">
            {page.intro}
          </p>
        </div>
      </div>

      {/* Diagonal photo collage + deep teal base */}
      <div className="relative mt-auto flex flex-col">
        {/* Subtle gold accent blocks behind strips */}
        <div className="pointer-events-none absolute -left-4 top-6 h-24 w-20 -skew-x-[18deg] bg-[#F3DFB1]" />
        <div className="pointer-events-none absolute right-2 top-8 h-16 w-20 -skew-x-[18deg] bg-[#F3DFB1]" />

        {/* 4 angled strips */}
        <div className="relative z-10 grid grid-cols-4 gap-2 px-4 sm:px-6 pt-4 -mb-6">
          {page.heroStrips.map((strip, idx) => (
            <div
              key={strip.src}
              className={`overflow-hidden border-2 border-[#F5F2EB] shadow-md -skew-x-[14deg] bg-[#0D2235] transition-transform duration-300 hover:-translate-y-1 ${
                idx === 0
                  ? 'h-36 sm:h-44 mt-8'
                  : idx === 1
                    ? 'h-40 sm:h-48 mt-4'
                    : idx === 2
                      ? 'h-44 sm:h-52 mt-0'
                      : 'h-36 sm:h-44 mt-6'
              }`}
            >
              <img
                src={strip.src}
                alt={strip.alt}
                className="h-full w-full object-cover skew-x-[14deg] scale-125"
              />
            </div>
          ))}
        </div>

        {/* Bottom deep forest-teal band with 4 clickable pillars */}
        <div className="relative z-20 bg-[#0B423D] pt-8 pb-5 px-5 sm:px-7 text-white [clip-path:polygon(0_14%,100%_0,100%_100%,0_100%)]">
          <div className="grid grid-cols-4 divide-x divide-white/25 pt-2">
            {page.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => onNavigatePage?.(pillar.targetPage)}
                  className="group flex flex-col items-center justify-center px-1.5 py-2 text-center transition hover:bg-white/5 rounded-md cursor-pointer"
                  title={`Jump to page ${pillar.targetPage + 1}`}
                >
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-white/90 group-hover:text-[#E5A436] transition" />
                  <span className="mt-1.5 text-[9px] sm:text-[10px] font-medium leading-tight text-white/90">
                    {pillar.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AboutPage({ page }) {
  const [activeFocus, setActiveFocus] = useState(null);
  const focusIcons = {
    code: Code2,
    graduation: GraduationCap,
    utensils: UtensilsCrossed,
    briefcase: Briefcase,
    workflow: Workflow,
    cloud: Cloud,
    settings: Settings,
  };

  return (
    <div className="flex h-full w-full flex-col brochure-paper px-7 py-5 sm:px-9 sm:py-6 text-[#0D2235]">
      <PageHeader sectionLabel={page.headerSection} />

      <SectionEyebrow>ABOUT WEBIFYZ</SectionEyebrow>
      <h2 className="text-xl sm:text-2xl font-extrabold leading-tight tracking-tight text-[#0D2235] max-w-md">
        {page.title}
      </h2>

      {/* Middle 2-column section */}
      <div className="mt-3.5 grid grid-cols-12 gap-4 items-stretch">
        <div className="col-span-12 sm:col-span-7 space-y-2.5 font-serif-editorial text-[10.5px] leading-relaxed text-[#0D2235]/85">
          {page.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Right dark navy Why We Build card */}
        <div className="col-span-12 sm:col-span-5 flex flex-col justify-between rounded-xl bg-[#0D2235] p-4 text-white bg-concentric-arcs">
          <div>
            <p className="text-[8px] font-bold tracking-[0.18em] text-[#E5A436] uppercase">
              {page.whyWeBuild.eyebrow}
            </p>
            <h3 className="mt-2 text-sm sm:text-[15px] font-extrabold leading-snug text-white">
              {page.whyWeBuild.headline}
            </h3>
            <p className="mt-2.5 text-[10px] leading-relaxed text-white/75">
              {page.whyWeBuild.body}
            </p>
          </div>
          <div className="mt-4 flex h-6 w-6 items-center justify-center rounded-md bg-[#E5A436] text-[10px] font-extrabold text-[#0D2235]">
            W
          </div>
        </div>
      </div>

      {/* Our Core Focus */}
      <div className="mt-4">
        <p className="text-[8.5px] font-bold tracking-[0.18em] uppercase text-[#147B77] border-b border-[#0D2235]/10 pb-1.5 mb-2.5">
          OUR CORE FOCUS
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
          {page.coreFocus.map((item) => {
            const Icon = focusIcons[item.icon] || Code2;
            const isSelected = activeFocus === item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setActiveFocus(isSelected ? null : item.num)}
                className={`flex items-center gap-2 rounded-lg px-2 py-1 text-left transition cursor-pointer ${
                  isSelected ? 'bg-[#DFECE9]' : 'hover:bg-white/70'
                }`}
              >
                <span className="text-sm font-extrabold text-[#E5A436] w-5 shrink-0">
                  {item.num}
                </span>
                <Icon className="h-3.5 w-3.5 text-[#147B77] shrink-0" />
                <span className="font-serif-editorial text-[11px] font-semibold text-[#0D2235]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom mint quote banner */}
      <div className="mt-4 rounded-xl bg-[#DFECE9] px-5 py-3">
        <p className="font-serif-editorial text-xs sm:text-[13px] font-bold text-[#0D2235] leading-snug">
          {page.quoteBanner}
        </p>
      </div>

      <PageFooter pageNumber={page.pageNumber} />
    </div>
  );
}

export function VisionMissionPage({ page }) {
  const valueIcons = {
    lightbulb: Lightbulb,
    shield: ShieldCheck,
    user: User,
    eye: Eye,
    trending: TrendingUp,
    flag: Flag,
  };

  return (
    <div className="flex h-full w-full flex-col brochure-paper px-7 py-5 sm:px-9 sm:py-6 text-[#0D2235]">
      <PageHeader sectionLabel={page.headerSection} />

      <SectionEyebrow>VISION, MISSION &amp; VALUES</SectionEyebrow>
      <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D2235]">
        {page.title}
      </h2>

      {/* Vision Banner */}
      <div className="mt-3 rounded-xl bg-[#0D2235] p-4 text-white bg-concentric-arcs grid grid-cols-12 gap-3 items-center">
        <div className="col-span-12 sm:col-span-4 flex flex-col items-center sm:items-start border-b sm:border-b-0 sm:border-r border-white/15 pb-2 sm:pb-0 sm:pr-3">
          <Eye className="h-5 w-5 text-[#E5A436] mb-1" />
          <span className="text-sm font-extrabold tracking-wide">
            {page.vision.label}
          </span>
        </div>
        <div className="col-span-12 sm:col-span-8">
          <p className="text-[11px] font-semibold leading-snug text-white">
            {page.vision.lead}
          </p>
          <p className="mt-1.5 text-[9.5px] leading-relaxed text-white/70">
            {page.vision.sub}
          </p>
        </div>
      </div>

      {/* Mission Banner */}
      <div className="mt-3 rounded-xl bg-[#147B77] p-4 text-white bg-concentric-arcs grid grid-cols-12 gap-3 items-center">
        <div className="col-span-12 sm:col-span-4 flex flex-col items-center sm:items-start border-b sm:border-b-0 sm:border-r border-white/20 pb-2 sm:pb-0 sm:pr-3">
          <Flag className="h-5 w-5 text-[#E5A436] mb-1" />
          <span className="text-sm font-extrabold tracking-wide">
            {page.mission.label}
          </span>
        </div>
        <div className="col-span-12 sm:col-span-8">
          <p className="text-[11px] font-semibold leading-snug text-white">
            {page.mission.lead}
          </p>
          <p className="mt-1.5 text-[9.5px] leading-relaxed text-white/80">
            {page.mission.sub}
          </p>
        </div>
      </div>

      {/* Core Values 3x2 grid */}
      <div className="mt-4 flex-1 flex flex-col">
        <p className="text-[8.5px] font-bold tracking-[0.18em] uppercase text-[#147B77] mb-2">
          OUR CORE VALUES
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 flex-1">
          {page.coreValues.map((val) => {
            const Icon = valueIcons[val.icon] || Lightbulb;
            return (
              <div
                key={val.num}
                className="flex flex-col rounded-xl border border-[#0D2235]/10 bg-white/85 p-3 hover:border-[#147B77]/45 transition"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#DFECE9] text-[#147B77]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-extrabold text-[#E5A436]">
                    {val.num}
                  </span>
                </div>
                <h3 className="font-serif-editorial text-xs font-bold text-[#0D2235]">
                  {val.title}
                </h3>
                <p className="mt-1 font-serif-editorial text-[9.5px] leading-snug text-[#0D2235]/75">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <PageFooter pageNumber={page.pageNumber} />
    </div>
  );
}

export function ApproachPage({ page }) {
  const [selectedStep, setSelectedStep] = useState(null);
  const stepIcons = [Search, BarChart3, PenTool, Code2, Check, Upload, Wrench];

  return (
    <div className="flex h-full w-full flex-col brochure-paper px-7 py-5 sm:px-9 sm:py-6 text-[#0D2235]">
      <PageHeader sectionLabel={page.headerSection} />

      <SectionEyebrow>OUR APPROACH</SectionEyebrow>
      <h2 className="text-xl sm:text-2xl font-extrabold leading-tight tracking-tight text-[#0D2235]">
        {page.title}
      </h2>
      <p className="mt-1.5 font-serif-editorial text-[10.5px] leading-relaxed text-[#0D2235]/80">
        {page.intro}
      </p>

      <div className="mt-4 grid grid-cols-12 gap-4 flex-1 items-start">
        {/* Left 7-step timeline */}
        <div className="col-span-12 sm:col-span-7 relative space-y-2.5">
          <div className="pointer-events-none absolute left-[13px] top-3 bottom-3 w-px bg-[#0D2235]/15" />
          {page.steps.map((step, idx) => {
            const Icon = stepIcons[idx % stepIcons.length];
            const isSelected = selectedStep === step.num;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setSelectedStep(isSelected ? null : step.num)}
                className={`relative flex w-full items-start gap-3 rounded-lg p-1 text-left transition cursor-pointer ${
                  isSelected ? 'bg-white shadow-2xs ring-1 ring-[#147B77]/30' : 'hover:bg-white/60'
                }`}
              >
                <span
                  className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold text-white ${
                    step.tone === 'teal' ? 'bg-[#147B77]' : 'bg-[#0D2235]'
                  }`}
                >
                  {step.num}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-extrabold tracking-wide text-[#0D2235]">
                      {step.title}
                    </span>
                    <Icon className="h-3 w-3 text-[#E5A436]" />
                  </div>
                  <p className="mt-0.5 font-serif-editorial text-[9.5px] leading-snug text-[#0D2235]/75">
                    {step.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right dark philosophy card */}
        <div className="col-span-12 sm:col-span-5 rounded-xl bg-[#0D2235] p-4 text-white bg-concentric-arcs h-full flex flex-col justify-center">
          <p className="text-[8.5px] font-bold tracking-[0.16em] text-[#E5A436] uppercase mb-3">
            {page.philosophy.eyebrow}
          </p>
          <ol className="space-y-3">
            {page.philosophy.points.map((pt, idx) => (
              <li key={pt} className="flex items-start gap-2.5">
                <span className="text-[10px] font-bold text-white/50 mt-0.5 w-3 shrink-0">
                  {idx + 1}
                </span>
                <span className="text-xs font-bold leading-snug text-white">
                  {pt}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <PageFooter pageNumber={page.pageNumber} />
    </div>
  );
}

export function SolutionsIndustriesPage({ page }) {
  return (
    <div className="flex h-full w-full flex-col brochure-paper px-7 py-5 sm:px-9 sm:py-6 text-[#0D2235]">
      <PageHeader sectionLabel={page.headerSection} />

      <SectionEyebrow>SOLUTIONS &amp; SERVICES</SectionEyebrow>
      <h2 className="text-xl sm:text-2xl font-extrabold leading-tight tracking-tight text-[#0D2235]">
        {page.title}
      </h2>
      <p className="mt-1 font-serif-editorial text-[10.5px] leading-relaxed text-[#0D2235]/80">
        {page.intro}
      </p>

      {/* Section A: Education */}
      <div className="mt-3.5 grid grid-cols-12 gap-4 items-center border-b border-[#0D2235]/10 pb-3.5">
        <div className="col-span-12 sm:col-span-7">
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-[#0D2235] text-[10px] font-bold text-white">
              {page.education.code}
            </span>
            <span className="text-[9px] font-bold tracking-[0.14em] text-[#147B77] uppercase">
              {page.education.category}
            </span>
          </div>
          <h3 className="text-sm font-extrabold text-[#0D2235]">
            {page.education.heading}
          </h3>
          <p className="mt-1 font-serif-editorial text-[9.5px] text-[#0D2235]/75 leading-snug">
            {page.education.description}
          </p>
          <ul className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1">
            {page.education.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-1 text-[8.5px] leading-tight text-[#0D2235]/85"
              >
                <span className="text-[#E5A436] font-bold">^</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 font-serif-editorial text-[9.5px] font-bold text-[#0D2235]">
            {page.education.objective}
          </p>
        </div>

        <div className="col-span-12 sm:col-span-5">
          <PendingApprovalsMockup />
        </div>
      </div>

      {/* Section B: Hospitality */}
      <div className="mt-3.5 grid grid-cols-12 gap-4 items-center flex-1">
        <div className="col-span-12 sm:col-span-7">
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-[#147B77] text-[10px] font-bold text-white">
              {page.hospitality.code}
            </span>
            <span className="text-[9px] font-bold tracking-[0.14em] text-[#147B77] uppercase">
              {page.hospitality.category}
            </span>
          </div>
          <h3 className="text-sm font-extrabold text-[#0D2235]">
            {page.hospitality.heading}
          </h3>
          <p className="mt-1 font-serif-editorial text-[9.5px] text-[#0D2235]/75 leading-snug">
            {page.hospitality.description}
          </p>
          <ul className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1">
            {page.hospitality.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-1 text-[8.5px] leading-tight text-[#0D2235]/85"
              >
                <span className="text-[#E5A436] font-bold">^</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 sm:col-span-5">
          <HospitalityKotMockup />
        </div>
      </div>

      <PageFooter pageNumber={page.pageNumber} />
    </div>
  );
}

export function BusinessServicesPage({ page }) {
  return (
    <div className="flex h-full w-full flex-col brochure-paper px-7 py-5 sm:px-9 sm:py-6 text-[#0D2235]">
      <PageHeader sectionLabel={page.headerSection} />

      <SectionEyebrow>SOLUTIONS &amp; SERVICES</SectionEyebrow>
      <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D2235]">
        {page.title}
      </h2>

      {/* Section C card */}
      <div className="mt-3 rounded-2xl border border-[#0D2235]/10 bg-white p-4 grid grid-cols-12 gap-4 items-center">
        <div className="col-span-12 sm:col-span-7">
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-[#0D2235] text-[10px] font-bold text-white">
              {page.enterprise.code}
            </span>
            <span className="text-[9px] font-bold tracking-[0.14em] text-[#147B77] uppercase">
              {page.enterprise.category}
            </span>
          </div>
          <h3 className="font-serif-editorial text-base font-bold text-[#0D2235]">
            {page.enterprise.heading}
          </h3>
          <p className="mt-1 font-serif-editorial text-[9.5px] text-[#0D2235]/75">
            {page.enterprise.description}
          </p>
          <ul className="mt-2.5 grid grid-cols-2 gap-x-2 gap-y-1">
            {page.enterprise.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-1 text-[8.5px] text-[#0D2235]/85"
              >
                <span className="text-[#147B77] font-bold">^</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-12 sm:col-span-5">
          <EnterpriseHubDiagram />
        </div>
      </div>

      {/* Bottom 2 columns: D (Navy) & E (Teal) */}
      <div className="mt-3.5 grid grid-cols-12 gap-3.5 flex-1">
        {/* Card D */}
        <div className="col-span-12 sm:col-span-6 flex flex-col justify-between rounded-2xl bg-[#0D2235] p-4 text-white bg-concentric-arcs">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-[#E5A436] text-[10px] font-bold text-[#0D2235]">
                {page.customSoftware.code}
              </span>
              <span className="text-[9px] font-bold tracking-[0.14em] text-[#E5A436] uppercase">
                {page.customSoftware.category}
              </span>
            </div>
            <h3 className="text-sm font-extrabold leading-snug">
              {page.customSoftware.heading}
            </h3>
            <p className="mt-2 font-serif-editorial text-[10px] leading-relaxed text-white/80">
              {page.customSoftware.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {page.customSoftware.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/25 bg-white/5 px-2.5 py-0.5 text-[8.5px] font-medium text-white"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Code lines illustration */}
          <div className="mt-3 rounded-xl bg-[#081624] p-3 border border-white/10">
            <div className="flex gap-1 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1 w-16 rounded bg-[#147B77]" />
              <div className="h-1 w-24 rounded bg-[#E5A436]" />
              <div className="h-1 w-28 rounded bg-white/30" />
              <div className="h-1 w-20 rounded bg-[#147B77]" />
            </div>
          </div>
        </div>

        {/* Card E */}
        <div className="col-span-12 sm:col-span-6 flex flex-col justify-between rounded-2xl bg-[#147B77] p-4 text-white bg-concentric-arcs">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-[#E5A436] text-[10px] font-bold text-[#0D2235]">
                {page.cloudServices.code}
              </span>
              <span className="text-[9px] font-bold tracking-[0.14em] text-[#E5A436] uppercase">
                {page.cloudServices.category}
              </span>
            </div>
            <h3 className="text-sm font-extrabold leading-snug">
              {page.cloudServices.heading}
            </h3>
            <p className="mt-2 font-serif-editorial text-[10px] leading-relaxed text-white/85">
              {page.cloudServices.description}
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {page.cloudServices.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-1.5 text-[9.5px] text-white/95"
                >
                  <span className="text-[#E5A436] font-bold">^</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15">
              <Cloud className="h-7 w-7 text-white" />
            </div>
          </div>
        </div>
      </div>

      <PageFooter pageNumber={page.pageNumber} />
    </div>
  );
}
