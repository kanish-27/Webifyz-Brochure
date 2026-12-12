import React from 'react';
import {
  BarChart3,
  Briefcase,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Layers,
  Users,
} from 'lucide-react';
import { BROCHURE_META } from '../data/brochureData';

export function PageHeader({ sectionLabel }) {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src={BROCHURE_META.logoMark}
            alt="Webifyz logo"
            className="h-4 w-auto object-contain"
          />
          <span className="text-xs font-extrabold tracking-[0.12em] text-[#0D2235]">
            {BROCHURE_META.companyName}
          </span>
        </div>
        <span className="text-[9px] font-semibold tracking-[0.18em] text-[#0D2235]/65 uppercase">
          {sectionLabel}
        </span>
      </div>
      <div className="mt-2.5 h-px w-full bg-[#0D2235]/12" />
    </div>
  );
}

export function PageFooter({ pageNumber }) {
  return (
    <div className="mt-auto pt-3">
      <div className="h-px w-full bg-[#0D2235]/12 mb-2.5" />
      <div className="flex items-center justify-between text-[9px] text-[#0D2235]/55">
        <span>{BROCHURE_META.footerTagline}</span>
        <span className="font-bold text-[#0D2235] text-[10px]">
          {String(pageNumber).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}

export function SectionEyebrow({ children }) {
  return (
    <div className="flex items-center gap-2 mb-1.5">
      <span className="inline-block h-[2px] w-5 bg-[#E5A436]" />
      <span className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#147B77]">
        {children}
      </span>
    </div>
  );
}

export function PendingApprovalsMockup() {
  const rows = [
    { status: 'Pending', tone: 'bg-[#E5A436] text-white' },
    { status: 'Approved', tone: 'bg-[#147B77] text-white' },
    { status: 'Pending', tone: 'bg-[#E5A436] text-white' },
    { status: 'Approved', tone: 'bg-[#147B77] text-white' },
    { status: 'Rejected', tone: 'bg-[#E16B5A] text-white' },
  ];

  return (
    <div className="relative rounded-2xl bg-[#DFECE9] p-4 pt-6 border border-[#147B77]/15">
      {/* Top floating badge */}
      <div className="absolute -top-2.5 right-4 flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 shadow-sm border border-[#0D2235]/8">
        <GraduationCap className="h-3.5 w-3.5 text-[#0D2235]" />
        <div className="leading-none">
          <p className="text-[8px] font-bold text-[#0D2235]">Institutions</p>
          <p className="text-[7px] text-[#0D2235]/55">Less paperwork</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow-sm border border-[#0D2235]/10">
        {/* Window dots */}
        <div className="flex items-center gap-1 bg-[#EBF1EF] px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>
        <div className="flex">
          {/* Mini dark sidebar */}
          <div className="w-8 bg-[#0D2235] p-1.5 flex flex-col items-center gap-2">
            <span className="flex h-4 w-4 items-center justify-center rounded bg-white text-[7px] font-bold text-[#0D2235]">
              W
            </span>
            <span className="h-1 w-4 rounded bg-[#E5A436]" />
            <span className="h-1 w-4 rounded bg-white/25" />
            <span className="h-1 w-4 rounded bg-white/25" />
            <span className="h-1 w-4 rounded bg-white/25" />
          </div>
          {/* Body */}
          <div className="flex-1 p-2.5">
            <p className="text-[9px] font-bold text-[#0D2235] mb-2">
              Pending Approvals
            </p>
            <div className="grid grid-cols-3 gap-1.5 mb-2.5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded border border-[#0D2235]/10 bg-[#F8FAF9] p-1.5"
                >
                  <div className="h-1 w-4 rounded bg-[#0D2235]/40 mb-1" />
                  <div className="h-1.5 w-2 rounded bg-[#147B77]" />
                </div>
              ))}
            </div>
            <div className="space-y-1.5">
              {rows.map((r, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 rounded bg-[#F8FAF9] px-2 py-1"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#147B77]/60" />
                    <span className="h-1 w-12 rounded bg-[#0D2235]/20" />
                  </div>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[6px] font-semibold ${r.tone}`}
                  >
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HospitalityKotMockup() {
  return (
    <div className="relative rounded-2xl bg-[#0D2235] p-4 text-white bg-concentric-arcs overflow-hidden">
      <p className="text-[8px] font-medium text-white/60 text-center mb-2.5">
        KOT | Billing | Payroll
      </p>
      <div className="flex items-center justify-center gap-3">
        {/* Phone KOT frame */}
        <div className="w-28 rounded-xl border-2 border-[#147B77] bg-white p-2 text-[#0D2235] shadow-md">
          <p className="text-[6px] font-bold uppercase tracking-wider text-[#147B77]">
            KITCHEN ORDER
          </p>
          <p className="text-[9px] font-extrabold text-[#0D2235] mb-1.5">KOT</p>
          <div className="space-y-1.5 mb-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between gap-1">
                <span className="h-1 w-12 rounded bg-[#0D2235]/70" />
                <span className="h-2.5 w-2.5 rounded border border-[#0D2235]/20" />
              </div>
            ))}
          </div>
          <div className="rounded-md bg-[#E5A436] py-1 text-center text-[7px] font-bold text-[#0D2235]">
            Print KOT
          </div>
        </div>

        {/* Receipt card */}
        <div className="w-24 -rotate-3 rounded-lg bg-white p-2.5 text-[#0D2235] shadow-md">
          <p className="text-center text-[7px] font-bold tracking-[0.2em] border-b border-dashed border-[#0D2235]/20 pb-1 mb-1.5">
            RECEIPT
          </p>
          <div className="space-y-1.5 mb-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex justify-between gap-1">
                <span className="h-1 w-10 rounded bg-[#0D2235]/45" />
                <span className="h-1 w-3 rounded bg-[#0D2235]/20" />
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center border-t border-[#0D2235]/15 pt-1">
            <span className="h-1.5 w-6 rounded bg-[#0D2235]" />
            <span className="h-1.5 w-5 rounded bg-[#E5A436]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function EnterpriseHubDiagram() {
  return (
    <div className="relative flex h-full min-h-[160px] items-center justify-center rounded-xl bg-[#EFECE3] p-4">
      <div className="relative grid grid-cols-2 gap-x-10 gap-y-8 items-center justify-items-center">
        {/* Diagonal connector lines behind nodes */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[1px] w-32 rotate-45 bg-[#0D2235]/20" />
          <div className="h-[1px] w-32 -rotate-45 bg-[#0D2235]/20 absolute" />
        </div>

        <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#147B77] text-white shadow-xs">
          <BarChart3 className="h-4 w-4" />
        </div>
        <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#147B77] text-white shadow-xs">
          <Users className="h-4 w-4" />
        </div>
        <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#E5A436] text-[#0D2235] shadow-xs">
          <Database className="h-4 w-4" />
        </div>
        <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#0D2235] text-white shadow-xs">
          <Layers className="h-4 w-4" />
        </div>

        {/* Center hub */}
        <div className="absolute left-1/2 top-1/2 z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#0D2235] text-white ring-4 ring-[#EFECE3] shadow-sm">
          <Briefcase className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}

export function MsAcademyMockup() {
  return (
    <div className="relative rounded-2xl bg-[#DCE8E4] p-4 pt-5 border border-[#147B77]/15 overflow-hidden">
      <p className="absolute left-3 top-2 text-[8px] italic text-[#0D2235]/55">
        Illustrative interface
      </p>

      {/* Top right Firestore badge */}
      <div className="absolute right-3 top-4 z-20 flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 shadow-sm border border-[#0D2235]/10">
        <Database className="h-3.5 w-3.5 text-[#147B77]" />
        <div className="leading-none">
          <p className="text-[8px] font-bold text-[#0D2235]">Cloud Firestore</p>
          <p className="text-[7px] text-[#0D2235]/55">Data layer</p>
        </div>
      </div>

      {/* Browser window */}
      <div className="mx-auto mt-2 max-w-[88%] rounded-xl bg-white shadow-md border border-[#0D2235]/10 overflow-hidden">
        <div className="flex items-center gap-1 bg-[#EBF1EF] px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>
        <div className="p-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0D2235] text-[7px] font-bold text-white">
                W
              </span>
              <span className="text-[8px] font-bold text-[#0D2235]">MS Academy</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1 w-4 rounded bg-[#0D2235]/15" />
              <span className="h-1 w-4 rounded bg-[#0D2235]/15" />
              <span className="h-2.5 w-5 rounded bg-[#E5A436]" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 items-center mb-3">
            <div className="col-span-2 space-y-1.5">
              <div className="h-2 w-24 rounded bg-[#0D2235]" />
              <div className="h-1.5 w-32 rounded bg-[#0D2235]/20" />
              <div className="h-2.5 w-14 rounded-full bg-[#147B77]/30 overflow-hidden">
                <div className="h-full w-8 rounded-full bg-[#147B77]" />
              </div>
            </div>
            <div className="flex justify-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0D2235] text-white">
                <GraduationCap className="h-4 w-4" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { bg: 'bg-[#0D2235]', icon: BarChart3 },
              { bg: 'bg-[#147B77]', icon: Code2 },
              { bg: 'bg-[#E5A436]', icon: GraduationCap },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={i}
                  className="rounded-lg border border-[#0D2235]/10 bg-[#FAF9F6] p-1.5"
                >
                  <div
                    className={`flex h-7 items-center justify-center rounded ${card.bg} text-white mb-1.5`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="h-1 w-10 rounded bg-[#0D2235]/70 mb-1" />
                  <div className="h-1 w-8 rounded bg-[#0D2235]/20" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom right Firebase Hosting badge */}
      <div className="absolute right-3 bottom-3 z-20 flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 shadow-sm border border-[#0D2235]/10">
        <Cloud className="h-3.5 w-3.5 text-[#0D2235]" />
        <div className="leading-none">
          <p className="text-[8px] font-bold text-[#0D2235]">Firebase Hosting</p>
          <p className="text-[7px] text-[#0D2235]/55">Deployment</p>
        </div>
      </div>
    </div>
  );
}

export function CosmoClubSalesMockup() {
  const bars = [26, 34, 42, 46, 54, 62, 72];
  return (
    <div className="relative rounded-2xl bg-[#0D2235] p-4 text-white bg-concentric-arcs overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-[8px] font-bold tracking-[0.15em] text-[#E5A436]">
            SALES OVERVIEW
          </p>
          <p className="text-[7px] italic text-white/55">Illustrative interface</p>
        </div>
      </div>

      <div className="flex items-stretch gap-3">
        {/* Desktop dashboard mockup */}
        <div className="flex-1 rounded-xl bg-white text-[#0D2235] overflow-hidden shadow-md">
          <div className="flex items-center gap-1 bg-[#EBF1EF] px-2.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="flex">
            <div className="w-8 bg-[#0D2235] p-1.5 flex flex-col items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[7px] font-bold text-[#0D2235]">
                W
              </span>
              <span className="h-1 w-4 rounded bg-[#147B77]" />
              <span className="h-1 w-4 rounded bg-white/25" />
              <span className="h-1 w-4 rounded bg-white/25" />
            </div>
            <div className="flex-1 p-2.5">
              <p className="text-[9px] font-bold text-[#0D2235] mb-2">
                Sales Overview
              </p>
              <div className="grid grid-cols-3 gap-1.5 mb-2.5">
                {['MTD SALES', 'AVG BILL VALUE', 'OPEN KOTS'].map((k, idx) => (
                  <div
                    key={k}
                    className="rounded border border-[#0D2235]/10 bg-[#FAF9F6] p-1.5"
                  >
                    <p className="text-[5.5px] text-[#0D2235]/55 font-semibold">
                      {k}
                    </p>
                    <div
                      className={`mt-1 h-1.5 w-6 rounded ${
                        idx === 2 ? 'bg-[#E5A436]' : 'bg-[#147B77]'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="rounded border border-[#0D2235]/10 bg-[#FAF9F6] p-2">
                <p className="text-[6.5px] font-semibold text-[#0D2235]/70 mb-1.5">
                  Weekly sales
                </p>
                <div className="flex items-end gap-1.5 h-10">
                  {bars.map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`flex-1 rounded-t ${
                        i === bars.length - 1 ? 'bg-[#E5A436]' : 'bg-[#147B77]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile KOT card */}
        <div className="w-24 rounded-xl border-2 border-[#147B77] bg-white p-2 text-[#0D2235] flex flex-col justify-between shadow-md">
          <div>
            <p className="text-[6px] font-bold text-[#147B77] uppercase">
              KITCHEN ORDER
            </p>
            <p className="text-[9px] font-extrabold text-[#0D2235] mb-1.5">
              KOT
            </p>
            <div className="space-y-1.5">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between gap-1">
                  <span className="h-1 w-10 rounded bg-[#0D2235]/70" />
                  <span className="h-2.5 w-2.5 rounded border border-[#0D2235]/20" />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 rounded bg-[#E5A436] py-1 text-center text-[7px] font-bold text-[#0D2235]">
            Print KOT
          </div>
        </div>
      </div>
    </div>
  );
}
