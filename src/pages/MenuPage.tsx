import { Search, X, UtensilsCrossed } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MENU_CATEGORIES, menuItems } from '../data/menuData';
import { MenuCategory } from '../types/menu';
import { MenuCard } from '../components/MenuCard';

interface MenuPageProps {
  selectedCategory: MenuCategory | 'All';
  onSelectCategory: (category: MenuCategory | 'All') => void;
}

export function MenuPage({ selectedCategory, onSelectCategory }: MenuPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const categories: Array<MenuCategory | 'All'> = ['All', ...MENU_CATEGORIES];

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col gap-6 border-b border-[#E6D6C5] pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A66E3E]">
            Freshly Crafted • Pure Veg
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-bold text-[#2C1A12] sm:text-4xl">
            Our Cafe Menu
          </h1>
          <p className="mt-2 text-sm text-[#6E5343] sm:text-base">
            From oven-baked pizzas and crispy burgers to specialty brews and creamy shakes.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6D5A]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pizza, coffee, fries..."
            aria-label="Search food items"
            className="w-full rounded-full border border-[#E6D6C5] bg-white py-2.5 pl-10 pr-10 text-sm text-[#2C1A12] placeholder-[#9C8272] shadow-xs transition focus:border-[#C68B59] focus:outline-none focus:ring-2 focus:ring-[#C68B59]/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#8C6D5A] hover:bg-[#F3EAE0] hover:text-[#2C1A12] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-[#2C1A12] text-[#FBF7F2] shadow-sm'
                  : 'border border-[#E6D6C5] bg-white text-[#4A2E20] hover:border-[#C68B59] hover:bg-[#F3EAE0]/70'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="mt-4 flex items-center justify-between text-xs text-[#7D6150]">
        <span>
          Showing <strong className="text-[#2C1A12]">{filteredItems.length}</strong>{' '}
          {filteredItems.length === 1 ? 'dish' : 'dishes'}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </span>
      </div>

      {/* Menu Grid */}
      {filteredItems.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#D7B899] bg-[#F3EAE0]/40 px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E6D6C5] text-[#4A2E20]">
            <UtensilsCrossed className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-serif text-xl font-bold text-[#2C1A12]">
            No dishes match &ldquo;{searchQuery}&rdquo;
          </h2>
          <p className="mt-1.5 text-sm text-[#6E5343]">
            Try searching for another item or browse all cafe categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onSelectCategory('All');
            }}
            className="mt-5 rounded-full bg-[#2C1A12] px-5 py-2.5 text-xs font-semibold text-[#FBF7F2] transition hover:bg-[#C68B59] hover:text-[#2C1A12] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
