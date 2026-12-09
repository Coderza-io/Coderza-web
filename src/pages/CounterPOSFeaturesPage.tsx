import React from 'react';
import { BarChart3, Boxes, Database, ShoppingCart, Truck, Users } from 'lucide-react';
import { Button } from '../components/Button';

const items = [
  { icon: ShoppingCart, title: 'Sales', description: 'Handle everyday point-of-sale transactions and keep shop sales activity organised.' },
  { icon: Boxes, title: 'Stock', description: 'Manage product and inventory information as part of your shop workflow.' },
  { icon: Users, title: 'Customers', description: 'Maintain customer records used by your shop.' },
  { icon: Truck, title: 'Suppliers', description: 'Keep supplier information organised alongside your shop operations.' },
  { icon: BarChart3, title: 'Reports', description: 'Review sales and business activity through the reports available in CounterPOS.' },
  { icon: Database, title: 'Backups', description: 'Create a CounterPOS database backup and upload the backup file to your own Google Drive account.' },
];

export function CounterPOSFeaturesPage() {
  return (
    <section className="bg-[#17101F] py-20 sm:py-28">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-6 lg:px-12">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#C9F466]">CounterPOS · Features</p>
        <h1 className="mt-4 max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F7F6F3]">The essentials for managing a shop.</h1>
        <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#BDB6C7]">CounterPOS brings sales, stock, customer and supplier records, reports and backups together in an offline Windows point-of-sale application.</p>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(({icon: Icon,title,description},i) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-[#21182B] p-6">
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#7F748C]">0{i+1}</span>
              <Icon className="mt-5 h-6 w-6 text-[#C9F466]"/>
              <h2 className="mt-4 text-lg font-bold text-[#F7F6F3]">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#BDB6C7]">{description}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button href="/products/counterpos" variant="primary">Back to CounterPOS</Button>
          <Button href="/products/counterpos/privacy" variant="secondary">Read privacy policy</Button>
        </div>
      </div>
    </section>
  );
}
