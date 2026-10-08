import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield } from 'lucide-react';

export function LandingNavbar() {
  return (
    <header className="w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded bg-emerald-700 flex items-center justify-center text-white font-bold text-base shadow-sm group-hover:bg-emerald-800 transition-colors">
            W
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold tracking-tight text-slate-900 text-base">WATTOS</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                OPS
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">Energy Operations</p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="#problem" className="hover:text-slate-900 transition-colors">
            The Problem
          </Link>
          <Link href="#how-it-works" className="hover:text-slate-900 transition-colors">
            How It Works
          </Link>
          <Link href="#use-case" className="hover:text-slate-900 transition-colors">
            Hostel Deployment
          </Link>
          <Link href="#expansion" className="hover:text-slate-900 transition-colors">
            Facility Scale
          </Link>
        </nav>

        {/* Action CTAs */}
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm" className="text-slate-700 hover:text-slate-900 font-medium text-xs sm:text-sm">
              Operator Login
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="primary" size="sm" className="bg-emerald-700 hover:bg-emerald-800 text-white gap-1.5 text-xs sm:text-sm shadow-sm">
              <span>Explore Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
