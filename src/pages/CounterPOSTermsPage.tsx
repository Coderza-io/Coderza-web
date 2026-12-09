import React from 'react';
import { Button } from '../components/Button';

const sections = [
  {
    title: '1. About these terms',
    body: 'These Terms of Service apply to your use of CounterPOS, a Windows point-of-sale application developed by Coderza for small and medium-sized shops. By installing or using CounterPOS, you agree to these terms. If you do not agree, do not install or use the application.'
  },
  {
    title: '2. Using CounterPOS',
    body: 'CounterPOS provides tools for shop operations, including sales, stock, customer and supplier records, reports and backups. You are responsible for using the application in a lawful manner and ensuring that anyone who uses it on your behalf is authorised to do so. You are also responsible for the accuracy and completeness of the information entered into the application.'
  },
  {
    title: '3. Your business records and responsibilities',
    body: 'You remain responsible for your business, its transactions and the records maintained using CounterPOS. This includes checking sales, stock levels, customer and supplier information, reports and other outputs before relying on them for business, tax, accounting or legal purposes. CounterPOS is a business-management tool and does not replace professional accounting, tax or legal advice.'
  },
  {
    title: '4. Your data and privacy',
    body: 'Shop information entered into CounterPOS is maintained on the computer where the application is used. You are responsible for controlling access to that computer and protecting the records stored on it. Please read the CounterPOS Privacy Policy for details about information handled by the application and its optional Google Drive backup feature.'
  },
  {
    title: '5. Backups and data protection',
    body: 'You are responsible for making regular backups and checking that you can restore them when needed. CounterPOS can keep local backup copies on the shop computer. If you choose to use Google Drive backup, the application uploads the backup directly from your Windows computer to the Google Account you authorise. Backup files are encrypted on your computer before upload using AES-256-GCM. You are responsible for keeping your encryption passphrase safe. If you lose the passphrase, you may be unable to decrypt the backup. Do not rely on a single backup copy, and periodically verify that your backups are usable.'
  },
  {
    title: '6. Third-party services',
    body: 'Some optional functionality, including Google Drive backup and Google sign-in, depends on services provided by Google. Your use of those services is also subject to Google’s applicable terms and policies. Coderza does not control the availability, operation or policies of third-party services.'
  },
  {
    title: '7. Intellectual property',
    body: 'CounterPOS and its associated software, design, branding and documentation are owned by Coderza or its respective rights holders and are protected by applicable intellectual-property laws. These terms do not transfer ownership of the application or its intellectual property to you. Any separate licence, purchase or written agreement supplied with your copy of CounterPOS will also apply and will take priority where it expressly conflicts with these general terms.'
  },
  {
    title: '8. Availability, updates and support',
    body: 'We may maintain, improve, update or change CounterPOS over time. We will make reasonable efforts to keep the application useful, but we do not promise that every feature or service will always be available or uninterrupted. Support enquiries can be sent to hello.coderza@gmail.com. Any specific support or maintenance commitment must be agreed separately in writing.'
  },
  {
    title: '9. Acceptable use',
    body: 'You must not use CounterPOS for unlawful activity, attempt to interfere with its operation or security, or use it in a way that infringes another person’s rights. You must not attempt to access another person’s data or Google Account through the application.'
  },
  {
    title: '10. Disclaimer and limitation of liability',
    body: 'To the extent permitted by applicable law, CounterPOS is provided without a guarantee that it will meet every business requirement or operate without errors, interruptions or data loss. Coderza is not responsible for losses arising from inaccurate information entered by users, failure to maintain or verify backups, loss of an encryption passphrase, problems with a user’s device or operating system, or interruptions to third-party services. Nothing in these terms excludes or limits a right or liability that cannot lawfully be excluded or limited. To the extent permitted by law, Coderza will not be liable for indirect or consequential loss arising from use of the application.'
  },
  {
    title: '11. Changes to these terms',
    body: 'We may update these terms when the application, our services or applicable requirements change. The latest version will be published on this page. Continued use of CounterPOS after updated terms take effect means you accept the revised terms, to the extent permitted by applicable law.'
  },
  {
    title: '12. Contact',
    body: 'If you have questions about these Terms of Service or CounterPOS, contact Coderza at hello.coderza@gmail.com.'
  },
];

export function CounterPOSTermsPage() {
  return (
    <section className="bg-[#17101F] py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-12">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#C9F466]">CounterPOS · Legal</p>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F7F6F3]">Terms of Service</h1>
        <p className="mt-5 text-sm text-[#9F95AA]">Effective date: 9 December 2026</p>
        <p className="mt-8 text-base leading-relaxed text-[#BDB6C7]">These terms explain the responsibilities and conditions that apply when using CounterPOS. Please read them together with the CounterPOS Privacy Policy.</p>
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
          <Button href="/products/counterpos/privacy" variant="primary">Read privacy policy</Button>
          <Button href="/products/counterpos/support" variant="secondary">Contact support</Button>
        </div>
      </div>
    </section>
  );
}
