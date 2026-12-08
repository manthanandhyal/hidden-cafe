import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { VegIndicator } from '../components/VegIndicator';
import { PageView } from '../components/Navbar';

interface CartPageProps {
  onNavigate: (page: PageView) => void;
}

export function CartPage({ onNavigate }: CartPageProps) {
  const {
    items,
    totalItems,
    subtotal,
    tax,
    total,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 animate-fade-up">
        <div className="flex flex-col items-center rounded-3xl border border-[#E6D6C5] bg-white px-6 py-16 text-center shadow-xs">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3EAE0] text-[#8C5E3C]">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h1 className="mt-5 font-serif text-2xl font-bold text-[#2C1A12] sm:text-3xl">
            Your cart is empty
          </h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#6E5343]">
            Looks like you haven&apos;t added any treats yet. Explore our fresh pizzas, burgers, brewed coffees, and desserts.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#2C1A12] px-7 py-3 text-sm font-semibold text-[#FBF7F2] shadow-sm transition hover:bg-[#C68B59] hover:text-[#2C1A12] cursor-pointer"
          >
            <span>Explore Menu</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6D6C5] pb-6">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C5E3C] hover:text-[#2C1A12] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Continue Ordering</span>
          </button>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#2C1A12]">
            Your Cart ({totalItems} {totalItems === 1 ? 'item' : 'items'})
          </h1>
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-semibold text-red-700 hover:text-red-800 hover:underline cursor-pointer"
        >
          Clear Cart
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Cart Items List */}
        <div className="space-y-4 lg:col-span-8">
          {items.map(({ item, quantity }) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-[#E6D6C5] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 shrink-0 rounded-xl object-cover bg-[#F3EAE0]"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <VegIndicator isVeg={item.isVeg} />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A66E3E]">
                      {item.category}
                    </span>
                  </div>
                  <h2 className="mt-1 font-serif text-lg font-semibold text-[#2C1A12]">
                    {item.name}
                  </h2>
                  <p className="text-sm font-medium text-[#6E5343]">
                    ₹{item.price} each
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[#F3EAE0] pt-3 sm:border-t-0 sm:pt-0">
                <div className="inline-flex items-center gap-1 rounded-full border border-[#E6D6C5] bg-[#FBF7F2] p-1">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, quantity - 1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3EAE0] text-[#2C1A12] transition hover:bg-[#C68B59] hover:text-white cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-bold text-[#2C1A12]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, quantity + 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2C1A12] text-[#FBF7F2] transition hover:bg-[#C68B59] hover:text-[#2C1A12] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <span className="min-w-16 text-right font-sans text-base font-bold text-[#2C1A12]">
                    ₹{item.price * quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="rounded-full p-2 text-[#8C6D5A] transition hover:bg-red-50 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <aside className="rounded-3xl border border-[#E6D6C5] bg-white p-6 shadow-sm lg:col-span-4 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl font-bold text-[#2C1A12]">
            Bill Summary
          </h2>

          <div className="mt-5 space-y-3 border-b border-[#E6D6C5] pb-4 text-sm">
            <div className="flex items-center justify-between text-[#5C4334]">
              <span>Item Subtotal</span>
              <span className="font-semibold text-[#2C1A12]">₹{subtotal}</span>
            </div>
            <div className="flex items-center justify-between text-[#5C4334]">
              <span>Cafe GST (5%)</span>
              <span className="font-semibold text-[#2C1A12]">₹{tax}</span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-base font-bold text-[#2C1A12]">Total</span>
            <span className="font-serif text-2xl font-bold text-[#2C1A12]">
              ₹{total}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('checkout')}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#2C1A12] px-6 py-3.5 text-sm font-semibold text-[#FBF7F2] shadow-md transition hover:bg-[#C68B59] hover:text-[#2C1A12] active:scale-95 cursor-pointer"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </aside>
      </div>
    </section>
  );
}
