import { motion, useReducedMotion } from 'motion/react';
import { BrandLogo } from './BrandLogo';
import { SITE } from '../data/siteContent';

const NAV_LINKS = [
  { href: '#what-changes', label: 'What changes' },
  { href: '#builds', label: 'Builds' },
  { href: '#calculator', label: 'Your numbers' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#faq', label: 'Questions' },
];

export function Header() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-40 bg-[#0F2A22]/95 backdrop-blur-md border-b border-[#183D32]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
        <BrandLogo darkSurface />

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#F4F2EC]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F4F2EC] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#C8F26B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F26B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <motion.a
            href={SITE.bookingHref}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-full bg-[#C8F26B] text-[#0F2A22] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 hover:brightness-95 transition-[filter] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F26B]"
          >
            Free audit call
          </motion.a>
        </div>
      </div>
    </header>
  );
}
