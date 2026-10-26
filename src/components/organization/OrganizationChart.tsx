'use client';

import React, { useState } from 'react';
import { HimpunanChart } from './HimpunanChart';
import { BadanPengawasChart } from './BadanPengawasChart';
import { Users, ShieldCheck } from 'lucide-react';

interface OrganizationChartProps {
  defaultTab?: 'himpunan' | 'bp';
}

export const OrganizationChart: React.FC<OrganizationChartProps> = ({
  defaultTab = 'himpunan',
}) => {
  const [activeTab, setActiveTab] = useState<'himpunan' | 'bp'>(defaultTab);

  return (
    <div className="w-full flex flex-col items-center space-y-6">
      {/* Tab Switcher */}
      <div className="flex p-1.5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 mx-auto w-fit shadow-lg">
        <button
          type="button"
          onClick={() => setActiveTab('himpunan')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
            activeTab === 'himpunan'
              ? 'bg-[#72A0C1] text-[#0B0E14] shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Users size={16} />
          Himpunan
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('bp')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
            activeTab === 'bp'
              ? 'bg-[#72A0C1] text-[#0B0E14] shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShieldCheck size={16} />
          Badan Pengawas
        </button>
      </div>

      {/* Cyber Glassmorphic Canvas Box */}
      <div className="relative w-full rounded-[32px] sm:rounded-[40px] bg-[#0E1526]/80 backdrop-blur-xl border border-[#72A0C1]/20 shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-4 sm:p-8 lg:p-10 transition-all overflow-hidden">
        {/* Subtle inner ambient cyber glow */}
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#72A0C1]/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative z-10">
          {activeTab === 'himpunan' ? <HimpunanChart /> : <BadanPengawasChart />}
        </div>
      </div>
    </div>
  );
};
