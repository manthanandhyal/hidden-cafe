import { MessageCircle, Clock, Phone, Utensils, ArrowLeft, Trash2 } from 'lucide-react';
import { OrderDetails } from '../types/menu';
import { PageView } from '../components/Navbar';
import { VegIndicator } from '../components/VegIndicator';
import { useCart } from '../context/CartContext';

interface ConfirmationPageProps {
  order: OrderDetails | null;
  onNavigate: (page: PageView) => void;
}

export function ConfirmationPage({ order, onNavigate }: ConfirmationPageProps) {
  const { items, clearCart } = useCart();
  if (!order) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 text-center animate-fade-up">
        <div className="rounded-3xl border border-[#E6D6C5] bg-white p-8 shadow-xs">
          <h1 className="font-serif text-2xl font-bold text-[#2C1A12]">
            No active order found
          </h1>
          <p className="mt-2 text-sm text-[#6E5343]">
            Browse our menu to place a fresh order at Hidden Cafe.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="mt-6 rounded-full bg-[#2C1A12] px-6 py-3 text-sm font-semibold text-[#FBF7F2] hover:bg-[#C68B59] hover:text-[#2C1A12] cursor-pointer"
          >
            Explore Menu
          </button>
        </div>
      </section>
    );
  }

  const handleClearAndStartNew = () => {
    clearCart();
    onNavigate('menu');
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-up">
      <div className="overflow-hidden rounded-3xl border border-[#E6D6C5] bg-white shadow-[0_14px_40px_rgba(44,26,18,0.08)]">
        {/* Top Banner */}
        <div className="bg-[#2C1A12] px-6 py-8 text-center text-[#FBF7F2] sm:px-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C68B59]/20">
            <MessageCircle className="h-8 w-8 text-[#4ADE80]" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C68B59]">
            WhatsApp Order Ready
          </p>
          <h1 className="mt-1.5 font-serif text-2xl font-bold sm:text-3xl">
            Almost Done, {order.customerName}!
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#F3EAE0]">
            Your order details are ready in WhatsApp. Please press Send to confirm your order with Hidden Cafe.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-[#4A2E20] bg-[#3B2318] px-5 py-3 text-sm">
              <span className="text-[#D7B899]">Order ID:</span>
              <span className="font-mono text-base font-bold tracking-wider text-[#FBF7F2]">
                {order.orderId}
              </span>
            </div>

            <a
              href={order.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#C68B59] px-6 py-3 text-sm font-bold text-[#2C1A12] shadow-sm transition hover:bg-[#D79F6E]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Open WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8">
          <div className="grid gap-4 rounded-2xl bg-[#FBF7F2] p-4 sm:grid-cols-3 text-sm">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8C6D5A]">
                Mobile
              </span>
              <p className="mt-0.5 font-semibold text-[#2C1A12]">
                {order.mobileNumber}
              </p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8C6D5A]">
                Table / Pickup
              </span>
              <p className="mt-0.5 font-semibold text-[#2C1A12]">
                {order.tableNumber || 'Pickup'}
              </p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8C6D5A]">
                Est. Prep Time
              </span>
              <p className="mt-0.5 flex items-center gap-1.5 font-semibold text-[#2C1A12]">
                <Clock className="h-3.5 w-3.5 text-[#C68B59]" />
                <span>15–20 mins</span>
              </p>
            </div>
          </div>

          {order.specialInstructions && (
            <div className="mt-4 rounded-xl border border-[#E6D6C5] bg-[#F3EAE0]/40 px-4 py-3 text-sm">
              <span className="font-semibold text-[#4A2E20]">Special Instructions: </span>
              <span className="text-[#6E5343]">{order.specialInstructions}</span>
            </div>
          )}

          {/* Items */}
          <div className="mt-6">
            <h2 className="font-serif text-lg font-bold text-[#2C1A12]">
              Order Summary
            </h2>
            <ul className="mt-3 divide-y divide-[#F3EAE0]">
              {order.items.map(({ item, quantity }) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between py-2.5 text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <VegIndicator isVeg={item.isVeg} />
                    <span className="font-medium text-[#2C1A12]">
                      {item.name}
                    </span>
                    <span className="text-xs text-[#8C6D5A]">
                      &times; {quantity}
                    </span>
                  </div>
                  <span className="font-semibold text-[#2C1A12]">
                    ₹{item.price * quantity}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[#E6D6C5] pt-4 text-sm">
              <div className="flex justify-between text-[#5C4334]">
                <span>Subtotal</span>
                <span>₹{order.subtotal}</span>
              </div>
              <div className="flex justify-between text-[#5C4334]">
                <span>GST (5%)</span>
                <span>₹{order.tax}</span>
              </div>
              <div className="flex justify-between pt-2 text-base font-bold text-[#2C1A12]">
                <span>Total Amount</span>
                <span className="font-serif text-xl">₹{order.total}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#E6D6C5] pt-6">
            <a
              href="tel:08605875107"
              className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#8C5E3C] hover:text-[#2C1A12]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Need help? Call 086058 75107</span>
            </a>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('checkout')}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6D6C5] px-5 py-2.5 text-xs font-semibold text-[#2C1A12] transition hover:bg-[#F3EAE0] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Checkout</span>
              </button>

              {items.length > 0 ? (
                <button
                  type="button"
                  onClick={handleClearAndStartNew}
                  className="inline-flex items-center gap-2 rounded-full bg-[#2C1A12] px-6 py-2.5 text-xs font-semibold text-[#FBF7F2] transition hover:bg-[#C68B59] hover:text-[#2C1A12] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Done &amp; Clear Cart</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#2C1A12] px-6 py-2.5 text-xs font-semibold text-[#FBF7F2] transition hover:bg-[#C68B59] hover:text-[#2C1A12] cursor-pointer"
                >
                  <Utensils className="h-3.5 w-3.5" />
                  <span>Order More</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
