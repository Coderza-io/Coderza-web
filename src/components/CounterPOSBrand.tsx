import React from 'react';

export function CounterPOSMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 76" fill="none" aria-hidden="true">
    <path d="M94 5H46C31 5 20 15 18 26H35C38 19 43 17 50 17H87L94 5ZM18 51C22 65 32 71 47 71H81L88 59H48C41 59 37 56 35 51H18Z" fill="currentColor"/>
    <path d="M5 33H32M1 44H24" stroke="#C9F466" strokeWidth="7" strokeLinecap="round"/>
    <path d="M43 28H49L57 48H79L87 33H56" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="62" cy="56" r="3.5" fill="currentColor"/><circle cx="78" cy="56" r="3.5" fill="currentColor"/>
  </svg>;
}
export function CounterPOSBrand({ className = '' }: { className?: string }) {
  return <span className={`inline-flex items-center gap-2 font-bold tracking-tight text-[#F7F6F3] ${className}`} aria-label="CounterPOS"><CounterPOSMark className="h-10 w-12"/><span>Counter<span className="text-[#C9F466]">POS</span></span></span>;
}
