import { SITE } from '../data/siteContent';

interface BrandLogoMarkProps {
  className?: string;
  inverted?: boolean;
}

export function BrandLogoMark({ className = 'w-9 h-9', inverted = false }: BrandLogoMarkProps) {
  const bg = inverted ? '#C8F26B' : '#0F2A22';
  const fg = inverted ? '#0F2A22' : '#C8F26B';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill={bg} />
      <path
        d="M10 11.5C10 10.6716 10.6716 10 11.5 10H18.5C22.9183 10 26.5 13.5817 26.5 18C26.5 22.4183 22.9183 26 18.5 26H11.5C10.6716 26 10 25.3284 10 24.5V11.5Z"
        stroke={fg}
        strokeWidth="2.5"
      />
      <path
        d="M15 18H21M21 18L18.5 15.5M21 18L18.5 20.5"
        stroke={fg}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface BrandLogoProps {
  darkSurface?: boolean;
}

export function BrandLogo({ darkSurface = false }: BrandLogoProps) {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F26B] rounded-lg"
    >
      <BrandLogoMark className="w-9 h-9 shrink-0" inverted={darkSurface} />
      <span
        className={`font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 ${
          darkSurface ? 'text-[#F4F2EC]' : 'text-[#0F2A22]'
        }`}
      >
        {SITE.businessName}
      </span>
    </a>
  );
}
