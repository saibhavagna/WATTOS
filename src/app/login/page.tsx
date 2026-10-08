'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, ArrowRight, Lock, Mail, Building, KeyRound, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('warden@wattos.demo');
  const [password, setPassword] = useState('demo123');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate rapid auth verification for hackathon demo
    await new Promise((resolve) => setTimeout(resolve, 400));
    router.push('/dashboard');
  };

  const handleFillDemo = () => {
    setEmail('warden@wattos.demo');
    setPassword('demo123');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-40 pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        {/* Brand Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-lg bg-emerald-700 flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:bg-emerald-800 transition-colors">
              W
            </div>
            <div className="text-left">
              <span className="font-extrabold tracking-tight text-slate-900 text-xl block leading-none">
                WATTOS
              </span>
              <span className="text-xs text-slate-500 font-medium">Energy Operations</span>
            </div>
          </Link>

          <h2 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">
            Sign in to manage your facilities
          </h2>
          <p className="mt-1.5 text-xs text-slate-500">
            Access real-time telemetry, incident diagnostics, and remote interventions.
          </p>
        </div>

        {/* Demo Credentials Helper Pill */}
        <div className="mt-6 mx-4 sm:mx-0 p-3 rounded-lg bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-950 flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-emerald-700 shrink-0" />
            <div>
              <p className="font-semibold text-emerald-900">Hackathon Demo Access</p>
              <p className="text-[11px] text-emerald-700 font-mono">warden@wattos.demo / demo123</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleFillDemo}
            className="text-[11px] font-semibold text-emerald-800 hover:text-emerald-950 underline px-1 py-0.5"
          >
            Auto-fill
          </button>
        </div>

        {/* Login Form Card */}
        <div className="mt-4 mx-4 sm:mx-0">
          <Card className="border-slate-200 shadow-lg">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                  >
                    Work Email
                  </label>
                  <div className="mt-1.5 relative rounded-md shadow-2xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                      placeholder="warden@wattos.demo"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
                      Password
                    </label>
                    <span className="text-[11px] text-slate-400 font-mono">demo123</span>
                  </div>
                  <div className="mt-1.5 relative rounded-md shadow-2xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={isLoading}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm shadow-sm"
                  >
                    <span>Sign In to Console</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </div>
              </form>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-slate-400" />
                  Campus Operations • Block A
                </span>
                <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 font-medium">
                  Role: Warden
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 text-center text-xs text-slate-500">
          <Link href="/" className="text-slate-600 hover:text-slate-900 underline">
            ← Return to Public Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
