import { Plus, Minus } from 'lucide-react';
import { MenuItem } from '../types/menu';
import { useCart } from '../context/CartContext';
import { VegIndicator } from './VegIndicator';

interface MenuCardProps {
  item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  const { addToCart, updateQuantity, getItemQuantity } = useCart();
  const quantity = getItemQuantity(item.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6D6C5]/90 bg-white shadow-[0_2px_14px_rgba(44,26,18,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(44,26,18,0.09)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EAE0]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12]/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <VegIndicator isVeg={item.isVeg} />
          {item.tag && (
            <span className="rounded-full bg-[#2C1A12]/85 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-[#FBF7F2] backdrop-blur-sm">
              {item.tag}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A66E3E]">
              {item.category}
            </span>
            <h3 className="mt-0.5 font-serif text-lg font-semibold leading-snug text-[#2C1A12]">
              {item.name}
            </h3>
          </div>
          <span className="shrink-0 font-sans text-base font-bold text-[#2C1A12]">
            ₹{item.price}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6E5343] line-clamp-2">
          {item.description}
        </p>

        <div className="mt-4 pt-3 border-t border-[#F3EAE0] flex items-center justify-between">
          <span className="text-xs font-medium text-[#8C6D5A]">
            Freshly prepared
          </span>

          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => addToCart(item)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2C1A12] px-4 py-2 text-xs font-semibold text-[#FBF7F2] shadow-sm transition-all duration-200 hover:bg-[#C68B59] hover:text-[#2C1A12] active:scale-95 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add to Cart</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1 rounded-full border border-[#C68B59] bg-[#FBF7F2] p-1 shadow-sm">
              <button
                type="button"
                onClick={() => updateQuantity(item.id, quantity - 1)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3EAE0] text-[#2C1A12] transition hover:bg-[#C68B59] hover:text-white cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-6 text-center text-xs font-bold text-[#2C1A12]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(item.id, quantity + 1)}
                aria-label={`Increase quantity of ${item.name}`}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2C1A12] text-[#FBF7F2] transition hover:bg-[#C68B59] hover:text-[#2C1A12] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
