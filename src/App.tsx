import { useState } from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import { Navbar, PageView } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { MenuCategory, OrderDetails } from './types/menu';

function AppShell() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>('All');
  const [lastOrder, setLastOrder] = useState<OrderDetails | null>(null);
  const { totalItems, total } = useCart();

  const handleNavigate = (page: PageView, category?: MenuCategory | 'All') => {
    if (category) {
      setSelectedCategory(category);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderPlaced = (order: OrderDetails) => {
    setLastOrder(order);
    setCurrentPage('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showFloatingCart =
    totalItems > 0 && (currentPage === 'home' || currentPage === 'menu');

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF7F2] text-[#2C1A12]">
      <Navbar currentPage={currentPage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'menu' && (
          <MenuPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )}
        {currentPage === 'cart' && (
          <CartPage onNavigate={(page) => handleNavigate(page)} />
        )}
        {currentPage === 'checkout' && (
          <CheckoutPage
            onNavigate={(page) => handleNavigate(page)}
            onOrderPlaced={handleOrderPlaced}
          />
        )}
        {currentPage === 'confirmation' && (
          <ConfirmationPage
            order={lastOrder}
            onNavigate={(page) => handleNavigate(page)}
          />
        )}
      </main>

      {/* Mobile Floating Cart Bar */}
      {showFloatingCart && (
        <div className="fixed bottom-4 left-4 right-4 z-30 md:hidden animate-fade-up">
          <button
            type="button"
            onClick={() => handleNavigate('cart')}
            className="flex w-full items-center justify-between rounded-2xl bg-[#2C1A12] px-5 py-3.5 text-[#FBF7F2] shadow-[0_12px_30px_rgba(44,26,18,0.35)] transition active:scale-[0.99] cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C68B59] text-[#2C1A12]">
                <ShoppingBag className="h-4 w-4" />
              </div>
              <div className="text-left">
                <p className="text-xs font-medium text-[#D7B899]">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'} added
                </p>
                <p className="text-sm font-bold">₹{total} incl. taxes</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#E6C7A8]">
              <span>View Cart</span>
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      )}

      <Footer onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}
