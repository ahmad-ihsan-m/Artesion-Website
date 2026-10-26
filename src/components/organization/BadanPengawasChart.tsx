'use client';

import React from 'react';
import { BADAN_PENGAWAS_DATA } from '@/data/organization';
import { OrganizationNode } from './OrganizationNode';
import { VerticalLine, HubDot, ArrowDown } from './ConnectorLines';

export const BadanPengawasChart: React.FC = () => {
  const data = BADAN_PENGAWAS_DATA;

  return (
    <div className="w-full flex flex-col items-center">
      {/* Desktop & Tablet Scrollable Flowchart (Identik struktur_bp.png) */}
      <div className="w-full overflow-x-auto pb-8 pt-4 px-2">
        <div className="min-w-[800px] max-w-[1000px] mx-auto flex flex-col items-center select-none">
          {/* --- 1. KETUA BADAN PENGAWAS --- */}
          <OrganizationNode
            role={data.leader.role}
            name={data.leader.name}
            variant="leader"
          />

          {/* Connector to Vice Leader */}
          <VerticalLine height="h-6" withArrow />

          {/* --- 2. WAKIL KETUA --- */}
          <OrganizationNode
            role={data.viceLeader.role}
            name={data.viceLeader.name}
            variant="leader"
          />

          {/* Connector down to Hub */}
          <VerticalLine height="h-6" />
          <HubDot />

          {/* --- 3. 5 STAFF HORIZONTAL BRANCH --- */}
          <div className="relative w-full max-w-[880px] flex flex-col items-center mt-[-1px]">
            {/* Horizontal branch crossbar */}
            <div className="w-[80%] h-[2px] bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />

            {/* 5 Staff Nodes */}
            <div className="w-full grid grid-cols-5 gap-3.5 items-start">
              {data.staff.map((staffMember) => (
                <div key={staffMember.id} className="flex flex-col items-center">
                  <div className="w-[2px] h-6 bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
                  <ArrowDown />
                  <OrganizationNode
                    role={staffMember.role}
                    name={staffMember.name}
                    variant="staff"
                    className="mt-[-1px]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
