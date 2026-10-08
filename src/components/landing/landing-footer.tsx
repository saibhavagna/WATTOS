import React from 'react';
import Link from 'next/link';

export function LandingFooter() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-emerald-600 flex items-center justify-center text-white font-bold text-sm">
              W
            </div>
            <div>
              <span className="font-bold text-white tracking-tight text-sm">WATTOS</span>
              <span className="text-slate-500 ml-2 font-medium">Energy Operations</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-slate-400">
            <Link href="#problem" className="hover:text-white transition-colors">
              The Problem
            </Link>
            <Link href="#how-it-works" className="hover:text-white transition-colors">
              How It Works
            </Link>
            <Link href="#use-case" className="hover:text-white transition-colors">
              Hostel Block A
            </Link>
            <Link href="#expansion" className="hover:text-white transition-colors">
              Expansion
            </Link>
            <Link href="/login" className="hover:text-white transition-colors font-semibold text-emerald-400">
              Demo Access
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} WATTOS Energy Operations. Developed for facility teams.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-emerald-500 font-mono">Loop: SENSE → DIAGNOSE → DECIDE → ACT → VERIFY → LEARN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
