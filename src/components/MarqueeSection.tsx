import { useRef, useState } from 'react';
import {
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '../data/siteContent';

interface MarqueeTrackProps {
  items: string[];
  direction: 1 | -1;
  baseSpeed: number;
  isHovered: boolean;
  variant: 'primary' | 'secondary';
}

function MarqueeTrack({
  items,
  direction,
  baseSpeed,
  isHovered,
  variant,
}: MarqueeTrackProps) {
  const prefersReducedMotion = useReducedMotion();
  const xPercent = useMotionValue(direction === -1 ? 0 : -50);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;
    const speedFactor = isHovered ? 0.25 : 1;
    const step = (baseSpeed * speedFactor * delta) / 1000;
    let next = xPercent.get() + direction * step;

    if (direction === -1 && next <= -50) {
      next += 50;
    } else if (direction === 1 && next >= 0) {
      next -= 50;
    }

    xPercent.set(next);
  });

  // Repeat items enough times so the marquee stays wider than desktop & wraps seamlessly at 50%
  const group = [...items, ...items, ...items];
  const doubled = [...group, ...group];

  if (prefersReducedMotion) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4">
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="inline-flex items-center gap-6">
            <span
              className={
                variant === 'primary'
                  ? 'font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold text-white tracking-tight'
                  : 'font-[family-name:var(--font-sans)] text-xs sm:text-base font-semibold uppercase tracking-[0.18em] text-[#F4F2EC]/60'
              }
            >
              {item}
            </span>
            {idx < items.length - 1 && (
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#C8F26B] shrink-0"
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden w-full">
      <MarqueeSlider xPercent={xPercent}>
        {doubled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0"
          >
            <span
              className={
                variant === 'primary'
                  ? 'font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold text-white tracking-tight whitespace-nowrap'
                  : 'font-[family-name:var(--font-sans)] text-xs sm:text-base font-semibold uppercase tracking-[0.18em] text-[#F4F2EC]/60 whitespace-nowrap'
              }
            >
              {item}
            </span>
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#C8F26B] shrink-0"
            />
          </div>
        ))}
      </MarqueeSlider>
    </div>
  );
}

function MarqueeSlider({
  xPercent,
  children,
}: {
  xPercent: ReturnType<typeof useMotionValue<number>>;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useAnimationFrame(() => {
    if (ref.current) {
      ref.current.style.transform = `translate3d(${xPercent.get()}%, 0, 0)`;
    }
  });

  return (
    <div ref={ref} className="flex w-max items-center will-change-transform">
      {children}
    </div>
  );
}

export function MarqueeSection() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      aria-label="What we set up"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-[#081914] border-y border-[#183D32] py-8 sm:py-10 overflow-hidden select-none"
    >
      <div className="flex flex-col gap-5 sm:gap-6">
        <MarqueeTrack
          items={MARQUEE_ROW_ONE}
          direction={-1}
          baseSpeed={2.6}
          isHovered={isHovered}
          variant="primary"
        />
        <MarqueeTrack
          items={MARQUEE_ROW_TWO}
          direction={1}
          baseSpeed={2.1}
          isHovered={isHovered}
          variant="secondary"
        />
      </div>
    </section>
  );
}
