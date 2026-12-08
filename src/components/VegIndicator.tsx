interface VegIndicatorProps {
  isVeg?: boolean;
  size?: 'sm' | 'md';
}

export function VegIndicator({ isVeg = true, size = 'sm' }: VegIndicatorProps) {
  const boxSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const dotSize = size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5';
  const borderColor = isVeg ? 'border-emerald-700' : 'border-red-700';
  const dotColor = isVeg ? 'bg-emerald-700' : 'bg-red-700';

  return (
    <span
      title={isVeg ? 'Pure Veg' : 'Non-Veg'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center rounded-[3px] border-[1.5px] ${borderColor} bg-white/95 shrink-0 ${boxSize}`}
    >
      <span className={`rounded-full ${dotColor} ${dotSize}`} />
    </span>
  );
}
