'use client';

import React, { useState } from 'react';
import { LogoExplodedView, PhilosophyPartId } from './LogoExplodedView';
import { PhilosophyContent } from './PhilosophyContent';

export default function LogoPhilosophy() {
  const [hoveredPart, setHoveredPart] = useState<PhilosophyPartId>('none');

  // When not hovered (hoveredPart === 'none'), ALWAYS default to 'complete' (Logo Utuh Artesion)
  const activePart = hoveredPart !== 'none' ? hoveredPart : 'complete';

  const handleHoverPart = (part: PhilosophyPartId) => {
    setHoveredPart(part);
  };

  const handleSelectPart = (part: PhilosophyPartId) => {
    setHoveredPart(part);
  };

  return (
    <section
      id="filosofi-logo"
      onMouseLeave={() => setHoveredPart('none')}
      className="relative w-full py-16 sm:py-20 text-foreground overflow-hidden transition-colors duration-200"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Clean Header */}
        <div className="space-y-3 max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Filosofi Logo Artesion
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight leading-tight">
            From Human Intelligence to <span className="text-accent">Artificial Intelligence</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
            Eksplorasi makna dari setiap elemen visual lambang Artesion. Arahkan kursor atau pilih bagian logo untuk melihat filosofinya.
          </p>
        </div>

        {/* 2-Column Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Interactive Exploded View Logo */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative min-h-[320px] sm:min-h-[380px] lg:pt-4">
            <LogoExplodedView
              activePart={activePart}
              onHoverPart={handleHoverPart}
              onClickPart={handleSelectPart}
            />
          </div>

          {/* Right Column: Clean Philosophy Selector & Content */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            <PhilosophyContent
              activePart={activePart}
              onSelectPart={handleSelectPart}
              onHoverPart={handleHoverPart}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

