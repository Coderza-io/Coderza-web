import React from 'react';
import { Button } from '../components/Button';

const sections = [
  {
    title: '1. About this policy',
    body: 'This Privacy Policy explains how CounterPOS, a Windows point-of-sale application developed by Coderza, handles information when you use the application and its optional Google Drive backup feature. CounterPOS is intended for small and medium-sized shops. Coderza is based in Sri Lanka.'
  },
  {
    title: '2. Information handled by CounterPOS',
    body: 'CounterPOS is used to manage shop operations such as sales, stock, customers, suppliers and reports. Information entered into the application may include business records and, depending on how the shop uses the software, personal information relating to customers, suppliers or staff. The shop operator is responsible for ensuring that information entered into CounterPOS is collected and used lawfully.'
  },
  {
    title: '3. Local backups',
    body: 'CounterPOS keeps backup copies on the shop’s own computer. Google Drive backup is optional; you do not need to connect a Google Account to keep local backup copies. Local backup files remain on the shop computer unless the user moves or deletes them.'
  },
  {
    title: '4. Google Drive backup and Google user data',
    body: 'If you choose to connect a Google Account and use the backup feature, CounterPOS uses Google OAuth and the Google Drive API with the drive.file scope. This scope allows CounterPOS to access files created by the application, rather than providing general access to all files in your Google Drive. CounterPOS uploads its backup file directly from the Windows application on the shop computer to the Google Drive account you authorise. There is no Coderza backend or server involved in receiving or transferring the backup. A backup may contain shop data stored in the CounterPOS database, including sales, inventory, customer and supplier records.'
  },
  {
    title: '5. Backup encryption and account token',
    body: 'Before a backup is uploaded to Google Drive, CounterPOS encrypts the backup on the shop computer using AES-256-GCM. The encryption passphrase is held only by the shop owner; Coderza does not receive or hold that passphrase. The Google sign-in access token is stored on the shop computer in storage protected by Windows. Coderza does not receive the backup files, Google sign-in token, encryption passphrase or shop data.'
  },
  {
    title: '6. How Google data is used',
    body: 'Google Drive access and Google user data are used only to provide the optional backup feature requested by the user. Coderza does not sell Google user data, use it for advertising, or use it to create or train generalized artificial-intelligence or machine-learning models. CounterPOS does not send Google user data or backup contents to Coderza. Google Drive is used as the user-selected destination for encrypted backup files. CounterPOS use of Google data is intended to comply with the Google API Services User Data Policy, including its Limited Use requirements.'
  },
  {
    title: '7. Storage, security and sharing',
    body: 'Local backup copies are stored on the shop’s computer. Google Drive backup files are uploaded in encrypted form to the Google Account authorised by the user and are subject to Google Drive’s terms and security practices. Coderza cannot access or decrypt these backup files because Coderza does not receive the files or the shop owner’s encryption passphrase. Coderza does not sell, rent or share CounterPOS backup contents. No method of electronic storage or transmission can be guaranteed to be completely secure, so users should protect their devices, Google Accounts and encryption passphrases.'
  },
  {
    title: '8. Retention and deletion',
    body: 'Local backup copies remain on the shop computer until the user deletes them. Files uploaded to Google Drive remain in the user’s Google Drive until the user deletes them. Users can manage or delete Drive backup files directly in Google Drive and can revoke CounterPOS access from their Google Account security settings under third-party connections. Deleting a backup does not automatically delete the live shop records stored in CounterPOS or other backup copies.'
  },
  {
    title: '9. Children',
    body: 'CounterPOS is a business application and is not designed for children.'
  },
  {
    title: '10. Changes to this policy',
    body: 'This policy may be updated when CounterPOS features, data practices or legal requirements change. The latest version will be published on this page. If the way Google user data is handled changes, this policy and relevant in-product disclosures will be updated to describe the changed practice.'
  },
  {
    title: '11. Contact',
    body: 'For questions about this Privacy Policy, CounterPOS data handling or a privacy request, contact Coderza at hello.coderza@gmail.com.'
  },
];

export function CounterPOSPrivacyPage() {
  return (
    <section className="bg-[#17101F] py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-12">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#C9F466]">CounterPOS · Legal</p>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F7F6F3]">Privacy Policy</h1>
        <p className="mt-5 text-sm text-[#9F95AA]">Effective date: 9 December 2026</p>
        <p className="mt-8 text-base leading-relaxed text-[#BDB6C7]">This policy applies to CounterPOS and its optional Google Drive backup feature. Please read it before connecting a Google Account.</p>
        <div className="mt-10 space-y-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg sm:text-xl font-bold text-[#F7F6F3]">{section.title}</h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#BDB6C7]">{section.body}</p>
            </section>
          ))}
        </div>
        <div className="mt-12 border-t border-white/10 pt-8 flex flex-wrap gap-3">
          <Button href="/products/counterpos" variant="secondary">CounterPOS home</Button>
          <Button href="/products/counterpos/support" variant="primary">Contact support</Button>
          <Button href="/products/counterpos/terms" variant="secondary">Read terms of service</Button>
        </div>
      </div>
    </section>
  );
}
