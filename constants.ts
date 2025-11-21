
import { MenuSectionData, BuilderOption, MenuItem } from './types';

export const MENU_DATA: MenuSectionData = {
  signatureBowls: [
    {
      id: "sig-og-salmon",
      name: "O.G Salmon",
      price: 15.99,
      description: "Salmon Sashimi, Kale, Beetroot, Edamame, Red Onion, Roasted Sesame Dressing, Japanese Vinaigrette, Seaweed Salad, Tobiko, Crispy Shallots",
      image: "/assets/menu/og-salmon.png"
    },
    {
      id: "sig-miso-salmon",
      name: "Miso Salmon",
      price: 16.99,
      description: "Miso Salmon, Cabbage, Carrot, Shallots, Coriander, Japanese Vinaigrette, Umai go Cashew",
      image: "/assets/menu/miso-salmon.png"
    },
    {
      id: "sig-og-chicken",
      name: "O.G Chicken",
      price: 14.99,
      description: "Poached Chicken, Kale, Beetroot, Edamame, Red onion, Roasted Sesame Dressing, Seaweed Salad, Crispy Shallots",
      image: "/assets/menu/og-chicken.png"
    },
    {
      id: "sig-teriyaki-chicken",
      name: "Teriyaki Chicken",
      price: 14.99,
      description: "Teriyaki Chicken, Kale, Edamame, Radish, Red onion, Miso Vinaigrette, Ginger, Crispy Shallot",
      image: "/assets/menu/teriyaki-chicken.png"
    },
    {
      id: "sig-garlic-prawn",
      name: "Garlic Prawn",
      price: 15.99,
      description: "Garlic Prawn, Kale, Cabbage, Cucumber, Radish, Nori, Roasted Sesame Dressing, Umai go Cashew",
      image: "/assets/menu/garlic-prawn.png"
    },
    {
      id: "sig-kimchi-prawn",
      name: "Kimchi Prawn",
      price: 15.99,
      description: "Kimchi Prawn, Kale, Cabbage, Cucumber, Radish, Nori, Spicy Mayo, Umai go Cashew",
      image: "/assets/menu/kimchi-prawn.png"
    },
    {
      id: "sig-garden-beef",
      name: "Garden Beef",
      price: 15.99,
      description: "Beef Brisket, Kale, Cucumber, Corn, Red Onion, Japanese Vinaigrette, Wasabi Mayo Drizzle, Umai go Cashew",
      image: "/assets/menu/garden-beef.png"
    },
    {
      id: "sig-tofu",
      name: "Signature Tofu",
      price: 15.99,
      description: "Tofu, Kale, Carrot, Cucumber, Shallots, Edamame, Roasted Sesame, Miso Vinaigrette Dressing, Crispy Shallots, Umai go Cashew",
      tags: ["vegan"],
      image: "/assets/menu/signature-tofu.png"
    }
  ],
  riceDons: [
    { 
      id: "don-shoyu-salmon", 
      name: "Shoyu Salmon Don", 
      price: 15.99, 
      description: "Shoyu Salmon, Sushi Rice, Seaweed, Pickled Ginger, Pickled Daikon Radish, Carrot",
      image: "https://images.unsplash.com/photo-1562565652-a0e8c07d6e44?auto=format&fit=crop&w=800&q=80"
    },
    { 
      id: "don-umami-salmon", 
      name: "Umami Salmon Don", 
      price: 16.99, 
      description: "Miso Salmon, Sushi Rice, Seaweed, Pickled Ginger, Pickled Daikon Radish, Carrot",
      image: "https://images.unsplash.com/photo-1623592998347-66db39043894?auto=format&fit=crop&w=800&q=80"
    },
    { 
      id: "don-teriyaki-chicken", 
      name: "Teriyaki Chicken Don", 
      price: 14.99, 
      description: "Teriyaki Chicken, Sushi Rice, Kimchi, Pickled Ginger, Pickled Daikon Radish",
      image: "https://images.unsplash.com/photo-1564486054185-13f11b879d71?auto=format&fit=crop&w=800&q=80"
    },
    { 
      id: "don-tokyo-beef", 
      name: "Tokyo Beef Don", 
      price: 15.99, 
      description: "Tokyo Beef, Sushi Rice, Crab Salad, Pickled Ginger, Pickled Daikon Radish",
      image: "https://images.unsplash.com/photo-1603064755736-29fee99eb3d6?auto=format&fit=crop&w=800&q=80"
    },
    { 
      id: "don-mix-mushroom", 
      name: "Mixed Mushroom Don", 
      price: 15.99, 
      description: "Mixed Mushroom, Kimchi Cucumber, Picked Ginger, Picked Daikon Radish", 
      tags: ["vegan"],
      image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80"
    },
    { 
      id: "don-japanese-curry", 
      name: "Japanese Curry Don", 
      price: 14.99, 
      description: "Chicken, Potatoes, Carrot, Sushi Rice",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
    }
  ],
  drinks: [
    { name: "Hot Drinks", items: ["Miso Soup", "Jasmine Tea", "Japanese Green Tea", "Earl Grey"], price: 3.8 },
    { name: "Soft Drink", items: ["Coca-Cola", "Diet Coke", "Sprite", "Fanta"], price: 3.8 },
    { name: "Juice & Tea", items: ["Coconut water", "Peach Ice Tea"], price: 4.5 }
  ],
  snacks: [
    { 
      name: "Oden", 
      description: "Daikon radish, Yam cake, Fish cakes, tube-shaped fish cake, Fried tofu pouch, Kelp knot, fried tofu fritter with vegetables, deep-fried tofu block", 
      pricingNote: "Any 3 For $6.99",
      image: "https://images.unsplash.com/photo-1636566996196-99b0b71f1833?auto=format&fit=crop&w=800&q=80"
    }
  ]
};

// BUILDER DATA
export const SIZE_PRICES = {
  Regular: 12.99,
  Large: 15.99
};

export const BASES: BuilderOption[] = [
  { id: 'sushi-rice', name: 'Sushi Rice', priceExtra: 0 },
  { id: 'brown-rice', name: 'Brown Rice', priceExtra: 0 },
  { id: 'rice-noodles', name: 'Rice Noodles', priceExtra: 0 },
  { id: 'mixed-veggies', name: 'Mixed Veggies', priceExtra: 0 },
];

export const PROTEINS: BuilderOption[] = [
  { id: 'og-salmon', name: 'O.G Salmon', priceExtra: 3.00 },
  { id: 'shoyu-salmon', name: 'Shoyu Salmon', priceExtra: 3.00 },
  { id: 'miso-salmon', name: 'Miso Salmon', priceExtra: 4.00 },
  { id: 'tokyo-beef', name: 'Tokyo Beef', priceExtra: 3.00 },
  { id: 'teriyaki-chicken', name: 'Teriyaki Chicken', priceExtra: 2.00 },
  { id: 'og-chicken', name: 'O.G Chicken', priceExtra: 2.00 },
  { id: 'kimchi-prawn', name: 'Kimchi Prawn', priceExtra: 3.00 },
  { id: 'garlic-prawn', name: 'Garlic Prawn', priceExtra: 3.00 },
  { id: 'mixed-mushroom', name: 'Mixed Mushroom', priceExtra: 2.50, tags: ['vegan'] },
  { id: 'fried-tofu', name: 'Fried Tofu', priceExtra: 1.00, tags: ['vegan'] },
];

export const SIDES: BuilderOption[] = [
  { id: 'avocado', name: 'Avocado', priceExtra: 2.00 },
  { id: 'cucumber', name: 'Cucumber', priceExtra: 0 },
  { id: 'beetroot', name: 'Beetroot', priceExtra: 0 },
  { id: 'kimchi', name: 'Kimchi', priceExtra: 1.00 },
  { id: 'seaweed-salad', name: 'Seaweed Salad', priceExtra: 1.00 },
  { id: 'broccoli', name: 'Broccoli', priceExtra: 1.00 },
  { id: 'edamame', name: 'Edamame', priceExtra: 0 },
  { id: 'red-radish', name: 'Red Radish', priceExtra: 0 },
  { id: 'kimchi-cucumber', name: 'Kimchi Cucumber', priceExtra: 0 },
  { id: 'crab-meat', name: 'Crab Meat', priceExtra: 1.00 },
  { id: 'sweet-corn', name: 'Sweet Corn', priceExtra: 0 },
  { id: 'cabbage', name: 'Cabbage', priceExtra: 0 },
  { id: 'coriander', name: 'Coriander', priceExtra: 0 },
  { id: 'red-onion', name: 'Red Onion', priceExtra: 0 },
  { id: 'pickled-radish', name: 'Pickled Daikon Radish', priceExtra: 0 },
  { id: 'carrot', name: 'Carrot', priceExtra: 0 },
  { id: 'kale', name: 'Kale', priceExtra: 0 },
  { id: 'shallots', name: 'Shallots', priceExtra: 0 },
  { id: 'pickled-ginger', name: 'Pickled Ginger', priceExtra: 0 },
];

export const DRESSINGS: BuilderOption[] = [
  { id: 'jap-vin', name: 'Japanese Vinaigrette', priceExtra: 0 },
  { id: 'thousand', name: 'Thousand Island', priceExtra: 0 },
  { id: 'soy', name: 'Soy Sauce', priceExtra: 0 },
  { id: 'lime-chilli', name: 'Lime Chilli Vinaigrette', priceExtra: 0 },
  { id: 'sriracha', name: 'Sriracha Mayo', priceExtra: 0 },
  { id: 'gf-soy', name: 'Gluten-Free Soy Sauce', priceExtra: 0, tags: ['GF'] },
  { id: 'miso-sauce', name: 'Miso Sauce', priceExtra: 0 },
  { id: 'jap-mayo', name: 'Japanese Mayo', priceExtra: 0 },
  { id: '7-spice', name: 'Japanese 7-Spice', priceExtra: 0 },
  { id: 'spicy-sesame', name: 'Spicy Sesame', priceExtra: 0, tags: ['GF'] },
  { id: 'wasabi-mayo', name: 'Wasabi Mayo', priceExtra: 0 },
];

export const CRUNCHES: BuilderOption[] = [
  { id: 'crispy-shallots', name: 'Crispy Shallots', priceExtra: 0 },
  { id: 'cashew', name: 'Umai Go Cashew', priceExtra: 0 },
  { id: 'veggie', name: 'Veggie Seasoning', priceExtra: 0 },
  { id: 'tobiko', name: 'Tobiko', priceExtra: 0 },
  { id: 'nori', name: 'Nori (Seaweed)', priceExtra: 0 },
];
