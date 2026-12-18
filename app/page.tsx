'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const STEPS = [
  {
    step: '01',
    title: 'Seller creates link',
    description: 'Set item price & delivery window in 15 seconds. No account needed.',
  },
  {
    step: '02',
    title: 'Buyer locks payment',
    description: 'Funds are held safely in escrow before the seller ships.',
  },
  {
    step: '03',
    title: 'Released on delivery',
    description: 'Buyer confirms receipt to release payout, or freezes on dispute.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#F8FAFC]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-semibold tracking-tight text-slate-900"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] text-white shadow-xs">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
            </span>
            <span>BharosaLink</span>
          </Link>

          <Link
            href="/create"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 shadow-2xs transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
          >
            <span>Create Link</span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-20">
          {/* Hero */}
          <div className="mx-auto max-w-2xl text-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-2xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span>Zero-login micro-escrow demo • Built for Banao Express</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.1]"
            >
              Buy &amp; sell in DMs without getting scammed.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              One protected link. Payment locks until delivery. Zero app
              downloads.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Link
                href="/deal/demo-jacket"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.98] sm:w-auto"
              >
                <span>Try Live Demo</span>
                <ArrowRight className="h-4 w-4 text-emerald-400" />
              </Link>

              <Link
                href="/create"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200/90 bg-white px-6 py-3.5 text-sm font-medium text-slate-800 shadow-2xs transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] sm:w-auto"
              >
                <span>Create a Protected Link</span>
              </Link>
            </motion.div>
          </div>

          {/* Interactive Preview Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.32}
            className="mx-auto mt-14 max-w-xl"
          >
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_16px_40px_-20px_rgba(15,23,42,0.12)] transition-colors hover:border-slate-300/90 sm:p-6"
            >
              {/* Card Top Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="font-mono text-slate-600">
                    /deal/demo-jacket
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-[#059669]">
                  <Lock className="h-3 w-3" />
                  <span>Payment Locked</span>
                </span>
              </div>

              {/* Card Body */}
              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  {/* Minimal Jacket Thumbnail */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100 text-slate-700">
                    <svg
                      viewBox="0 0 36 36"
                      className="h-8 w-8"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M11 7L15 5H21L25 7L30 13L26 17L24 14V29H12V14L10 17L6 13L11 7Z"
                        fill="#3B6998"
                        stroke="#1E3A5F"
                        strokeWidth="1.75"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="18"
                        y1="10"
                        x2="18"
                        y2="29"
                        stroke="#1E3A5F"
                        strokeWidth="1.25"
                      />
                    </svg>
                  </div>

                  <div>
                    <h2 className="text-base font-semibold tracking-tight text-slate-900">
                      Vintage Denim Jacket
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      @sara.finds.khi • 14 completed deals
                    </p>
                  </div>
                </div>

                <div className="text-right tabular-nums">
                  <div className="text-lg font-semibold tracking-tight text-slate-900">
                    Rs 4,500
                  </div>
                  <div className="text-xs text-slate-500">
                    + Rs 90 escrow fee
                  </div>
                </div>
              </div>

              {/* Mini Stepper */}
              <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                  <span className="flex items-center gap-1 text-slate-700">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
                    Locked
                  </span>
                  <span className="h-px flex-1 mx-2 bg-emerald-200" />
                  <span className="flex items-center gap-1 text-[#059669]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                    Awaiting Dispatch
                  </span>
                  <span className="h-px flex-1 mx-2 bg-slate-200" />
                  <span>Released</span>
                </div>
              </div>

              {/* Subtle Link Footer */}
              <div className="mt-4 flex items-center justify-between pt-1 text-xs">
                <span className="text-slate-500">
                  Protected until buyer confirms delivery
                </span>
                <Link
                  href="/deal/demo-jacket"
                  className="inline-flex items-center gap-1 font-medium text-[#0F172A] transition-colors group-hover:text-[#059669]"
                >
                  <span>Open Demo</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>

          {/* 3-Step Flow Strip */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.4}
            className="mx-auto mt-16 max-w-4xl rounded-2xl border border-slate-200/80 bg-white shadow-2xs"
          >
            <div className="grid grid-cols-1 divide-y divide-slate-200/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {STEPS.map((item) => (
                <div key={item.step} className="p-5 sm:p-6">
                  <div className="font-mono text-xs font-medium text-emerald-600">
                    {item.step}
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold tracking-tight text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white/60 py-6">
        <div className="mx-auto max-w-5xl px-4 text-center text-xs text-slate-500 sm:px-6">
          Simulated escrow flow built for Banao Express — designed to plug into
          Raast / JazzCash / Stripe / courier COD.
        </div>
      </footer>
    </div>
  );
}
