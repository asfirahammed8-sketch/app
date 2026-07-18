import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Facebook, ArrowRight } from 'lucide-react';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';

export default function Contact() {
  const contactChannels = [
    {
      name: 'WhatsApp Us',
      value: '+880 1234 567 890',
      href: 'https://wa.me/8801234567890',
      imgSrc: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg',
      colorClass: 'bg-emerald-50/50 border-emerald-100/80',
      btnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
    },
    {
      name: 'Messenger',
      value: 'm.me/dreamit',
      href: 'https://m.me/dreamit',
      imgSrc: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Facebook_Messenger_logo_2020.svg',
      colorClass: 'bg-blue-50/50 border-blue-100/80',
      btnClass: 'bg-primary hover:bg-primary-container text-white shadow-xs'
    },
    {
      name: 'Facebook Page',
      value: 'facebook.com/dreamit',
      href: 'https://facebook.com/dreamit',
      imgSrc: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg',
      colorClass: 'bg-indigo-50/50 border-indigo-100/80',
      btnClass: 'bg-secondary-container hover:bg-secondary-hover text-slate-950 font-black shadow-xs'
    }
  ];

  return (
    <motion.section
      id="contact-us"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.55, ease: [0.26, 1, 0.3, 1] }}
      className="py-24 bg-slate-50 relative overflow-hidden"
    >
      {/* Subtle brand ambient glow background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-secondary-container/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Contact Us
          </h2>
        </div>

        {/* Content Columns with exact equal heights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

          {/* Left Column: Direct Contact Action Cards */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="font-display font-black text-xl sm:text-2xl text-slate-900 tracking-tight mb-6">
              Direct Contact Channels
            </h3>

            <div className="flex-1 flex flex-col gap-6 justify-center">
              {contactChannels.map((channel, idx) => {
                return (
                  <div
                    key={idx}
                    className="bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-primary/25 card-shadow-hover flex flex-col sm:flex-row sm:items-center justify-between gap-6 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-xl border flex items-center justify-center shrink-0 p-2.5 bg-white transition-all group-hover:scale-105 duration-300 ${channel.colorClass}`}>
                        <img
                          src={getOptimizedImageUrl(channel.imgSrc, { width: 128 })}
                          alt={channel.name}
                          className="w-full h-full object-contain"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-display font-black text-slate-950 text-base sm:text-lg tracking-tight leading-none">
                          {channel.name}
                        </h4>
                        <div className="pt-0.5">
                          <span className="font-sans text-xs font-semibold text-slate-600 bg-slate-100/70 px-2.5 py-1 rounded-md border border-slate-200/40 w-fit inline-flex items-center">
                            {channel.value}
                          </span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all active:scale-95 whitespace-nowrap shrink-0 leading-none ${channel.btnClass}`}
                    >
                      <span>Connect Now</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Physical Location, Phone Call, Email & Map */}
          <div className="lg:col-span-5 flex flex-col bg-white p-8 rounded-2xl border border-slate-200/80 shadow-xs justify-between">
            <div>
              <h4 className="font-display font-black text-lg sm:text-xl text-slate-900 tracking-tight border-b border-slate-100 pb-4 mb-6">
                Details
              </h4>

              <div className="space-y-8">
                {/* Phone Channel */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-100 border border-slate-200 rounded-xl flex items-center justify-center shrink-0 p-2.5 text-slate-850">
                    <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="currentColor" stroke="none" />
                      <path d="M14.05 2a9 9 0 0 1 7.95 7.95" />
                      <path d="M14.05 6a5 5 0 0 1 3.95 3.95" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-display font-black text-base text-slate-950 mb-1 tracking-tight">
                      Call Hotline
                    </h5>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 mb-2 leading-relaxed">
                      Our helpdesk is active from 9:00 AM to 8:00 PM.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-1.5">
                      <span className="font-sans text-base sm:text-lg font-black text-slate-900">
                        +880 1234 567 890
                      </span>
                      <a
                        href="tel:+8801234567890"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-white font-bold text-[10px] uppercase tracking-wider transition-all active:scale-95 leading-none"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call Now</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white border border-slate-200 rounded-xl flex items-center justify-center shrink-0 p-2.5">
                    <img
                      src={getOptimizedImageUrl('https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg', { width: 128 })}
                      alt="Gmail"
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h5 className="font-display font-black text-base text-slate-950 mb-1 tracking-tight">
                      Official Support Email
                    </h5>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 mb-2 leading-relaxed">
                      Write to us for any official collaborations or verification.
                    </p>
                    <a
                      href="mailto:info@dreamit.com"
                      className="inline-flex items-center gap-1.5 font-sans text-sm sm:text-base font-semibold text-primary hover:text-primary-container transition-colors hover:underline"
                    >
                      info@dreamit.com
                    </a>
                  </div>
                </div>

                {/* Physical Location */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center shrink-0 p-2.5 shadow-xs overflow-hidden">
                    <img
                      src={getOptimizedImageUrl('https://upload.wikimedia.org/wikipedia/commons/a/aa/Google_Maps_icon_%282020%29.svg', { width: 128 })}
                      alt="Google Maps"
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h5 className="font-display font-black text-base text-slate-950 mb-1 tracking-tight">
                      Our Campus Address
                    </h5>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 mb-2 leading-relaxed">
                      Visit our state-of-the-art learning center for face-to-face assistance.
                    </p>
                    <p className="font-sans text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                      Main Road, Naogaon Sadar, Naogaon, Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </motion.section>
  );
}
