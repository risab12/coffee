
import { MenuItem, GalleryImage } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Coffee
  { 
    id: 'c1', 
    name: 'Signature Espresso', 
    description: 'Double shot of our medium roast beans, rich and intense.', 
    price: 'Rs. 150', 
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: 'c2', 
    name: 'Caramel Macchiato', 
    description: 'Freshly steamed milk with vanilla-flavored syrup marked with espresso and caramel.', 
    price: 'Rs. 280', 
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: 'c3', 
    name: 'Cortado', 
    description: 'Perfectly balanced equal parts espresso and warm silky milk.', 
    price: 'Rs. 220', 
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: 'c4', 
    name: 'Cold Brew', 
    description: 'Slow-steeped for 20 hours for a smooth, low-acid caffeine kick.', 
    price: 'Rs. 250', 
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=400&auto=format&fit=crop'
  },
  
  // Tea
  { 
    id: 't1', 
    name: 'Himalayan Golden Tips', 
    description: 'Rare organic tea hand-picked from the high hills of Nepal.', 
    price: 'Rs. 180', 
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: 't2', 
    name: 'Matcha Latte', 
    description: 'Ceremonial grade Japanese matcha whisked with creamy oat milk.', 
    price: 'Rs. 350', 
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: 't3', 
    name: 'Earl Grey', 
    description: 'Traditional black tea scented with premium Italian bergamot oil.', 
    price: 'Rs. 150', 
    category: 'Tea',
    image: 'https://tse3.mm.bing.net/th/id/OIP.eD1t1WR8QuTC_P0fZwlFvgHaFK?pid=Api&P=0&h=180'
  },
  
  // Pastries
  { 
    id: 'p1', 
    name: 'Butter Croissant', 
    description: 'Flaky, 100-layer buttery pastry, golden brown and crisp.', 
    price: 'Rs. 180', 
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: 'p2', 
    name: 'Pain au Chocolat', 
    description: 'Classic French pastry filled with two dark chocolate batons.', 
    price: 'Rs. 220', 
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: 'p3', 
    name: 'Lemon Drizzle Cake', 
    description: 'Zesty and moist loaf cake topped with a crunchy sugar glaze.', 
    price: 'Rs. 250', 
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=400&auto=format&fit=crop'
  },

  // Snacks
  { 
    id: 's1', 
    name: 'Avocado Toast', 
    description: 'Sourdough topped with smashed avocado, radish, and chili flakes.', 
    price: 'Rs. 450', 
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: 's2', 
    name: 'Greek Yogurt Parfait', 
    description: 'Creamy yogurt with seasonal berries and honey-toasted granola.', 
    price: 'Rs. 320', 
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: 's3', 
    name: 'Quinoa Salad Box', 
    description: 'Fresh organic greens, roasted seasonal veg, and lemon tahini.', 
    price: 'Rs. 480', 
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop'
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { 
    id: 1, 
    url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop', 
    title: 'Our Cozy Interior' 
  },
  { 
    id: 2, 
    url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000&auto=format&fit=crop', 
    title: 'The Perfect Pour' 
  },
  { 
    id: 3, 
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop', 
    title: 'Fresh Morning Pastries' 
  },
  { 
    id: 4, 
    url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1000&auto=format&fit=crop', 
    title: 'Artisan Coffee Craft' 
  },
  { 
    id: 5, 
    url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1000&auto=format&fit=crop', 
    title: 'Study Corner' 
  },
  { 
    id: 6, 
    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000&auto=format&fit=crop', 
    title: 'A Space for Stories' 
  },
];

export const BUSINESS_INFO = {
  name: 'The 4 Stories',
  address: 'Thamel, Kathmandu, Nepal',
  phone: '9861444419',
  email: 'hello@the4stories.com',
  hours: [
    { day: 'Mon - Fri', time: '7:00 AM - 8:00 PM' },
    { day: 'Saturday', time: '8:00 AM - 9:00 PM' },
    { day: 'Sunday', time: '8:00 AM - 6:00 PM' },
  ]
};
