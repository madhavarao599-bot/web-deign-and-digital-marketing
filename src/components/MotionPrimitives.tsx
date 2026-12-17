import { ReactNode, useEffect, useRef, useState } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SITE } from '../data/siteContent';

interface RevealHeadlineProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function RevealHeadline({ text, as = 'h2', className = '' }: RevealHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    const Tag = as;
    return <Tag className={`text-balance ${className}`}>{text}</Tag>;
  }

  const MotionTag = as === 'h1' ? motion.h1 : as === 'h3' ? motion.h3 : motion.h2;

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045,
          },
        },
      }}
      className={`text-balance ${className}`}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: 24, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealBlock({ children, delay = 0, className = '' }: RevealBlockProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface CallToActionButtonProps {
  label?: string;
  className?: string;
  size?: 'md' | 'lg';
}

export function CallToActionButton({
  label = 'Book a free audit call',
  className = '',
  size = 'lg',
}: CallToActionButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const sizeClasses =
    size === 'md' ? 'px-5 py-2.5 text-sm' : 'px-7 py-4 text-base';

  return (
    <motion.a
      href={SITE.bookingHref}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C8F26B] text-[#0F2A22] font-semibold whitespace-nowrap shrink-0 shadow-sm hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C8F26B] transition-[filter] cursor-pointer ${sizeClasses} ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
    </motion.a>
  );
}

interface AnimatedCurrencyProps {
  value: number;
  className?: string;
}

export function AnimatedCurrency({ value, className = '' }: AnimatedCurrencyProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    if (prefersReducedMotion) {
      currentRef.current = value;
      setDisplayValue(value);
      return;
    }

    const controls = animate(currentRef.current, value, {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        currentRef.current = rounded;
        setDisplayValue(rounded);
      },
    });

    return () => controls.stop();
  }, [value, prefersReducedMotion]);

  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(displayValue);

  return <span className={`tabular-nums ${className}`}>{formatted}</span>;
}
