'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ImageIcon,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { DELIVERY_WINDOWS, PRESET_ITEM_PHOTOS } from '@/lib/presets';
import { createDeal } from '@/lib/storage';
import {
  calculateProtectionFee,
  Deal,
  formatPkr,
} from '@/lib/types';

export default function CreateDealPage() {
  const [title, setTitle] = useState('');
  const [priceInput, setPriceInput] = useState('4500');
  const [deliveryWindow, setDeliveryWindow] = useState<string>('3 days');
  const [sellerHandle, setSellerHandle] = useState('');
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    PRESET_ITEM_PHOTOS[0].id
  );
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [error, setError] = useState<string | null>(null);

  const [createdDeal, setCreatedDeal] = useState<Deal | null>(null);
  const [copied, setCopied] = useState(false);

  const parsedPrice = Number(priceInput);
  const validPrice =
    Number.isFinite(parsedPrice) && parsedPrice > 0 ? Math.round(parsedPrice) : 0;
  const protectionFee = calculateProtectionFee(validPrice);
  const totalLocked = validPrice + protectionFee;

  const activePhotoUrl =
    customImageUrl.trim() ||
    PRESET_ITEM_PHOTOS.find((p) => p.id === selectedPresetId)?.url ||
    PRESET_ITEM_PHOTOS[0].url;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError('Please enter an item name.');
      return;
    }
    if (validPrice <= 0) {
      setError('Please enter a valid price in PKR.');
      return;
    }
    if (!sellerHandle.trim()) {
      setError('Please enter your seller handle (e.g., @sara.finds.khi).');
      return;
    }

    const deal = createDeal({
      title: title.trim(),
      pricePkr: validPrice,
      deliveryWindow,
      sellerHandle: sellerHandle.trim(),
      imageUrl: activePhotoUrl,
    });

    setCreatedDeal(deal);
  }

  function getShareUrl(dealId: string): string {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/deal/${dealId}`;
    }
    return `/deal/${dealId}`;
  }

  async function handleCopyLink() {
    if (!createdDeal) return;
    const url = getShareUrl(createdDeal.id);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      setCopied(false);
    }
  }

  function handleCreateAnother() {
    setCreatedDeal(null);
    setTitle('');
    setPriceInput('4500');
    setDeliveryWindow('3 days');
    setSellerHandle('');
    setCustomImageUrl('');
    setSelectedPresetId(PRESET_ITEM_PHOTOS[0].id);
    setCopied(false);
    setError(null);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Minimal Header */}
      <header className="border-b border-slate-200/80 bg-[#F8FAFC]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-2xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to home</span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F172A] text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            </span>
            <span>BharosaLink</span>
          </Link>
        </div>
      </header>

      {/* Main Centered Card */}
      <main className="flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-xl">
          <AnimatePresence mode="wait">
            {!createdDeal ? (
              <motion.div
                key="create-form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
              >
                <div className="mb-6">
                  <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                    Create a Protected Link
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Generate an escrow checkout link in 15 seconds. No login
                    required.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Item Name */}
                  <div>
                    <label
                      htmlFor="item-title"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Item Name
                    </label>
                    <input
                      id="item-title"
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g., Vintage Denim Jacket"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  {/* Price in PKR */}
                  <div>
                    <label
                      htmlFor="item-price"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Price (PKR)
                    </label>
                    <div className="relative mt-1.5">
                      <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm font-medium text-slate-400">
                        Rs
                      </span>
                      <input
                        id="item-price"
                        type="number"
                        min={1}
                        step={1}
                        value={priceInput}
                        onChange={(e) => setPriceInput(e.target.value)}
                        placeholder="4500"
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3.5 pl-10 text-sm tabular-nums text-slate-900 placeholder:text-slate-400 transition-colors focus:border-slate-900 focus:outline-none"
                      />
                    </div>

                    {/* Live Fee Breakdown */}
                    <motion.div
                      layout
                      transition={{ duration: 0.2 }}
                      className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5"
                    >
                      <div className="space-y-1.5 text-xs">
                        <div className="flex items-center justify-between text-slate-600">
                          <span>Item Price</span>
                          <span className="font-medium tabular-nums text-slate-800">
                            {formatPkr(validPrice)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-slate-600">
                          <span>2% Escrow Protection Fee</span>
                          <span className="font-medium tabular-nums text-slate-800">
                            {formatPkr(protectionFee)}
                          </span>
                        </div>
                        <div className="my-1 border-t border-slate-200/80 pt-1.5 flex items-center justify-between text-sm font-semibold text-slate-900">
                          <span className="flex items-center gap-1.5">
                            <Lock className="h-3.5 w-3.5 text-[#059669]" />
                            Total Locked in Escrow
                          </span>
                          <span className="tabular-nums text-[#059669]">
                            {formatPkr(totalLocked)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Delivery Window */}
                  <div>
                    <span className="block text-sm font-medium text-slate-800">
                      Delivery Window
                    </span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {DELIVERY_WINDOWS.map((win) => {
                        const active = deliveryWindow === win;
                        return (
                          <button
                            key={win}
                            type="button"
                            onClick={() => setDeliveryWindow(win)}
                            className={`rounded-xl border px-3 py-2 text-xs font-medium transition-all active:scale-[0.98] ${
                              active
                                ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-2xs'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            {win}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Seller Handle */}
                  <div>
                    <label
                      htmlFor="seller-handle"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Seller Handle
                    </label>
                    <input
                      id="seller-handle"
                      type="text"
                      value={sellerHandle}
                      onChange={(e) => setSellerHandle(e.target.value)}
                      placeholder="e.g., @sara.finds.khi"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  {/* Item Photo Picker */}
                  <div>
                    <span className="block text-sm font-medium text-slate-800">
                      Item Photo
                    </span>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Pick a sample thumbnail or paste a custom image URL.
                    </p>

                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {PRESET_ITEM_PHOTOS.map((preset) => {
                        const isSelected =
                          !customImageUrl.trim() &&
                          selectedPresetId === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setSelectedPresetId(preset.id);
                              setCustomImageUrl('');
                            }}
                            className={`group relative overflow-hidden rounded-xl border text-left transition-all active:scale-[0.98] ${
                              isSelected
                                ? 'border-[#0F172A] ring-2 ring-[#0F172A]/15'
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div className="aspect-[4/3] w-full bg-slate-100">
                              <img
                                src={preset.url}
                                alt={preset.label}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="bg-white px-2 py-1.5 text-[11px] font-medium text-slate-700 truncate">
                              {preset.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative mt-2.5">
                      <ImageIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="url"
                        value={customImageUrl}
                        onChange={(e) => setCustomImageUrl(e.target.value)}
                        placeholder="Optional: paste custom image URL (https://...)"
                        className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3.5 pl-9 text-xs text-slate-900 placeholder:text-slate-400 transition-colors focus:border-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#DC2626]">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.98]"
                  >
                    <span>Generate Protected Link</span>
                    <ArrowRight className="h-4 w-4 text-emerald-400" />
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="link-ready"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-[#059669]">
                  <Check className="h-3.5 w-3.5" />
                  <span>Protected Link Ready</span>
                </div>

                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
                  {createdDeal.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Share this link in DMs. Buyer will lock{' '}
                  <span className="font-semibold tabular-nums text-slate-800">
                    {formatPkr(createdDeal.totalLockedPkr)}
                  </span>{' '}
                  in escrow before you ship.
                </p>

                {/* Generated URL Box */}
                <div className="mt-6 flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <code className="truncate font-mono text-xs text-slate-700">
                    {getShareUrl(createdDeal.id)}
                  </code>

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all active:scale-[0.98] ${
                      copied
                        ? 'border-emerald-200 bg-emerald-50 text-[#059669]'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-500" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Deal Summary */}
                <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-slate-200/80 p-3.5 text-xs">
                  <div>
                    <div className="text-slate-500">Seller</div>
                    <div className="mt-0.5 font-medium text-slate-900 truncate">
                      {createdDeal.seller.handle}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Delivery</div>
                    <div className="mt-0.5 font-medium text-slate-900">
                      {createdDeal.deliveryWindow}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Escrow Total</div>
                    <div className="mt-0.5 font-semibold tabular-nums text-[#059669]">
                      {formatPkr(createdDeal.totalLockedPkr)}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    href={`/deal/${createdDeal.id}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.98]"
                  >
                    <span>Open Deal Page</span>
                    <ArrowRight className="h-4 w-4 text-emerald-400" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleCreateAnother}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
                  >
                    Create Another
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

