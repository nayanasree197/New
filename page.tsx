'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { HiHeart, HiCheck, HiClipboard, HiClipboardCheck, HiPlus, HiMinus } from 'react-icons/hi';
import { FaBuilding, FaUser, FaHashtag, FaShieldAlt } from 'react-icons/fa';

export default function DonatePage() {
  const t = useTranslations('Donate');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const bankDetails = {
    holder: 'S.S Akshaya Seva Samithi',
    bank: 'State Bank of India (SBI)',
    account: '12345678901', // Placeholder account number
    ifsc: 'SBIN0000123',     // Placeholder IFSC code
    upi: 'ssakshayaseva@sbi'  // Placeholder UPI ID
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(key);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const impactCards = [
    {
      key: 'impactCard1',
      cost: '₹ 2,500',
      color: 'border-t-4 border-t-brand-orange',
      badgeColor: 'bg-brand-orange/10 text-brand-orange'
    },
    {
      key: 'impactCard2',
      cost: '₹ 5,000',
      color: 'border-t-4 border-t-brand-teal',
      badgeColor: 'bg-brand-teal/10 text-brand-teal'
    },
    {
      key: 'impactCard3',
      cost: '₹ 10,000',
      color: 'border-t-4 border-t-brand-red',
      badgeColor: 'bg-brand-red/10 text-brand-red'
    }
  ];

  const faqs = [
    { qKey: 'faq1Q', aKey: 'faq1A' },
    { qKey: 'faq2Q', aKey: 'faq2A' },
    { qKey: 'faq3Q', aKey: 'faq3A' }
  ];

  return (
    <div className="relative overflow-hidden bg-brand-bg-light dark:bg-brand-bg-dark pt-20">
      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-brand-dark text-white text-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1200&auto=format&fit=crop" 
            alt="Donate background" 
            className="w-full h-full object-cover brightness-[0.25]"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-1.5 bg-brand-orange/20 border border-brand-orange/30 rounded-full py-1 px-3 text-xs font-bold text-orange-200 uppercase tracking-widest"
          >
            <HiHeart className="w-4 h-4 text-brand-orange animate-pulse" />
            <span>Make an Impact Today</span>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white">
            {t('title')}
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
      </section>

      {/* 2. WHY DONATE & IMPACT VALUE CARDS */}
      <section className="py-20 relative">
        {/* Branded background elements (selective watermark) */}
        <div className="absolute left-0 bottom-0 w-96 h-96 opacity-[0.03] pointer-events-none transform -translate-x-20">
          <img src="/logo/logo.png" alt="Donate watermark decoration" className="w-full h-full object-contain" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold text-brand-orange uppercase tracking-widest">TRANSPARENT DONATION</span>
              <h2 className="text-3xl font-heading font-extrabold text-brand-dark dark:text-white">
                {t('whyTitle')}
              </h2>
              <div className="h-1 w-16 bg-brand-orange rounded-full" />
              <p className="text-base text-brand-gray dark:text-gray-300 leading-relaxed">
                {t('whyDesc')}
              </p>
              <div className="flex items-center space-x-3 text-sm font-semibold text-brand-teal">
                <FaShieldAlt className="w-5 h-5 text-brand-teal" />
                <span>100% Secure Transaction & Government Registered NGO (26/2020)</span>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {impactCards.map((card, idx) => (
                <div 
                  key={idx}
                  className={`bg-white dark:bg-brand-dark border border-black/5 dark:border-white/5 rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-72 ${card.color}`}
                >
                  <div className="space-y-4">
                    <span className={`inline-block py-1 px-2.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${card.badgeColor}`}>
                      {card.cost}
                    </span>
                    <h3 className="font-heading font-bold text-base text-brand-dark dark:text-white leading-snug">
                      {t(`${card.key}Title`)}
                    </h3>
                    <p className="text-xs text-brand-gray dark:text-gray-400 leading-relaxed">
                      {t(`${card.key}Desc`)}
                    </p>
                  </div>

                  <a
                    href="#payment-details"
                    className="w-full text-center bg-brand-dark hover:bg-brand-orange dark:bg-white/5 dark:hover:bg-brand-orange dark:text-gray-300 dark:hover:text-white text-white font-bold text-xs py-2 px-4 rounded-xl transition-all duration-200"
                  >
                    Select Option
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PAYMENT CHANNELS SECTION (UPI QR, Bank Details) */}
      <section id="payment-details" className="py-20 bg-brand-bg-light dark:bg-brand-dark/40 border-y border-black/5 dark:border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Bank details card */}
            <div className="lg:col-span-7 bg-white dark:bg-brand-dark border border-black/5 dark:border-white/5 rounded-3xl p-8 shadow-md space-y-6">
              <h3 className="text-xl font-heading font-extrabold text-brand-dark dark:text-white flex items-center space-x-2">
                <FaBuilding className="w-5 h-5 text-brand-orange" />
                <span>{t('paymentDetails')}</span>
              </h3>
              <div className="h-0.5 w-full bg-black/5 dark:bg-white/5" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                {/* Account Holder */}
                <div className="space-y-1 relative group">
                  <div className="flex items-center justify-between text-xs text-brand-gray/60 dark:text-gray-400">
                    <span className="flex items-center space-x-1">
                      <FaUser className="w-3 h-3 text-brand-orange" />
                      <span>{t('accountHolder')}</span>
                    </span>
                    <button 
                      onClick={() => copyToClipboard(bankDetails.holder, 'holder')} 
                      className="hover:text-brand-orange transition-colors"
                      aria-label="Copy"
                    >
                      {copiedText === 'holder' ? <HiClipboardCheck className="w-4 h-4 text-green-500" /> : <HiClipboard className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="font-bold text-brand-dark dark:text-white text-base truncate pr-6">{bankDetails.holder}</p>
                </div>

                {/* Bank Name */}
                <div className="space-y-1 relative">
                  <span className="text-xs text-brand-gray/60 dark:text-gray-400 flex items-center space-x-1">
                    <FaBuilding className="w-3 h-3 text-brand-orange" />
                    <span>{t('bankName')}</span>
                  </span>
                  <p className="font-bold text-brand-dark dark:text-white text-base truncate">{bankDetails.bank}</p>
                </div>

                {/* Account Number */}
                <div className="space-y-1 relative">
                  <div className="flex items-center justify-between text-xs text-brand-gray/60 dark:text-gray-400">
                    <span className="flex items-center space-x-1">
                      <FaHashtag className="w-3 h-3 text-brand-orange" />
                      <span>{t('accountNumber')}</span>
                    </span>
                    <button 
                      onClick={() => copyToClipboard(bankDetails.account, 'account')} 
                      className="hover:text-brand-orange transition-colors"
                      aria-label="Copy"
                    >
                      {copiedText === 'account' ? <HiClipboardCheck className="w-4 h-4 text-green-500" /> : <HiClipboard className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="font-bold text-brand-dark dark:text-white text-base tracking-wider">{bankDetails.account}</p>
                </div>

                {/* IFSC Code */}
                <div className="space-y-1 relative">
                  <div className="flex items-center justify-between text-xs text-brand-gray/60 dark:text-gray-400">
                    <span className="flex items-center space-x-1">
                      <FaHashtag className="w-3 h-3 text-brand-orange" />
                      <span>{t('ifscCode')}</span>
                    </span>
                    <button 
                      onClick={() => copyToClipboard(bankDetails.ifsc, 'ifsc')} 
                      className="hover:text-brand-orange transition-colors"
                      aria-label="Copy"
                    >
                      {copiedText === 'ifsc' ? <HiClipboardCheck className="w-4 h-4 text-green-500" /> : <HiClipboard className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="font-bold text-brand-dark dark:text-white text-base tracking-wider">{bankDetails.ifsc}</p>
                </div>
              </div>

              {/* UPI ID block */}
              <div className="bg-brand-orange/5 border border-brand-orange/10 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-brand-orange font-bold uppercase tracking-wider">{t('upiId')}</span>
                  <p className="font-bold text-brand-dark dark:text-white text-base tracking-wide mt-0.5">{bankDetails.upi}</p>
                </div>
                <button
                  onClick={() => copyToClipboard(bankDetails.upi, 'upi')}
                  className="bg-brand-orange text-white p-2.5 rounded-xl hover:bg-brand-orange-hover transition-colors shadow-sm"
                  aria-label="Copy UPI ID"
                >
                  {copiedText === 'upi' ? <HiCheck className="w-5 h-5" /> : <HiClipboard className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* UPI QR Display Card */}
            <div className="lg:col-span-5 bg-white dark:bg-brand-dark border border-black/5 dark:border-white/5 rounded-3xl p-8 shadow-md text-center flex flex-col items-center justify-center space-y-4">
              <h4 className="font-heading font-extrabold text-brand-dark dark:text-white text-lg">
                {t('scanQr')}
              </h4>
              
              {/* QR Image wrapper. Uses placeholder QR, user can swap easily. */}
              <div className="relative w-48 h-48 bg-white border border-black/5 p-2 rounded-2xl shadow-inner flex items-center justify-center overflow-hidden">
                {/* TO REPLACE: replace the image link with actual UPI QR code image from the organization */}
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=ssakshayaseva@sbi&pn=SS%20Akshaya%20Seva%20Samithi" 
                  alt={t('qrAlt')} 
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-brand-gray/60 dark:text-gray-400 block">Accepted Apps</span>
                <div className="flex items-center justify-center space-x-3 text-[10px] font-bold text-brand-gray/80 dark:text-gray-300">
                  <span className="bg-brand-bg-light dark:bg-white/5 py-1 px-2.5 rounded-md">GPay</span>
                  <span className="bg-brand-bg-light dark:bg-white/5 py-1 px-2.5 rounded-md">PhonePe</span>
                  <span className="bg-brand-bg-light dark:bg-white/5 py-1 px-2.5 rounded-md">Paytm</span>
                  <span className="bg-brand-bg-light dark:bg-white/5 py-1 px-2.5 rounded-md">BHIM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ ACCORDION SECTION */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold text-brand-orange uppercase tracking-widest">GET ANSWERS</span>
            <h2 className="text-3xl font-heading font-extrabold text-brand-dark dark:text-white">
              {t('faqTitle')}
            </h2>
            <div className="h-1 w-16 bg-brand-orange rounded-full mx-auto" />
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-brand-dark border border-black/5 dark:border-white/5 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-brand-dark dark:text-white hover:text-brand-orange dark:hover:text-brand-orange transition-colors"
                >
                  <span className="pr-4">{t(faq.qKey)}</span>
                  {activeFaq === idx ? <HiMinus className="w-5 h-5 shrink-0" /> : <HiPlus className="w-5 h-5 shrink-0" />}
                </button>

                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="p-5 pt-0 text-sm text-brand-gray dark:text-gray-300 leading-relaxed border-t border-black/5 dark:border-white/5">
                        {t(faq.aKey)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. THANK YOU CTA FOOT NOTE */}
      <section className="py-16 bg-brand-orange text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <HiHeart className="w-12 h-12 mx-auto animate-bounce" />
          <h2 className="text-3xl font-heading font-extrabold">Humanity is Kept Alive by Hearts Like Yours</h2>
          <p className="text-sm text-orange-50 max-w-xl mx-auto leading-relaxed">
            Every animal sheltered, every child educated, and every emergency patient transported starts with a supporter taking action. Thank you for your care.
          </p>
        </div>
      </section>
    </div>
  );
}
