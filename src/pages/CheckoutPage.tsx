import { ArrowLeft, CheckCircle2, ShoppingBag } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useCart } from '../context/CartContext';
import { OrderDetails } from '../types/menu';
import { PageView } from '../components/Navbar';
import { VegIndicator } from '../components/VegIndicator';

interface CheckoutPageProps {
  onNavigate: (page: PageView) => void;
  onOrderPlaced: (order: OrderDetails) => void;
}

export function CheckoutPage({ onNavigate, onOrderPlaced }: CheckoutPageProps) {
  const { items, subtotal, tax, total, clearCart } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [error, setError] = useState('');

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 animate-fade-up">
        <div className="flex flex-col items-center rounded-3xl border border-[#E6D6C5] bg-white px-6 py-16 text-center shadow-xs">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3EAE0] text-[#8C5E3C]">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h1 className="mt-5 font-serif text-2xl font-bold text-[#2C1A12]">
            No items to checkout
          </h1>
          <p className="mt-2 text-sm text-[#6E5343]">
            Add some items from our menu before proceeding to checkout.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="mt-6 rounded-full bg-[#2C1A12] px-6 py-3 text-sm font-semibold text-[#FBF7F2] transition hover:bg-[#C68B59] hover:text-[#2C1A12] cursor-pointer"
          >
            Browse Menu
          </button>
        </div>
      </section>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const cleanedMobile = mobileNumber.replace(/\s+/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }

    if (!/^\d{10}$/.test(cleanedMobile)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const order: OrderDetails = {
      orderId: `HC-${randomCode}`,
      customerName: trimmedName,
      mobileNumber: cleanedMobile,
      tableNumber: tableNumber.trim(),
      specialInstructions: specialInstructions.trim(),
      items: [...items],
      subtotal,
      tax,
      total,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    clearCart();
    onOrderPlaced(order);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 animate-fade-up">
      <button
        type="button"
        onClick={() => onNavigate('cart')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C5E3C] hover:text-[#2C1A12] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Cart</span>
      </button>

      <h1 className="mt-2 font-serif text-3xl font-bold text-[#2C1A12]">
        Checkout
      </h1>
      <p className="mt-1 text-sm text-[#6E5343]">
        Complete your details below and we&apos;ll start preparing your order fresh.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-[#E6D6C5] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
        >
          <h2 className="font-serif text-xl font-bold text-[#2C1A12]">
            Guest Details
          </h2>

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
            >
              {error}
            </div>
          )}

          <div className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="customerName"
                className="block text-xs font-semibold uppercase tracking-wider text-[#4A2E20]"
              >
                Customer Name <span className="text-red-600">*</span>
              </label>
              <input
                id="customerName"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g., Aarav Sharma"
                className="mt-2 w-full rounded-xl border border-[#E6D6C5] bg-[#FBF7F2]/60 px-4 py-3 text-sm text-[#2C1A12] placeholder-[#9C8272] transition focus:border-[#C68B59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C68B59]/20"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="mobileNumber"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A2E20]"
                >
                  Mobile Number <span className="text-red-600">*</span>
                </label>
                <input
                  id="mobileNumber"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-2 w-full rounded-xl border border-[#E6D6C5] bg-[#FBF7F2]/60 px-4 py-3 text-sm text-[#2C1A12] placeholder-[#9C8272] transition focus:border-[#C68B59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C68B59]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="tableNumber"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A2E20]"
                >
                  Table Number <span className="text-[#8C6D5A] font-normal">(Optional)</span>
                </label>
                <input
                  id="tableNumber"
                  type="text"
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  placeholder="e.g., Table 4 or Takeaway"
                  className="mt-2 w-full rounded-xl border border-[#E6D6C5] bg-[#FBF7F2]/60 px-4 py-3 text-sm text-[#2C1A12] placeholder-[#9C8272] transition focus:border-[#C68B59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C68B59]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="specialInstructions"
                className="block text-xs font-semibold uppercase tracking-wider text-[#4A2E20]"
              >
                Special Instructions <span className="text-[#8C6D5A] font-normal">(Optional)</span>
              </label>
              <textarea
                id="specialInstructions"
                rows={3}
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="Less spicy, extra cheese, less sugar in coffee..."
                className="mt-2 w-full resize-none rounded-xl border border-[#E6D6C5] bg-[#FBF7F2]/60 px-4 py-3 text-sm text-[#2C1A12] placeholder-[#9C8272] transition focus:border-[#C68B59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C68B59]/20"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#2C1A12] px-6 py-4 text-sm font-semibold text-[#FBF7F2] shadow-md transition hover:bg-[#C68B59] hover:text-[#2C1A12] active:scale-95 cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Place Order • ₹{total}</span>
          </button>
        </form>

        {/* Order Summary */}
        <aside className="rounded-3xl border border-[#E6D6C5] bg-white p-6 shadow-xs lg:col-span-5 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl font-bold text-[#2C1A12]">
            Order Summary
          </h2>

          <ul className="mt-5 divide-y divide-[#F3EAE0] max-h-80 overflow-y-auto pr-1">
            {items.map(({ item, quantity }) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div className="flex items-center gap-2.5 min-w-0">
                  <VegIndicator isVeg={item.isVeg} />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#2C1A12]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#8C6D5A]">
                      {quantity} &times; ₹{item.price}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-semibold text-[#2C1A12]">
                  ₹{item.price * quantity}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t border-[#E6D6C5] pt-4 text-sm">
            <div className="flex justify-between text-[#5C4334]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#2C1A12]">₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-[#5C4334]">
              <span>Cafe GST (5%)</span>
              <span className="font-semibold text-[#2C1A12]">₹{tax}</span>
            </div>
            <div className="flex justify-between border-t border-[#F3EAE0] pt-3 text-base font-bold text-[#2C1A12]">
              <span>Total Payable</span>
              <span className="font-serif text-xl">₹{total}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
