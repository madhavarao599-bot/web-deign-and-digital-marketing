import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { SAMPLE_BUILDS, SampleBuildItem } from '../data/siteContent';
import { RevealBlock, RevealHeadline } from './MotionPrimitives';

function SampleBuildRow({
  item,
  reverse,
}: {
  item: SampleBuildItem;
  reverse: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      {/* Photo Column */}
      <div
        className={`lg:col-span-6 ${
          reverse ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="relative rounded-[24px] overflow-hidden bg-[#183D32] aspect-[3/2]">
          {!imgError ? (
            <motion.img
              src={item.image}
              alt={item.alt}
              width={900}
              height={600}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              style={prefersReducedMotion ? undefined : { y: parallaxY, scale: 1.07 }}
              className="w-full h-full object-cover will-change-transform"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8 text-[#F4F2EC]/80 text-sm">
              {item.alt}
            </div>
          )}

          {/* Soft wipe reveal curtain (compositor transform only) */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '0%' }}
              whileInView={{ x: '102%' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-0 bg-[#0F2A22]"
            />
          )}

          {/* Overlapping phone notification bubble on corner */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-[290px] rounded-2xl bg-[#0F2A22]/95 text-[#F4F2EC] px-4 py-3 border border-[#245547] shadow-lg backdrop-blur-sm"
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 w-6 h-6 rounded-full bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#C8F26B] leading-tight">
                  {item.notificationTitle}
                </p>
                <p className="text-xs text-[#F4F2EC]/90 leading-snug mt-0.5">
                  {item.notificationText}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Text Column */}
      <RevealBlock
        className={`lg:col-span-6 ${
          reverse ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <p className="text-sm font-semibold text-[#0F2A22]/70 mb-2">
          Sample build
        </p>

        <h3 className="text-2xl sm:text-3xl font-bold text-[#0F2A22] leading-tight mb-6">
          {item.title}
        </h3>

        <div className="space-y-5">
          <div className="bg-white rounded-[24px] p-6 border border-[#0F2A22]/8">
            <h4 className="text-base font-bold text-[#0F2A22] mb-1.5">
              What you get
            </h4>
            <p className="text-base text-[#0F2A22]/75 leading-relaxed">
              {item.whatYouGet}
            </p>
          </div>

          <div className="bg-white rounded-[24px] p-6 border border-[#0F2A22]/8">
            <h4 className="text-base font-bold text-[#0F2A22] mb-1.5">
              What changes for you
            </h4>
            <p className="text-base text-[#0F2A22]/75 leading-relaxed">
              {item.whatChanges}
            </p>
          </div>
        </div>
      </RevealBlock>
    </div>
  );
}

export function SampleBuildsSection() {
  return (
    <section id="builds" className="py-16 sm:py-24 bg-[#F4F2EC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <p className="text-sm font-semibold text-[#0F2A22]/70 mb-3">
            Built for your workflow
          </p>
          <RevealHeadline
            as="h2"
            text="See what runs behind your WhatsApp"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] text-[#0F2A22]"
          />
        </div>

        <div className="space-y-16 sm:space-y-24">
          {SAMPLE_BUILDS.map((item, idx) => (
            <SampleBuildRow key={item.id} item={item} reverse={idx % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
