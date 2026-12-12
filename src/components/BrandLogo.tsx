import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 border ${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          } ${isLightText ? 'border-white/15' : 'border-[var(--brand-border)]'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={`لوگوی ${BRAND.persianName}`}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>

        <span className="flex flex-col leading-none text-right">
          <span
            className={`font-extrabold tracking-tight ${
              compact ? 'text-base' : 'text-lg'
            } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
          >
            {BRAND.persianName}
          </span>
          {!compact && (
            <span
              dir="ltr"
              className={`text-[10px] font-semibold tracking-[0.18em] mt-1 ${
                isLightText ? 'text-stone-300' : 'text-[var(--brand-muted)]'
              }`}
            >
              {BRAND.latinName}
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-xl shrink-0 font-bold ${
          compact ? 'w-8 h-8 text-sm' : 'w-9 h-9 text-base'
        } ${
          isLightText
            ? 'bg-white text-[var(--brand-dark)]'
            : 'bg-[var(--brand-dark)] text-white'
        }`}
        aria-hidden="true"
      >
        س
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.18em] mt-1 ${
              isLightText ? 'text-stone-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
