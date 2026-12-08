import { ArrowRight, Sparkles, Flame, Phone, Coffee } from 'lucide-react';
import { menuItems } from '../data/menuData';
import { MenuCard } from '../components/MenuCard';
import { PageView } from '../components/Navbar';
import { MenuCategory } from '../types/menu';

interface HomePageProps {
  onNavigate: (page: PageView, category?: MenuCategory | 'All') => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredDishes = menuItems.filter((item) => item.isFeatured).slice(0, 4);
  const popularItems = menuItems.filter((item) => item.isPopular).slice(0, 4);

  return (
    <div className="animate-fade-up">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E6D6C5] bg-gradient-to-br from-[#FBF7F2] via-[#F6EFE6] to-[#EDE0D1]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C68B59]/40 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8C5E3C] shadow-xs">
              <Coffee className="h-3.5 w-3.5 text-[#C68B59]" />
              <span>Welcome to Hidden Cafe</span>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#2C1A12] sm:text-5xl lg:text-[3.4rem]">
              Good Food. Great Coffee.{' '}
              <span className="italic text-[#A66E3E]">Hidden Moments.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C4334] sm:text-lg">
              Step away from the rush into warm aromas of freshly ground beans, stone-baked pizzas, loaded burgers, and handcrafted shakes made to order.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('menu', 'All')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#2C1A12] px-7 py-3.5 text-sm font-semibold text-[#FBF7F2] shadow-md transition-all duration-200 hover:bg-[#C68B59] hover:text-[#2C1A12] active:scale-95 cursor-pointer"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href="tel:08605875107"
                className="inline-flex items-center gap-2 rounded-full border border-[#C68B59]/50 bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#2C1A12] transition hover:border-[#2C1A12] hover:bg-white"
              >
                <Phone className="h-4 w-4 text-[#C68B59]" />
                <span>086058 75107</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E6D6C5] pt-6 text-xs font-medium text-[#6E5343] sm:text-sm">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-700" />
                <span>100% Pure Veg Kitchen</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#C68B59]" />
                <span>Freshly Brewed Coffee</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#4A2E20]" />
                <span>Dine-In &amp; Takeaway</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="overflow-hidden rounded-3xl border border-[#E6D6C5] bg-[#F3EAE0] shadow-[0_24px_50px_rgba(44,26,18,0.14)]">
                <img
                  src="/images/hero-cafe.jpg"
                  alt="Hidden Cafe artisanal coffee and wood-fired pizza spread"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0">
                <div className="rounded-2xl border border-[#E6D6C5] bg-white/95 p-3.5 shadow-lg backdrop-blur-md">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A66E3E]">
                    Signature Craft
                  </p>
                  <p className="mt-0.5 font-serif text-sm font-bold text-[#2C1A12]">
                    30+ Fresh Cafe Dishes
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E6D6C5] bg-[#2C1A12]/95 p-3.5 text-[#FBF7F2] shadow-lg backdrop-blur-md">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C68B59]">
                    Pocket Friendly
                  </p>
                  <p className="mt-0.5 font-serif text-sm font-bold">
                    Starting at just ₹40
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A66E3E]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Chef&apos;s Selection</span>
            </div>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#2C1A12] sm:text-3xl">
              Featured Dishes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu', 'All')}
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#8C5E3C] transition hover:text-[#2C1A12] cursor-pointer sm:self-auto"
          >
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDishes.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Popular Items */}
      <section className="border-t border-[#E6D6C5]/80 bg-[#F3EAE0]/55">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A66E3E]">
                <Flame className="h-3.5 w-3.5" />
                <span>Guest Favorites</span>
              </div>
              <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#2C1A12] sm:text-3xl">
                Popular Items
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu', 'All')}
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#8C5E3C] transition hover:text-[#2C1A12] cursor-pointer sm:self-auto"
            >
              <span>Order Now</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
