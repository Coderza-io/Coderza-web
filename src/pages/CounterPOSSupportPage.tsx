import React from 'react';
import { ArrowUpRight, Mail, MessageCircle, ShieldQuestion } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { Button } from '../components/Button';

export function CounterPOSSupportPage() {
  return (
    <section className="bg-[#17101F] py-20 sm:py-28">
      <div className="max-w-[1000px] mx-auto px-5 sm:px-6 lg:px-12">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#C9F466]">CounterPOS · Support</p>
        <h1 className="mt-4 max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F7F6F3]">We're here to help.</h1>
        <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#BDB6C7]">For CounterPOS product questions, technical support or privacy enquiries, contact Coderza by email, phone or WhatsApp.</p>
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#21182B] p-7 sm:p-9">
          <Mail className="h-7 w-7 text-[#C9F466]"/>
          <h2 className="mt-5 text-xl font-bold text-white">Email support</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#BDB6C7]">Send your question to our support email. Include a short description of the issue and the CounterPOS version you are using, if available. Do not email passwords, OAuth tokens or sensitive customer records.</p>
          <a href="mailto:hello.coderza@gmail.com?subject=CounterPOS%20Support" className="mt-5 inline-flex items-center gap-2 text-[#C9F466] font-semibold hover:underline">hello.coderza@gmail.com <ArrowUpRight size={16}/></a>
        </div>
        <div className="mt-5 rounded-2xl border border-white/10 bg-[#21182B] p-7">
          <h2 className="text-xl font-bold text-white">Call or WhatsApp</h2>
          <p className="mt-2 text-sm text-[#BDB6C7]">{STUDIO_CONTACT.phone}</p>
          <div className="mt-4 flex flex-wrap gap-4">
            <a href={`tel:${STUDIO_CONTACT.phoneIntl}`} className="text-[#C9F466] hover:underline">Call us</a>
            <a href={STUDIO_CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-[#C9F466] hover:underline">WhatsApp us</a>
          </div>
        </div>
        <div className="mt-5 grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 p-5"><ShieldQuestion className="text-[#C9F466]"/><h3 className="mt-3 font-semibold text-white">Privacy questions</h3><p className="mt-2 text-sm text-[#BDB6C7]">Read how CounterPOS handles shop data and Google Drive backups.</p><a className="mt-3 inline-block text-sm text-[#C9F466] hover:underline" href="/products/counterpos/privacy">View privacy policy →</a></div>
          <div className="rounded-xl border border-white/10 p-5"><MessageCircle className="text-[#C9F466]"/><h3 className="mt-3 font-semibold text-white">Product information</h3><p className="mt-2 text-sm text-[#BDB6C7]">Learn about CounterPOS features and its offline workflow.</p><a className="mt-3 inline-block text-sm text-[#C9F466] hover:underline" href="/products/counterpos/features">Explore features →</a></div>
        </div>
        <div className="mt-10"><Button href="/products/counterpos" variant="secondary">Back to CounterPOS</Button></div>
      </div>
    </section>
  );
}
