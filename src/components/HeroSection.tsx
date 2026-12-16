import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, CheckCheck, PhoneCall } from 'lucide-react';
import { HERO_CHAT_TABS, SITE } from '../data/siteContent';
import { CallToActionButton, RevealHeadline } from './MotionPrimitives';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [visibleCount, setVisibleCount] = useState(
    prefersReducedMotion ? HERO_CHAT_TABS[0].messages.length : 1
  );

  const activeTab = HERO_CHAT_TABS[activeTabIndex];

  // Type/reveal messages sequentially for the active tab
  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(activeTab.messages.length);
      return;
    }

    setVisibleCount(1);
    const timers: number[] = [];

    activeTab.messages.forEach((_, idx) => {
      if (idx === 0) return;
      const timer = window.setTimeout(() => {
        setVisibleCount(idx + 1);
      }, idx * 1100);
      timers.push(timer);
    });

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [activeTabIndex, activeTab.messages.length, prefersReducedMotion]);

  // Auto-advance tabs every few seconds until someone taps a tab
  useEffect(() => {
    if (prefersReducedMotion || hasUserInteracted) return;

    const cycleTimer = window.setInterval(() => {
      setActiveTabIndex((prev) => (prev + 1) % HERO_CHAT_TABS.length);
    }, 5200);

    return () => window.clearInterval(cycleTimer);
  }, [hasUserInteracted, prefersReducedMotion]);

  const handleTabSelect = (index: number) => {
    setHasUserInteracted(true);
    setActiveTabIndex(index);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0F2A22] text-[#F4F2EC] pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Drifting soft lime glow behind the hero */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{
            x: [0, 36, -24, 0],
            y: [0, -24, 18, 0],
            opacity: [0.16, 0.24, 0.14, 0.16],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute -top-24 right-[-10%] w-[460px] h-[460px] rounded-full bg-[#C8F26B] blur-[140px]"
        />
      )}

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left copy column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="inline-flex items-center rounded-full bg-[#183D32] border border-[#245547] px-4 py-1.5 text-xs sm:text-sm font-medium text-[#C8F26B] mb-6">
            For {SITE.audience.toLowerCase()} in {SITE.city}
          </div>

          <RevealHeadline
            as="h1"
            text="Stop losing agency leads while you are busy with a build"
            className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-tight text-[#F4F2EC] mb-6"
          />

          <p className="text-lg sm:text-xl text-[#F4F2EC]/85 leading-relaxed max-w-xl mb-8">
            We set up The Same Day Reply Fix on your WhatsApp so every new form or ad lead gets an answer, shares what they need, and books a call on your calendar.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <CallToActionButton />
          </div>

          <p className="text-sm text-[#F4F2EC]/75 leading-relaxed max-w-md">
            Free 1:1 call. You leave with a plan to grow your {SITE.audienceShort} with AI.
          </p>
        </div>

        {/* Right phone WhatsApp chat showcase */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
          <div className="w-full max-w-[360px] rounded-[28px] bg-[#081914] p-3 border border-[#183D32] shadow-2xl">
            {/* Phone top bezel / tab switcher */}
            <div
              role="tablist"
              aria-label="WhatsApp setup stages"
              className="grid grid-cols-3 gap-1 bg-[#0F2A22] p-1 rounded-2xl mb-3"
            >
              {HERO_CHAT_TABS.map((tab, index) => {
                const isActive = index === activeTabIndex;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleTabSelect(index)}
                    className={`px-2 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F26B] ${
                      isActive
                        ? 'bg-[#C8F26B] text-[#0F2A22]'
                        : 'text-[#F4F2EC]/75 hover:text-[#F4F2EC]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Simulated WhatsApp screen */}
            <div className="rounded-[20px] overflow-hidden bg-[#ECE5DD] text-[#0F2A22]">
              {/* WhatsApp chat header */}
              <div className="bg-[#0F2A22] text-[#F4F2EC] px-4 py-3 flex items-center justify-between border-b border-[#183D32]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center font-bold text-xs shrink-0">
                    DR
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{activeTab.leadName}</p>
                    <p className="text-[11px] text-[#C8F26B] truncate">WhatsApp Business</p>
                  </div>
                </div>
                <PhoneCall className="w-4 h-4 text-[#F4F2EC]/70 shrink-0" aria-hidden="true" />
              </div>

              {/* Messages body */}
              <div className="p-3.5 min-h-[296px] flex flex-col justify-end gap-2.5 bg-[#E6DFD5]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.id}
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-2.5"
                  >
                    {activeTab.messages.slice(0, visibleCount).map((msg) => {
                      const isBot = msg.sender === 'bot';
                      return (
                        <motion.div
                          key={msg.id}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug shadow-sm ${
                            isBot
                              ? 'self-end bg-[#D9FDD3] text-[#0F2A22] rounded-tr-sm'
                              : 'self-start bg-white text-[#0F2A22] rounded-tl-sm'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#0F2A22]/55 tabular-nums">
                            <span>{msg.time}</span>
                            {isBot ? (
                              <CheckCheck className="w-3.5 h-3.5 text-[#0F2A22]" aria-hidden="true" />
                            ) : (
                              <Check className="w-3 h-3" aria-hidden="true" />
                            )}
                          </div>
                        </motion.div>
                      );
                    })}

                    {!prefersReducedMotion && visibleCount < activeTab.messages.length && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="self-end bg-[#D9FDD3]/85 text-[#0F2A22]/70 rounded-2xl rounded-tr-sm px-3.5 py-2 text-xs font-medium"
                      >
                        Typing reply...
                      </motion.div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <p className="mt-3 text-xs font-medium text-[#F4F2EC]/70 tracking-wide">
            Example chat
          </p>
        </div>
      </div>
    </section>
  );
}
