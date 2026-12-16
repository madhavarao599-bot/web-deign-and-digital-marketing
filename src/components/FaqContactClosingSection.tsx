import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown, Copy, Mail } from 'lucide-react';
import { FAQ_ITEMS, SITE } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';
import { CallToActionButton, RevealBlock, RevealHeadline } from './MotionPrimitives';

export function FaqContactClosingSection() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [copied, setCopied] = useState(false);
  const [closingImgError, setClosingImgError] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* 10. Questions */}
      <section id="faq" className="py-16 sm:py-24 bg-[#F4F2EC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-12">
            <p className="text-sm font-semibold text-[#0F2A22]/70 mb-3">
              Questions
            </p>
            <RevealHeadline
              as="h2"
              text="Straight answers before you book"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] text-[#0F2A22]"
            />
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-[24px] border border-[#0F2A22]/8 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-6 sm:px-8 py-6 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F2A22]"
                  >
                    <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#0F2A22]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0F2A22] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="px-6 sm:px-8 pb-6 pt-0"
                      >
                        <p className="text-base text-[#0F2A22]/80 leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact section (opened by every "Book a free audit call" button; zero forms or popups) */}
      <section id="contact" className="pb-16 sm:pb-24 bg-[#F4F2EC] scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="bg-white rounded-[24px] p-7 sm:p-10 border border-[#0F2A22]/10 shadow-sm">
              <p className="text-sm font-semibold text-[#0F2A22]/70 mb-2">
                Book your free 1:1 audit call
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A22] mb-3">
                Write to {SITE.founderFirstName} to pick your call time
              </h2>
              <p className="text-base text-[#0F2A22]/75 leading-relaxed max-w-2xl mb-7">
                No forms to fill out. Send a quick note with your studio name and a time that suits you in {SITE.city}, and we will send your calendar invite.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent(
                    `Free audit call request - ${SITE.businessName}`
                  )}`}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C8F26B] text-[#0F2A22] px-6 sm:px-7 py-4 text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2A22]"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Email {SITE.founderFirstName} to book</span>
                </motion.a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F4F2EC] text-[#0F2A22] border border-[#0F2A22]/15 px-5 py-4 text-sm font-semibold whitespace-nowrap hover:bg-[#E7E4DA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2A22]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-4 text-sm text-[#0F2A22]/65 break-all">
                {SITE.email}
              </p>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 11. Closing */}
      <section className="relative overflow-hidden bg-[#0F2A22] text-[#F4F2EC]">
        {!closingImgError && (
          <img
            src="/images/place.jpg"
            alt="Wide sunlit view inside a modern web design and digital marketing studio in Hyderabad"
            width={1200}
            height={800}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setClosingImgError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0F2A22]/85"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 flex flex-col items-start">
          <RevealHeadline
            as="h2"
            text="Keep your team on the build while every new lead gets a reply"
            className="text-3xl sm:text-5xl font-bold leading-[1.08] text-[#F4F2EC] max-w-3xl mb-8"
          />
          <CallToActionButton />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081914] text-[#F4F2EC] border-t border-[#183D32] pb-24 md:pb-10 pt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <BrandLogo darkSurface />
          <div className="flex items-center gap-4 text-sm text-[#F4F2EC]/75">
            <span>{SITE.city}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
