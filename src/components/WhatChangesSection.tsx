import { motion, useReducedMotion } from 'motion/react';
import { CalendarCheck2, ClipboardCheck, MessageSquareReply } from 'lucide-react';
import { WHAT_CHANGES_CARDS } from '../data/siteContent';
import { RevealBlock, RevealHeadline } from './MotionPrimitives';

const ICON_MAP = {
  reply: MessageSquareReply,
  brief: ClipboardCheck,
  calendar: CalendarCheck2,
};

export function WhatChangesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="what-changes" className="py-16 sm:py-24 bg-[#F4F2EC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-sm font-semibold text-[#0F2A22]/70 mb-3">
            What changes for you
          </p>
          <RevealHeadline
            as="h2"
            text="Your WhatsApp handles the first reply so your studio stays on client work"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] text-[#0F2A22]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHAT_CHANGES_CARDS.map((card, index) => {
            const Icon = ICON_MAP[card.icon];
            return (
              <RevealBlock key={card.id} delay={index * 0.08}>
                <motion.article
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-white rounded-[24px] p-7 sm:p-8 border border-[#0F2A22]/8 shadow-sm flex flex-col"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center mb-6 shrink-0">
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#0F2A22] leading-snug mb-3">
                    {card.heading}
                  </h3>

                  <p className="text-base text-[#0F2A22]/75 leading-relaxed">
                    {card.description}
                  </p>
                </motion.article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
