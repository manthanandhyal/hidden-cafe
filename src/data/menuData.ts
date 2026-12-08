import { MenuCategory, MenuItem } from '../types/menu';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Pizza',
  'Burgers',
  'Coffee',
  'Sandwiches',
  'Fast Food',
  'Shakes',
  'Desserts',
];

export const menuItems: MenuItem[] = [
  // Pizza
  {
    id: 'pizza-margherita',
    name: 'Margherita',
    category: 'Pizza',
    description:
      'Classic stone-baked crust topped with San Marzano tomato sauce, melted mozzarella, and fresh sweet basil.',
    price: 169,
    image: '/images/pizza-margherita.jpg',
    isVeg: true,
    isPopular: true,
    tag: 'Classic',
  },
  {
    id: 'pizza-farmhouse',
    name: 'Farmhouse',
    category: 'Pizza',
    description:
      'Loaded with roasted bell peppers, sweet golden corn, button mushrooms, olives, and rich mozzarella.',
    price: 219,
    image: '/images/pizza-farmhouse.jpg',
    isVeg: true,
    isFeatured: true,
    tag: 'Chef Special',
  },
  {
    id: 'pizza-cheese-burst',
    name: 'Cheese Burst',
    category: 'Pizza',
    description:
      'Double-layered molten cheese inside a crisp golden crust finished with bubbling mozzarella and herbs.',
    price: 249,
    image: '/images/pizza-cheese-burst.jpg',
    isVeg: true,
    isPopular: true,
    tag: 'Bestseller',
  },
  {
    id: 'pizza-paneer-tikka',
    name: 'Paneer Tikka',
    category: 'Pizza',
    description:
      'Smoky tandoori-marinated paneer cubes with red onions, crisp capsicum, and spiced makhani glaze.',
    price: 239,
    image: '/images/pizza-paneer-tikka.jpg',
    isVeg: true,
  },

  // Burgers
  {
    id: 'burger-classic-veg',
    name: 'Classic Veg Burger',
    category: 'Burgers',
    description:
      'Crispy herb-spiced veggie patty with iceberg lettuce, vine tomatoes, and house garlic mayo on a brioche bun.',
    price: 99,
    image: '/images/burger-classic.jpg',
    isVeg: true,
  },
  {
    id: 'burger-cheese',
    name: 'Cheese Burger',
    category: 'Burgers',
    description:
      'Golden vegetable patty layered with double melted cheddar cheese, crunchy pickles, and creamy cafe sauce.',
    price: 129,
    image: '/images/burger-cheese.jpg',
    isVeg: true,
    isFeatured: true,
    tag: 'Fan Favorite',
  },
  {
    id: 'burger-paneer',
    name: 'Paneer Burger',
    category: 'Burgers',
    description:
      'Thick crispy cottage cheese slab glazed with smoky tandoori sauce, crisp onions, and fresh greens.',
    price: 159,
    image: '/images/burger-paneer.jpg',
    isVeg: true,
  },
  {
    id: 'burger-peri-peri',
    name: 'Peri Peri Burger',
    category: 'Burgers',
    description:
      'Fiery peri peri seasoned patty topped with jalapeños, cheese slice, and zesty peri peri mayo.',
    price: 149,
    image: '/images/burger-peri-peri.jpg',
    isVeg: true,
  },

  // Coffee
  {
    id: 'coffee-hot',
    name: 'Hot Coffee',
    category: 'Coffee',
    description:
      'Comforting beaten cafe-style hot coffee brewed strong with frothy steamed milk and subtle cocoa notes.',
    price: 50,
    image: '/images/coffee-hot.jpg',
    isVeg: true,
  },
  {
    id: 'coffee-cappuccino',
    name: 'Cappuccino',
    category: 'Coffee',
    description:
      'Balanced double-shot espresso crowned with velvety microfoam and a light dusting of dark cocoa.',
    price: 110,
    image: '/images/coffee-cappuccino.jpg',
    isVeg: true,
    isFeatured: true,
    tag: 'Signature Brew',
  },
  {
    id: 'coffee-cold',
    name: 'Cold Coffee',
    category: 'Coffee',
    description:
      'Chilled, creamy blended coffee whipped to frothy perfection with subtle caramel sweetness.',
    price: 120,
    image: '/images/coffee-cold.jpg',
    isVeg: true,
    isPopular: true,
    tag: 'Most Ordered',
  },
  {
    id: 'coffee-latte',
    name: 'Cafe Latte',
    category: 'Coffee',
    description:
      'Smooth house-roast espresso poured into silky steamed milk with delicate rosetta art.',
    price: 125,
    image: '/images/coffee-latte.jpg',
    isVeg: true,
  },
  {
    id: 'coffee-mocha',
    name: 'Mocha',
    category: 'Coffee',
    description:
      'Rich dark chocolate melted into freshly pulled espresso and topped with warm steamed milk.',
    price: 139,
    image: '/images/coffee-mocha.jpg',
    isVeg: true,
  },

  // Sandwiches
  {
    id: 'sandwich-veg',
    name: 'Veg Sandwich',
    category: 'Sandwiches',
    description:
      'Fresh cucumber, ripe tomato, crisp lettuce, and house green mint chutney layered in soft bread.',
    price: 79,
    image: '/images/sandwich-veg.jpg',
    isVeg: true,
  },
  {
    id: 'sandwich-cheese',
    name: 'Cheese Sandwich',
    category: 'Sandwiches',
    description:
      'Toasted golden bread stuffed generously with melted mozzarella, cheddar, and Italian oregano.',
    price: 109,
    image: '/images/sandwich-cheese.jpg',
    isVeg: true,
  },
  {
    id: 'sandwich-grilled',
    name: 'Grilled Sandwich',
    category: 'Sandwiches',
    description:
      'Triple-layer cafe club grilled crisp with spiced potato, veggies, melted cheese, and herb butter.',
    price: 139,
    image: '/images/sandwich-grilled.jpg',
    isVeg: true,
  },
  {
    id: 'sandwich-paneer',
    name: 'Paneer Sandwich',
    category: 'Sandwiches',
    description:
      'Char-grilled paneer tikka filling with crunchy bell peppers, melted cheese, and mint mayo.',
    price: 159,
    image: '/images/sandwich-paneer.jpg',
    isVeg: true,
  },

  // Fast Food
  {
    id: 'fastfood-french-fries',
    name: 'French Fries',
    category: 'Fast Food',
    description:
      'Crisp golden hand-cut potato fries lightly tossed with sea salt and served with classic tomato dip.',
    price: 89,
    image: '/images/fastfood-fries.jpg',
    isVeg: true,
  },
  {
    id: 'fastfood-peri-peri-fries',
    name: 'Peri Peri Fries',
    category: 'Fast Food',
    description:
      'Crunchy golden fries dusted generously in tangy peri peri spice mix with creamy garlic dip.',
    price: 109,
    image: '/images/fastfood-peri-fries.jpg',
    isVeg: true,
    isPopular: true,
    tag: 'Crispy Hit',
  },
  {
    id: 'fastfood-maggi',
    name: 'Maggi',
    category: 'Fast Food',
    description:
      'Steaming hot cafe-special masala Maggi simmered with sweet peas, butter, and melted cheese.',
    price: 69,
    image: '/images/fastfood-maggi.jpg',
    isVeg: true,
  },
  {
    id: 'fastfood-momos',
    name: 'Momos',
    category: 'Fast Food',
    description:
      'Delicate steamed vegetable dumplings filled with seasoned cabbage, carrot, and ginger with fiery chutney.',
    price: 119,
    image: '/images/fastfood-momos.jpg',
    isVeg: true,
  },
  {
    id: 'fastfood-garlic-bread',
    name: 'Garlic Bread',
    category: 'Fast Food',
    description:
      'Oven-toasted artisanal baguette slices brushed with roasted garlic butter, parsley, and melted mozzarella.',
    price: 129,
    image: '/images/fastfood-garlic-bread.jpg',
    isVeg: true,
  },

  // Shakes
  {
    id: 'shake-chocolate',
    name: 'Chocolate Shake',
    category: 'Shakes',
    description:
      'Thick Belgian dark chocolate ice cream blended with chilled milk and topped with chocolate curls.',
    price: 149,
    image: '/images/shake-chocolate.jpg',
    isVeg: true,
    isFeatured: true,
    tag: 'Thick & Rich',
  },
  {
    id: 'shake-oreo',
    name: 'Oreo Shake',
    category: 'Shakes',
    description:
      'Creamy vanilla ice cream spun with crushed chocolate Oreo cookies and topped with whipped cream.',
    price: 159,
    image: '/images/shake-oreo.jpg',
    isVeg: true,
  },
  {
    id: 'shake-strawberry',
    name: 'Strawberry Shake',
    category: 'Shakes',
    description:
      'Velvety milkshake blended with real strawberry compote and finished with fresh cream.',
    price: 149,
    image: '/images/shake-strawberry.jpg',
    isVeg: true,
  },
  {
    id: 'shake-vanilla',
    name: 'Vanilla Shake',
    category: 'Shakes',
    description:
      'Classic cold French vanilla bean shake whipped silky smooth with a hint of caramel.',
    price: 129,
    image: '/images/shake-vanilla.jpg',
    isVeg: true,
  },

  // Desserts
  {
    id: 'dessert-brownie',
    name: 'Brownie',
    category: 'Desserts',
    description:
      'Warm fudgy dark chocolate walnut brownie served with a rich, glossy hot chocolate drizzle.',
    price: 119,
    image: '/images/dessert-brownie.jpg',
    isVeg: true,
  },
  {
    id: 'dessert-chocolate-pastry',
    name: 'Chocolate Pastry',
    category: 'Desserts',
    description:
      'Moist layered dark chocolate sponge coated in smooth truffle ganache and cocoa nibs.',
    price: 99,
    image: '/images/dessert-pastry.jpg',
    isVeg: true,
  },
  {
    id: 'dessert-waffles',
    name: 'Waffles',
    category: 'Desserts',
    description:
      'Crisp golden Belgian waffles drizzled with warm chocolate sauce and caramel.',
    price: 179,
    image: '/images/dessert-waffles.jpg',
    isVeg: true,
  },
  {
    id: 'dessert-ice-cream',
    name: 'Ice Cream',
    category: 'Desserts',
    description:
      'Chilled artisanal Madagascar vanilla and Belgian chocolate scoops served with a crisp wafer.',
    price: 45,
    image: '/images/dessert-icecream.jpg',
    isVeg: true,
  },
];
