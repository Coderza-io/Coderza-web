import React from 'react';
import { ArrowRight, ArrowUpRight, BarChart3, Boxes, CloudUpload, Database, FileBarChart, Monitor, ShieldCheck, ShoppingCart, Truck, Users } from 'lucide-react';
import { CounterPOSBrand } from '../components/CounterPOSBrand';
import { Button } from '../components/Button';

const features = [
  { icon: ShoppingCart, title: 'Sales', text: 'Record and manage everyday shop sales.' },
  { icon: Boxes, title: 'Stock management', text: 'Keep track of products and inventory.' },
  { icon: Users, title: 'Customers', text: 'Maintain customer information for shop operations.' },
  { icon: Truck, title: 'Suppliers', text: 'Organise supplier details and purchasing records.' },
  { icon: BarChart3, title: 'Reports', text: 'Review business activity through reports.' },
  { icon: Database, title: 'Backups', text: 'Upload CounterPOS database backups to your Google Drive.' },
];

export function CounterPOSPage() {
  return (
    <div className="bg-[#17101F]">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-coderza-hero-grid opacity-45" />
        <div className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full border border-[#C9F466]/10" />
        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-12 py-20 sm:py-28 lg:py-32">
          <div className="mb-7"><img src="/counterpos-logo.png" alt="CounterPOS" className="h-20 sm:h-24 w-auto max-w-[280px] object-contain object-left" /></div>
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9F466]/25 bg-[#C9F466]/10 px-3 py-1.5 text-xs font-medium text-[#C9F466]">
              <Monitor size={14}/> Windows application <span className="text-white/35">·</span> Offline point of sale
            </div>
            <h1 className="mt-7 font-[family-name:var(--font-display)] text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.05em] leading-[0.98] text-[#F7F6F3]">
              Your shop. Your workflow. <span className="text-[#C9F466]">One POS.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-[#BDB6C7]">
              CounterPOS is an offline point-of-sale application for Windows, designed for small and medium-sized shops. Manage sales, stock, customers, suppliers, reports and backups from one place.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/products/counterpos/features" variant="primary" size="lg">Explore features <ArrowRight size={17}/></Button>
              <Button href="/products/counterpos/support" variant="secondary" size="lg">Contact support</Button>
            </div>
            <div className="mt-7"><p className="text-3xl font-bold text-[#C9F466]">Rs. 3,990</p><p className="mt-1 text-sm text-[#BDB6C7]">Full system · No monthly or hidden charges</p></div>
            <p className="mt-5 text-xs text-[#8F849B]">Developed by Coderza · Sri Lanka</p>
          </div>
          <div className="mt-14 rounded-2xl border border-white/10 bg-[#21182B]/90 p-4 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#C9F466]"/><span className="text-sm font-semibold text-white">CounterPOS overview</span></div>
              <span className="text-xs text-[#A99FB1]">Product capabilities</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4">
              {features.map(({icon: Icon,title,text}) => (
                <div key={title} className="rounded-xl border border-white/10 bg-[#17101F] p-4">
                  <Icon className="h-5 w-5 text-[#C9F466]"/>
                  <p className="mt-4 text-sm font-semibold text-[#F7F6F3]">{title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A99FB1]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#21182B] border-y border-white/10 py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-12">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17101F]">
            <img src="/counterpos-ad.png" alt="CounterPOS product advertisement" className="block h-auto w-full object-contain" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="bg-[#E7EBE3] text-[#151817] py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-12 grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#53613B]">Designed for everyday retail</p>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight">Keep essential shop operations together.</h2>
          </div>
          <div className="lg:col-span-7 text-base sm:text-lg leading-relaxed text-[#343C35]">
            <p>CounterPOS brings common point-of-sale and shop-management tasks into a Windows application. Its offline capability helps shops continue using core POS functions when an internet connection is not available.</p>
            <p className="mt-5">When you choose to create a cloud backup, CounterPOS can use Google Drive to upload a backup file to your own Google Drive account. Google Drive is used for backup storage; it is not required for ordinary offline POS work.</p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-12">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#C9F466]">Product information</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[#F7F6F3]">Useful details before you get started.</h2>
          <div className="mt-9 grid md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#21182B] p-6"><Monitor className="text-[#C9F466]"/><h3 className="mt-4 font-bold text-white">Windows desktop</h3><p className="mt-2 text-sm leading-relaxed text-[#BDB6C7]">CounterPOS is built as a Windows application for shop use.</p></div>
            <div className="rounded-2xl border border-white/10 bg-[#21182B] p-6"><ShieldCheck className="text-[#C9F466]"/><h3 className="mt-4 font-bold text-white">Offline POS workflow</h3><p className="mt-2 text-sm leading-relaxed text-[#BDB6C7]">Core point-of-sale work is designed to operate without a continuous internet connection.</p></div>
            <div className="rounded-2xl border border-white/10 bg-[#21182B] p-6"><CloudUpload className="text-[#C9F466]"/><h3 className="mt-4 font-bold text-white">Google Drive backups</h3><p className="mt-2 text-sm leading-relaxed text-[#BDB6C7]">Connect a Google Account to upload CounterPOS backup files to your Drive.</p></div>
          </div>
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#21182B] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#C9F466]">Legal &amp; transparency</p>
                <h3 className="mt-2 text-xl font-bold text-white">Review our policies before using CounterPOS.</h3>
                <p className="mt-2 text-sm text-[#BDB6C7]">Learn how your information is handled and the terms that apply when using the application.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/products/counterpos/privacy" variant="secondary">View privacy policy</Button>
                <Button href="/products/counterpos/terms" variant="primary">View terms of service</Button>
              </div>
            </div>
          </div>
          <div className="mt-10 rounded-2xl border border-[#C9F466]/20 bg-[#241A2E] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div><h3 className="text-xl font-bold text-white">Questions about CounterPOS?</h3><p className="mt-2 text-sm text-[#BDB6C7]">Our support team can help with product enquiries and privacy questions.</p></div>
              <Button href="/products/counterpos/support" variant="primary">Get support <ArrowUpRight size={16}/></Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
