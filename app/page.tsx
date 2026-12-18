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

const HOW_IT_WORKS_STEPS = [
  {
    title: '1. Seller sends one link',
    body: 'Put in the item name, price, and delivery time. Share the link in the chat. No app download or login.',
  },
  {
    title: '2. Buyer locks the money',
    body: "The buyer pays upfront, but the money doesn't go to the seller yet. It stays held safely until the parcel arrives.",
  },
  {
    title: '3. Paid on delivery (or frozen on issue)',
    body: 'The buyer receives the order and taps confirm to release the payout. If something is wrong, they report it and the money stays frozen.',
  },
];

export default function LandingPage() {
  function scrollToHowItWorks(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    document
      .getElementById('how-it-works')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-[#0E0F0E] text-[#F3F5F3] overflow-x-hidden">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0E0F0E]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-[#F3F5F3]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-[#151715] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
              <ShieldCheck className="h-4 w-4 text-[#8FAE8E]" />
            </span>
            <span className="font-display">BharosaLink</span>
          </Link>

          <div className="flex items-center gap-4 sm:gap-5">
            <a
              href="#how-it-works"
              onClick={scrollToHowItWorks}
              className="text-sm font-medium text-[#8F9890] transition-colors hover:text-[#F3F5F3]"
            >
              How it works
            </a>

            <Link
              href="/create"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#151715] px-3.5 py-2 text-sm font-medium text-[#F3F5F3] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all hover:border-white/[0.18] hover:bg-white/[0.06] active:scale-[0.98]"
            >
              <span>Create Link</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#8FAE8E]" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative flex-1">
        {/* Subtle Dot Grid + Forest Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] vault-dot-grid opacity-[0.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-6 -translate-x-1/2 h-[360px] w-[640px] max-w-full rounded-full bg-[#2F6B47]/15 blur-[120px]"
        />

        <section className="relative mx-auto max-w-5xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-24">
          {/* Hero */}
          <div className="mx-auto max-w-2xl text-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#151715] px-3.5 py-1.5 text-xs font-medium text-[#8FAE8E] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#8FAE8E]" />
              <span>Zero-login trust layer • Built for Banao Express</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="font-display text-4xl font-bold tracking-tight text-[#F3F5F3] sm:text-5xl sm:leading-[1.08]"
            >
              Buy &amp; sell in DMs without getting scammed.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#8F9890] sm:text-lg"
            >
              One protected checkout link. Payment locks until delivery. Zero
              app downloads.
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2F6B47] px-6 py-3.5 text-sm font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16),0_12px_30px_-10px_rgba(47,107,71,0.55)] transition-all hover:bg-[#3A8257] active:scale-[0.98] sm:w-auto"
              >
                <span>Try Live Demo</span>
                <ArrowRight className="h-4 w-4 text-white/90" />
              </Link>

              <Link
                href="/create"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[#151715] px-6 py-3.5 text-sm font-medium text-[#F3F5F3] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all hover:border-white/[0.18] hover:bg-white/[0.06] active:scale-[0.98] sm:w-auto"
              >
                <span>Create a Protected Link</span>
              </Link>
            </motion.div>
          </div>

          {/* Digital Vault Ticket / Receipt Preview Card */}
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
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151715] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_24px_48px_-20px_rgba(0,0,0,0.75)] transition-colors hover:border-white/[0.14] sm:p-6"
            >
              {/* Vault Ticket Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <div className="flex items-center gap-2.5 text-xs">
                  <span className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono font-medium text-[#F3F5F3] tabular-nums">
                    #BL-9X2K
                  </span>
                  <span className="font-mono text-[#8F9890]">
                    /deal/demo-jacket
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8FAE8E]/25 bg-[#2F6B47]/20 px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide text-[#8FAE8E]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8FAE8E] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8FAE8E]" />
                  </span>
                  <span>PAYMENT LOCKED • FUNDS HELD SAFELY</span>
                </span>
              </div>

              {/* Ticket Item Row */}
              <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0E0F0E]">
                    <svg
                      viewBox="0 0 36 36"
                      className="h-8 w-8"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M11 7L15 5H21L25 7L30 13L26 17L24 14V29H12V14L10 17L6 13L11 7Z"
                        fill="#2F6B47"
                        stroke="#8FAE8E"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="18"
                        y1="10"
                        x2="18"
                        y2="29"
                        stroke="#8FAE8E"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>

                  <div>
                    <h2 className="font-display text-base font-semibold tracking-tight text-[#F3F5F3]">
                      Vintage Denim Jacket
                    </h2>
                    <p className="mt-0.5 text-xs text-[#8F9890]">
                      @sara.finds.khi •{' '}
                      <span className="font-mono tabular-nums text-[#8FAE8E]">
                        14
                      </span>{' '}
                      completed deals
                    </p>
                  </div>
                </div>

                <div className="text-right font-mono tabular-nums">
                  <div className="text-lg font-semibold text-[#F3F5F3]">
                    Rs 4,500
                  </div>
                  <div className="text-[11px] text-[#8F9890]">
                    + Rs 90 fee
                  </div>
                </div>
              </div>

              {/* Dashed Perforation Divider */}
              <div className="relative my-5 border-t border-dashed border-white/[0.14]">
                <span className="absolute -left-8 -top-2.5 h-5 w-5 rounded-full bg-[#0E0F0E]" />
                <span className="absolute -right-8 -top-2.5 h-5 w-5 rounded-full bg-[#0E0F0E]" />
              </div>

              {/* Vault Total & Mini Stepper */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#0E0F0E]/70 px-3.5 py-3">
                <div className="flex items-center gap-2 text-xs text-[#8F9890]">
                  <Lock className="h-3.5 w-3.5 text-[#8FAE8E]" />
                  <span>Total Held Safely</span>
                </div>
                <span className="font-mono text-sm font-semibold tabular-nums text-[#8FAE8E]">
                  Rs 4,590
                </span>
              </div>

              <div className="mt-3.5 flex items-center justify-between text-[11px] font-medium text-[#8F9890]">
                <span className="flex items-center gap-1 text-[#8FAE8E]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Locked
                </span>
                <span className="h-px flex-1 mx-2 bg-[#2F6B47]/60" />
                <span className="text-[#F3F5F3]">Awaiting Dispatch</span>
                <span className="h-px flex-1 mx-2 bg-white/[0.08]" />
                <span>Released</span>
              </div>

              {/* Ticket Footer */}
              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5 text-xs">
                <span className="text-[#8F9890]">
                  Protected until buyer confirms delivery
                </span>
                <Link
                  href="/deal/demo-jacket"
                  className="inline-flex items-center gap-1 font-medium text-[#8FAE8E] transition-colors hover:text-[#F3F5F3]"
                >
                  <span>Open Demo</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>

          {/* How It Works Section */}
          <motion.section
            id="how-it-works"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.1}
            className="mx-auto mt-20 max-w-4xl scroll-mt-24"
          >
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#F3F5F3] sm:text-3xl">
                What is BharosaLink?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#8F9890] sm:text-base">
                Buying and selling in Instagram, WhatsApp, or Facebook DMs is
                risky. Buyers don&apos;t want to send advance payment to a
                stranger, and sellers lose money on fake Cash-on-Delivery
                orders. BharosaLink sits in the middle as a single protected
                link.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={0.12 + idx * 0.08}
                  className="rounded-2xl border border-white/[0.08] bg-[#151715] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-colors hover:border-white/[0.15]"
                >
                  <h3 className="font-display text-sm font-semibold tracking-tight text-[#F3F5F3]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#8F9890] sm:text-sm sm:leading-relaxed">
                    {item.body}
                  </p>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 text-center text-xs leading-relaxed text-[#8F9890]">
              Simulated trust layer built for Banao Express — designed to connect
              directly with Raast, JazzCash, EasyPaisa, cards, or courier COD.
            </p>
          </motion.section>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#0E0F0E] py-6">
        <div className="mx-auto max-w-5xl px-4 text-center text-xs text-[#8F9890] sm:px-6">
          Simulated trust layer built for Banao Express — designed to connect
          directly with Raast, JazzCash, EasyPaisa, cards, or courier COD.
        </div>
      </footer>
    </div>
  );
}
