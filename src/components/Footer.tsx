import { Phone, MapPin, Clock } from 'lucide-react';
import { Logo } from './Logo';
import { PageView } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: PageView) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E6D6C5] bg-[#2C1A12] text-[#FBF7F2]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#D7B899]">
              Good Food. Great Coffee. Hidden Moments. Handcrafted comfort food and freshly brewed coffee made to order.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C68B59]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E6D6C5]">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('home')}
                  className="hover:text-[#FBF7F2] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('menu')}
                  className="hover:text-[#FBF7F2] transition-colors cursor-pointer"
                >
                  Full Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('cart')}
                  className="hover:text-[#FBF7F2] transition-colors cursor-pointer"
                >
                  Your Cart
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C68B59]">
              Contact &amp; Hours
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#E6D6C5]">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#C68B59] shrink-0" />
                <a
                  href="tel:08605875107"
                  className="font-semibold text-[#FBF7F2] hover:text-[#C68B59] transition-colors"
                >
                  086058 75107
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#C68B59] shrink-0" />
                <span>Open Daily: 10:00 AM – 11:00 PM</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#C68B59] shrink-0" />
                <span>Freshly Prepared • Dine-In &amp; Takeaway</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#4A2E20] pt-6 text-xs text-[#BFA58A] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Hidden Cafe. All rights reserved.</p>
          <p>Order Desk: 086058 75107</p>
        </div>
      </div>
    </footer>
  );
}
