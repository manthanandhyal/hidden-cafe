import { ShoppingBag, Menu as MenuIcon, X, Phone } from 'lucide-react';
import { useState } from 'react';
import { Logo } from './Logo';
import { useCart } from '../context/CartContext';

export type PageView = 'home' | 'menu' | 'cart' | 'checkout' | 'confirmation';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageView) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors duration-200 cursor-pointer ${
      active
        ? 'text-[#C68B59] font-semibold'
        : 'text-[#4A2E20] hover:text-[#C68B59]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6D6C5]/80 bg-[#FBF7F2]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer text-left focus:outline-none"
          aria-label="Go to Hidden Cafe homepage"
        >
          <Logo />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={navLinkClass(currentPage === 'home')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('menu')}
            className={navLinkClass(currentPage === 'menu')}
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => handleNav('cart')}
            className={navLinkClass(currentPage === 'cart')}
          >
            Cart
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="tel:08605875107"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-[#E6D6C5] bg-[#F3EAE0]/70 px-3.5 py-1.5 text-xs font-medium text-[#4A2E20] transition hover:border-[#C68B59] hover:text-[#2C1A12]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C68B59]" />
            <span>086058 75107</span>
          </a>

          <button
            type="button"
            onClick={() => handleNav('cart')}
            aria-label={`Shopping cart with ${totalItems} items`}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#2C1A12] px-4 py-2 text-sm font-medium text-[#FBF7F2] shadow-sm transition-all duration-200 hover:bg-[#4A2E20] active:scale-95 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#E6C7A8]" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-bold transition-transform ${
                totalItems > 0
                  ? 'bg-[#C68B59] text-[#2C1A12]'
                  : 'bg-[#4A2E20] text-[#E6D6C5]'
              }`}
            >
              {totalItems}
            </span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-xl border border-[#E6D6C5] p-2 text-[#2C1A12] hover:bg-[#F3EAE0] cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E6D6C5] bg-[#FBF7F2] px-4 py-4 md:hidden animate-fade-up">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
                currentPage === 'home'
                  ? 'bg-[#F3EAE0] text-[#2C1A12] font-semibold'
                  : 'text-[#4A2E20] hover:bg-[#F3EAE0]/60'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('menu')}
              className={`rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
                currentPage === 'menu'
                  ? 'bg-[#F3EAE0] text-[#2C1A12] font-semibold'
                  : 'text-[#4A2E20] hover:bg-[#F3EAE0]/60'
              }`}
            >
              Explore Menu
            </button>
            <button
              type="button"
              onClick={() => handleNav('cart')}
              className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
                currentPage === 'cart'
                  ? 'bg-[#F3EAE0] text-[#2C1A12] font-semibold'
                  : 'text-[#4A2E20] hover:bg-[#F3EAE0]/60'
              }`}
            >
              <span>Shopping Cart</span>
              <span className="rounded-full bg-[#C68B59]/20 px-2 py-0.5 text-xs font-semibold text-[#2C1A12]">
                {totalItems}
              </span>
            </button>
            <a
              href="tel:08605875107"
              className="mt-1 flex items-center gap-2 rounded-xl border border-[#E6D6C5] bg-[#F3EAE0]/50 px-4 py-2.5 text-sm font-medium text-[#4A2E20]"
            >
              <Phone className="h-4 w-4 text-[#C68B59]" />
              <span>Call: 086058 75107</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
