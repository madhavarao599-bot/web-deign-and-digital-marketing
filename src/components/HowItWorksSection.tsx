import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { HOW_IT_WORKS_STEPS } from '../data/siteContent';
import { RevealBlock, RevealHeadline } from './MotionPrimitives';

export function HowItWorksSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 55%'],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="how-it-works" ref={sectionRef} className="py-10 sm:py-14 bg-[#F4F2EC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F2A22] text-[#F4F2EC] rounded-[24px] p-7 sm:p-12 lg:p-14">
          <div className="max-w-2xl mb-12 sm:mb-14">
            <p className="text-sm font-semibold text-[#C8F26B] mb-3">
              How it works
            </p>
            <RevealHeadline
              as="h2"
              text="Three clear steps to get your WhatsApp reply live"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] text-[#F4F2EC]"
            />
          </div>

          <div className="relative">
            {/* Desktop horizontal connecting line */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-7 left-7 right-7 h-[3px] bg-[#183D32] rounded-full overflow-hidden"
            >
              <motion.div
                style={
                  prefersReducedMotion
                    ? { scaleX: 1 }
                    : { scaleX: lineProgress }
                }
                className="w-full h-full bg-[#C8F26B] origin-left will-change-transform"
              />
            </div>

            {/* Mobile vertical connecting line */}
            <div
              aria-hidden="true"
              className="md:hidden absolute top-7 bottom-7 left-7 w-[3px] bg-[#183D32] rounded-full overflow-hidden"
            >
              <motion.div
                style={
                  prefersReducedMotion
                    ? { scaleY: 1 }
                    : { scaleY: lineProgress }
                }
                className="w-full h-full bg-[#C8F26B] origin-top will-change-transform"
              />
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              {HOW_IT_WORKS_STEPS.map((step, index) => (
                <RevealBlock
                  key={step.number}
                  delay={index * 0.1}
                  className="relative pl-18 md:pl-0 md:pt-20"
                >
                  <div className="absolute left-0 top-0 w-14 h-14 rounded-2xl bg-[#C8F26B] text-[#0F2A22] font-[family-name:var(--font-display)] text-lg font-bold flex items-center justify-center shadow-md tabular-nums">
                    {step.number}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F4F2EC] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-base text-[#F4F2EC]/80 leading-relaxed">
                    {step.description}
                  </p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
