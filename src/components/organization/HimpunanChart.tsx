'use client';

import React, { useState } from 'react';
import { HIMPUNAN_DATA, OrgDivision } from '@/data/organization';
import { OrganizationNode } from './OrganizationNode';
import { VerticalLine, HubDot, ArrowDown } from './ConnectorLines';
import { Layers, Smartphone, Monitor } from 'lucide-react';

export const HimpunanChart: React.FC = () => {
  const [mobileViewMode, setMobileViewMode] = useState<'flowchart' | 'tree'>('flowchart');
  const data = HIMPUNAN_DATA;

  return (
    <div className="w-full flex flex-col items-center">
      {/* Mobile view switcher */}
      <div className="flex sm:hidden items-center justify-between w-full max-w-sm mb-5 px-2 text-xs text-slate-300 font-medium">
        <span className="flex items-center gap-1.5 text-[#38BDF8] font-bold">
          <Layers size={13} /> Mode Tampilan:
        </span>
        <div className="flex bg-white/10 p-1 rounded-xl border border-white/20">
          <button
            type="button"
            onClick={() => setMobileViewMode('flowchart')}
            className={`px-3 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all ${
              mobileViewMode === 'flowchart'
                ? 'bg-[#38BDF8] text-[#0B0E14] shadow-xs'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <Monitor size={12} /> Bagan
          </button>
          <button
            type="button"
            onClick={() => setMobileViewMode('tree')}
            className={`px-3 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all ${
              mobileViewMode === 'tree'
                ? 'bg-[#38BDF8] text-[#0B0E14] shadow-xs'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <Smartphone size={12} /> Divisi
          </button>
        </div>
      </div>

      {/* =========================================================================
          MODE 1: FULL DESKTOP & SCROLLABLE FLOWCHART (Identik struktur_himpunan.png)
          ========================================================================= */}
      <div
        className={`w-full overflow-x-auto pb-8 pt-4 px-2 ${
          mobileViewMode === 'tree' ? 'hidden sm:block' : 'block'
        }`}
      >
        <div className="min-w-[940px] lg:min-w-[1020px] max-w-[1200px] mx-auto flex flex-col items-center select-none">
          {/* --- 1. KETUA HIMPUNAN --- */}
          <OrganizationNode
            role={data.leader.role}
            name={data.leader.name}
            variant="leader"
          />

          {/* Connector to Vice Leader */}
          <VerticalLine height="h-6" withArrow />

          {/* --- 2. WAKIL KETUA HIMPUNAN --- */}
          <OrganizationNode
            role={data.viceLeader.role}
            name={data.viceLeader.name}
            variant="leader"
          />

          {/* Connector down to Hub 1 */}
          <VerticalLine height="h-5" />
          <HubDot />

          {/* --- 3. 4 BPH (SEKRETARIS & BENDAHARA) HORIZONTAL BRANCH --- */}
          <div className="relative w-[780px] lg:w-[840px] flex flex-col items-center">
            {/* Horizontal branch crossbar */}
            <div className="w-full h-[2px] bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />

            {/* Drop lines & Nodes for 4 BPH */}
            <div className="w-full grid grid-cols-4 gap-4 items-start">
              {data.coreOfficers.map((officer) => (
                <div key={officer.id} className="flex flex-col items-center">
                  <div className="w-[2px] h-5 bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
                  <ArrowDown />
                  <OrganizationNode
                    role={officer.role}
                    name={officer.name}
                    variant="executive"
                    className="mt-[-1px]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Trunk connector from Hub 1 passing down through center to Divisions Hub */}
          <div className="flex flex-col items-center mt-[-10px] z-0">
            <VerticalLine height="h-8" />
            <HubDot />
          </div>

          {/* --- 4. 5 MAIN DIVISIONS (5 COLUMNS) HORIZONTAL BRANCH --- */}
          <div className="relative w-full max-w-[1060px] flex flex-col items-center mt-[-1px]">
            {/* Horizontal branch crossbar connecting 5 columns */}
            <div className="w-[82%] h-[2px] bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />

            {/* 5 Column Grids */}
            <div className="w-full grid grid-cols-5 gap-3.5 items-start">
              {data.divisions.map((division: OrgDivision) => (
                <div
                  key={division.id}
                  className="flex flex-col items-center p-2 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#38BDF8]/40 transition-colors shadow-inner"
                >
                  {/* Branch drop line to MD Lead */}
                  <div className="w-[2px] h-5 bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
                  <ArrowDown />

                  {/* Division Lead (MD) */}
                  <OrganizationNode
                    role={division.lead.role}
                    name={division.lead.name}
                    variant="division-lead"
                    className="mt-[-1px]"
                  />

                  {/* Connector to Sekben */}
                  <VerticalLine height="h-4" withArrow />

                  {/* Sekretaris-Bendahara */}
                  <OrganizationNode
                    role={division.secretaryTreasurer.role}
                    name={division.secretaryTreasurer.name}
                    variant="staff"
                    className="bg-white border-sky-300"
                  />

                  {/* Connector to Staff List */}
                  {division.staff.map((staffMember) => (
                    <React.Fragment key={staffMember.id}>
                      <VerticalLine height="h-3.5" withArrow />
                      <OrganizationNode
                        role={staffMember.role}
                        name={staffMember.name}
                        variant="staff"
                      />
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          MODE 2: MOBILE OPTIMIZED VERTICAL TREE VIEW (Khusus layar kecil jika dipilih)
          ========================================================================= */}
      <div
        className={`w-full max-w-md flex flex-col items-center px-2 space-y-6 ${
          mobileViewMode === 'tree' ? 'block sm:hidden' : 'hidden'
        }`}
      >
        {/* Leader & Vice Leader */}
        <div className="w-full flex flex-col items-center">
          <OrganizationNode
            role={data.leader.role}
            name={data.leader.name}
            variant="leader"
            className="w-full"
          />
          <VerticalLine height="h-4" withArrow />
          <OrganizationNode
            role={data.viceLeader.role}
            name={data.viceLeader.name}
            variant="leader"
            className="w-full"
          />
        </div>

        {/* Core Officers */}
        <div className="w-full space-y-2">
          <h4 className="text-xs font-bold text-[#38BDF8] uppercase tracking-wider text-center border-b border-white/15 pb-1.5">
            Badan Pengurus Harian
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {data.coreOfficers.map((officer) => (
              <OrganizationNode
                key={officer.id}
                role={officer.role}
                name={officer.name}
                variant="executive"
                className="w-full"
              />
            ))}
          </div>
        </div>

        {/* 5 Divisions Cards */}
        <div className="w-full space-y-4">
          <h4 className="text-xs font-bold text-[#38BDF8] uppercase tracking-wider text-center border-b border-white/15 pb-1.5">
            5 Main Divisions
          </h4>
          {data.divisions.map((division: OrgDivision) => (
            <div
              key={division.id}
              className="w-full p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col items-center space-y-2"
            >
              <OrganizationNode
                role={division.lead.role}
                name={division.lead.name}
                variant="division-lead"
                className="w-full"
              />
              <VerticalLine height="h-3" withArrow />
              <OrganizationNode
                role={division.secretaryTreasurer.role}
                name={division.secretaryTreasurer.name}
                variant="staff"
                className="w-full bg-white border-sky-300"
              />
              {division.staff.map((staffMember) => (
                <React.Fragment key={staffMember.id}>
                  <VerticalLine height="h-2.5" withArrow />
                  <OrganizationNode
                    role={staffMember.role}
                    name={staffMember.name}
                    variant="staff"
                    className="w-full"
                  />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
