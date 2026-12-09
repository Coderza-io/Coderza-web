import React from 'react';
import { ArrowRight, ArrowUpRight, Database, Monitor, ShoppingCart } from 'lucide-react';
import { Button } from '../components/Button';

export function ProductsPage() {
  return (
    <div className="bg-[#17101F]">
      <section className="relative overflow-hidden border-b border-white/10 py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-coderza-hero-grid opacity-40" />
        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-12">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#C9F466]">Coderza · Products</p>
          <h1 className="mt-5 max-w-4xl font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-[1.05] text-[#F7F6F3]">
            Software built to make everyday work <span className="text-[#C9F466]">simpler.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#BDB6C7]">
            Explore software products developed by Coderza. Each product is designed around practical workflows and real operational needs.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-12">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#C9F466]">01 · Available product</p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#F7F6F3]">CounterPOS</h2>
            </div>
            <span className="hidden sm:inline-flex rounded-full border border-[#C9F466]/30 bg-[#C9F466]/10 px-3 py-1.5 text-xs font-medium text-[#C9F466]">Windows · Offline-first</span>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#21182B]">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative min-h-[280px] sm:min-h-[380px] overflow-hidden bg-[radial-gradient(ellipse_at_70%_45%,rgba(112,67,145,0.34),transparent_58%),linear-gradient(135deg,#241A2E,#17101F)] p-7 sm:p-10 flex flex-col justify-between">
                <div className="absolute inset-0 bg-coderza-grid opacity-40" />
                <div className="relative flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#C9F466] text-[#151817]"><ShoppingCart size={21}/></span>
                  <span className="text-lg font-bold text-white">Counter<span className="text-[#C9F466]">POS</span></span>
                </div>
                <div className="relative mt-16">
                  <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#C9F466]">Point of sale · Shop management</p>
                  <p className="mt-3 max-w-md text-3xl sm:text-4xl font-extrabold leading-tight text-white">Run your shop with confidence.</p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C8BECE]">An offline point-of-sale application for Windows, built for small and medium-sized shops.</p>
                </div>
              </div>

              <div className="p-7 sm:p-10 flex flex-col justify-center">
                <p className="text-sm leading-relaxed text-[#BDB6C7]">Manage day-to-day shop operations in one place, even when an internet connection is unavailable. Use Google Drive to store CounterPOS backup files in your own account.</p>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  {[
                    ['Sales', 'Record shop transactions'],
                    ['Stock', 'Manage inventory'],
                    ['Customers', 'Keep customer records'],
                    ['Suppliers', 'Organise supplier details'],
                    ['Reports', 'Review shop activity'],
                    ['Backups', 'Save backups to Drive'],
                  ].map(([title, desc]) => (
                    <div key={title} className="rounded-xl border border-white/10 bg-[#17101F]/70 p-3">
                      <p className="text-sm font-semibold text-[#F7F6F3]">{title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#9F95AA]">{desc}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="/products/counterpos" variant="primary">Explore CounterPOS <ArrowUpRight size={16}/></Button>
                  <Button href="/products/counterpos/privacy" variant="secondary">Privacy policy</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
