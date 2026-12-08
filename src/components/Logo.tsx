import { Coffee } from 'lucide-react';

interface LogoProps {
  variant?: 'dark' | 'light';
}

export function Logo({ variant = 'dark' }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-300 ${
          isLight
            ? 'border-[#C68B59]/40 bg-[#C68B59]/20 text-[#E6C7A8]'
            : 'border-[#C68B59]/30 bg-[#2C1A12] text-[#FBF7F2] shadow-sm'
        }`}
      >
        <Coffee className="h-5 w-5 stroke-[2]" />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg sm:text-xl font-bold tracking-tight ${
            isLight ? 'text-[#FBF7F2]' : 'text-[#2C1A12]'
          }`}
        >
          HIDDEN CAFE
        </span>
        <span
          className={`text-[10px] font-medium uppercase tracking-[0.2em] mt-0.5 ${
            isLight ? 'text-[#D7B899]' : 'text-[#8C5E3C]'
          }`}
        >
          Artisan Kitchen &amp; Roastery
        </span>
      </div>
    </div>
  );
}
