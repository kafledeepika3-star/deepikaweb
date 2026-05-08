export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  tags?: string[];
  featured?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const categories: MenuCategory[] = [
  {
    id: "coffee",
    name: "Coffee",
    description: "Handcrafted espresso drinks and specialty brews",
    icon: "coffee",
  },
  {
    id: "tea",
    name: "Tea & More",
    description: "Premium loose-leaf teas and refreshing alternatives",
    icon: "leaf",
  },
  {
    id: "pastries",
    name: "Pastries",
    description: "Freshly baked goods made daily",
    icon: "croissant",
  },
  {
    id: "breakfast",
    name: "Breakfast",
    description: "Start your day with our wholesome options",
    icon: "sunrise",
  },
  {
    id: "lunch",
    name: "Lunch",
    description: "Satisfying sandwiches and bowls",
    icon: "utensils",
  },
];

export const menuItems: MenuItem[] = [
  // Coffee
  {
    id: "1",
    name: "Classic Espresso",
    description: "Rich, full-bodied shot of our signature blend",
    price: 3.5,
    category: "coffee",
    tags: ["signature"],
  },
  {
    id: "2",
    name: "Café Latte",
    description: "Smooth espresso with steamed milk and a light foam",
    price: 5.0,
    category: "coffee",
    featured: true,
  },
  {
    id: "3",
    name: "Cappuccino",
    description: "Equal parts espresso, steamed milk, and velvety foam",
    price: 4.75,
    category: "coffee",
  },
  {
    id: "4",
    name: "Caramel Macchiato",
    description: "Vanilla-infused latte with caramel drizzle",
    price: 5.5,
    category: "coffee",
    featured: true,
  },
  {
    id: "5",
    name: "Cold Brew",
    description: "Slow-steeped for 20 hours, smooth and refreshing",
    price: 4.5,
    category: "coffee",
    tags: ["iced"],
  },
  {
    id: "6",
    name: "Mocha",
    description: "Espresso with rich chocolate and steamed milk",
    price: 5.25,
    category: "coffee",
  },

  // Tea
  {
    id: "7",
    name: "Matcha Latte",
    description: "Ceremonial grade matcha with oat milk",
    price: 5.5,
    category: "tea",
    featured: true,
  },
  {
    id: "8",
    name: "Earl Grey",
    description: "Classic bergamot-infused black tea",
    price: 3.75,
    category: "tea",
  },
  {
    id: "9",
    name: "Chamomile Blossom",
    description: "Soothing herbal blend for relaxation",
    price: 3.75,
    category: "tea",
  },
  {
    id: "10",
    name: "Chai Latte",
    description: "Spiced black tea with steamed milk",
    price: 4.75,
    category: "tea",
  },

  // Pastries
  {
    id: "11",
    name: "Butter Croissant",
    description: "Flaky, golden layers of buttery perfection",
    price: 4.25,
    category: "pastries",
    featured: true,
  },
  {
    id: "12",
    name: "Almond Danish",
    description: "Almond cream filling with sliced almonds",
    price: 4.75,
    category: "pastries",
  },
  {
    id: "13",
    name: "Blueberry Muffin",
    description: "Bursting with fresh blueberries and streusel top",
    price: 3.95,
    category: "pastries",
  },
  {
    id: "14",
    name: "Chocolate Croissant",
    description: "Buttery layers with rich dark chocolate",
    price: 4.5,
    category: "pastries",
  },
  {
    id: "15",
    name: "Cinnamon Roll",
    description: "Warm, gooey cinnamon swirl with cream cheese glaze",
    price: 4.95,
    category: "pastries",
    featured: true,
  },

  // Breakfast
  {
    id: "16",
    name: "Avocado Toast",
    description: "Smashed avocado on sourdough with chili flakes and lime",
    price: 9.5,
    category: "breakfast",
    featured: true,
  },
  {
    id: "17",
    name: "Eggs Benedict",
    description: "Poached eggs, hollandaise, on an English muffin",
    price: 12.5,
    category: "breakfast",
  },
  {
    id: "18",
    name: "Açaí Bowl",
    description: "Açaí blend topped with granola, banana, and berries",
    price: 11.0,
    category: "breakfast",
  },
  {
    id: "19",
    name: "Overnight Oats",
    description: "Creamy oats with maple, chia, and seasonal fruit",
    price: 7.5,
    category: "breakfast",
  },

  // Lunch
  {
    id: "20",
    name: "Turkey Club",
    description: "Roasted turkey, bacon, lettuce, tomato on ciabatta",
    price: 13.5,
    category: "lunch",
  },
  {
    id: "21",
    name: "Caprese Sandwich",
    description: "Fresh mozzarella, tomato, basil, balsamic glaze",
    price: 11.5,
    category: "lunch",
  },
  {
    id: "22",
    name: "Grain Bowl",
    description: "Quinoa, roasted vegetables, tahini dressing",
    price: 12.0,
    category: "lunch",
    featured: true,
  },
  {
    id: "23",
    name: "Caesar Salad",
    description: "Crisp romaine, parmesan, house-made croutons",
    price: 10.5,
    category: "lunch",
  },
  {
    id: "24",
    name: "Soup of the Day",
    description: "Ask about today's house-made selection",
    price: 6.5,
    category: "lunch",
  },
];
