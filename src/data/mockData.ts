export interface Restaurant {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  image: string;
  coverImage: string;
  rating: number;
  reviewCount: number;
  cuisine: string[];
  cuisineAr: string[];
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  distance: string;
  isOpen: boolean;
  featured: boolean;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  image: string;
  category: string;
  categoryAr: string;
  popular: boolean;
  customizations?: {
    id: string;
    name: string;
    nameAr: string;
    options: {
      id: string;
      name: string;
      nameAr: string;
      price: number;
    }[];
  }[];
}

export interface Category {
  id: string;
  name: string;
  nameAr: string;
  icon: string;
  image: string;
}

export interface Offer {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  code: string;
  discount: string;
  validUntil: string;
  image: string;
  restaurantId?: string;
}

export const categories: Category[] = [
  {
    id: "burgers",
    name: "Burgers",
    nameAr: "برجر",
    icon: "🍔",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
  },
  {
    id: "pizza",
    name: "Pizza",
    nameAr: "بيتزا",
    icon: "🍕",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
  },
  {
    id: "sushi",
    name: "Sushi",
    nameAr: "سوشي",
    icon: "🍣",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80",
  },
  {
    id: "chinese",
    name: "Chinese",
    nameAr: "صيني",
    icon: "🥡",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80",
  },
  {
    id: "indian",
    name: "Indian",
    nameAr: "هندي",
    icon: "🍛",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
  },
  {
    id: "mexican",
    name: "Mexican",
    nameAr: "مكسيكي",
    icon: "🌮",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
  },
  {
    id: "salads",
    name: "Salads",
    nameAr: "سلطات",
    icon: "🥗",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80",
  },
  {
    id: "desserts",
    name: "Desserts",
    nameAr: "حلويات",
    icon: "🍰",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80",
  },
];

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Gourmet Burger Kitchen",
    nameAr: "مطبخ البرجر الفاخر",
    description: "Premium handcrafted burgers with fresh ingredients",
    descriptionAr: "برجر فاخر مصنوع يدوياً بمكونات طازجة",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&q=80",
    coverImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80",
    rating: 4.8,
    reviewCount: 324,
    cuisine: ["Burgers", "American"],
    cuisineAr: ["برجر", "أمريكي"],
    deliveryTime: "25-35 min",
    deliveryFee: 2.99,
    minOrder: 15,
    distance: "1.2 km",
    isOpen: true,
    featured: true,
  },
  {
    id: "2",
    name: "Napoli Pizza House",
    nameAr: "بيت بيتزا نابولي",
    description: "Authentic Italian wood-fired pizzas",
    descriptionAr: "بيتزا إيطالية أصلية على الحطب",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
    coverImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    rating: 4.6,
    reviewCount: 512,
    cuisine: ["Pizza", "Italian"],
    cuisineAr: ["بيتزا", "إيطالي"],
    deliveryTime: "30-40 min",
    deliveryFee: 1.99,
    minOrder: 20,
    distance: "2.5 km",
    isOpen: true,
    featured: true,
  },
  {
    id: "3",
    name: "Sakura Sushi Bar",
    nameAr: "ساكورا سوشي بار",
    description: "Fresh Japanese sushi and sashimi",
    descriptionAr: "سوشي وساشيمي ياباني طازج",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80",
    coverImage: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80",
    rating: 4.9,
    reviewCount: 289,
    cuisine: ["Sushi", "Japanese"],
    cuisineAr: ["سوشي", "ياباني"],
    deliveryTime: "35-45 min",
    deliveryFee: 3.99,
    minOrder: 25,
    distance: "3.1 km",
    isOpen: true,
    featured: true,
  },
  {
    id: "4",
    name: "Spice Garden",
    nameAr: "حديقة التوابل",
    description: "Flavorful Indian curries and biryanis",
    descriptionAr: "كاري هندي لذيذ وبرياني",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
    coverImage: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80",
    rating: 4.5,
    reviewCount: 198,
    cuisine: ["Indian", "Curry"],
    cuisineAr: ["هندي", "كاري"],
    deliveryTime: "40-50 min",
    deliveryFee: 2.49,
    minOrder: 18,
    distance: "4.2 km",
    isOpen: true,
    featured: false,
  },
  {
    id: "5",
    name: "Dragon Palace",
    nameAr: "قصر التنين",
    description: "Traditional Chinese cuisine",
    descriptionAr: "مطبخ صيني تقليدي",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80",
    coverImage: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
    rating: 4.4,
    reviewCount: 267,
    cuisine: ["Chinese", "Asian"],
    cuisineAr: ["صيني", "آسيوي"],
    deliveryTime: "30-40 min",
    deliveryFee: 2.99,
    minOrder: 15,
    distance: "1.8 km",
    isOpen: true,
    featured: false,
  },
  {
    id: "6",
    name: "Taco Fiesta",
    nameAr: "تاكو فيستا",
    description: "Authentic Mexican tacos and burritos",
    descriptionAr: "تاكو وبوريتو مكسيكي أصلي",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
    coverImage: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80",
    rating: 4.3,
    reviewCount: 156,
    cuisine: ["Mexican", "Tacos"],
    cuisineAr: ["مكسيكي", "تاكو"],
    deliveryTime: "20-30 min",
    deliveryFee: 1.99,
    minOrder: 12,
    distance: "0.8 km",
    isOpen: true,
    featured: false,
  },
];

export const menuItems: MenuItem[] = [
  // Gourmet Burger Kitchen
  {
    id: "m1",
    restaurantId: "1",
    name: "Classic Cheeseburger",
    nameAr: "تشيز برجر كلاسيكي",
    description: "Angus beef patty with cheddar, lettuce, tomato, and special sauce",
    descriptionAr: "لحم أنجوس مع جبنة شيدر، خس، طماطم، وصلصة خاصة",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
    category: "Burgers",
    categoryAr: "برجر",
    popular: true,
    customizations: [
      {
        id: "c1",
        name: "Size",
        nameAr: "الحجم",
        options: [
          { id: "s1", name: "Regular", nameAr: "عادي", price: 0 },
          { id: "s2", name: "Large", nameAr: "كبير", price: 3 },
        ],
      },
      {
        id: "c2",
        name: "Extra Toppings",
        nameAr: "إضافات",
        options: [
          { id: "t1", name: "Extra Cheese", nameAr: "جبنة إضافية", price: 1.5 },
          { id: "t2", name: "Bacon", nameAr: "لحم مقدد", price: 2 },
          { id: "t3", name: "Fried Egg", nameAr: "بيض مقلي", price: 1.5 },
        ],
      },
    ],
  },
  {
    id: "m2",
    restaurantId: "1",
    name: "Mushroom Swiss Burger",
    nameAr: "برجر الفطر والجبنة السويسرية",
    description: "Beef patty topped with sautéed mushrooms and Swiss cheese",
    descriptionAr: "شريحة لحم بقري مع فطر مقلي وجبنة سويسرية",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&q=80",
    category: "Burgers",
    categoryAr: "برجر",
    popular: true,
  },
  {
    id: "m3",
    restaurantId: "1",
    name: "Crispy Chicken Burger",
    nameAr: "برجر الدجاج المقرمش",
    description: "Crispy fried chicken with coleslaw and pickles",
    descriptionAr: "دجاج مقلي مقرمش مع سلطة الملفوف والمخللات",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80",
    category: "Burgers",
    categoryAr: "برجر",
    popular: false,
  },
  {
    id: "m4",
    restaurantId: "1",
    name: "Loaded Fries",
    nameAr: "بطاطس محملة",
    description: "Crispy fries topped with cheese, bacon, and sour cream",
    descriptionAr: "بطاطس مقرمشة مع جبنة ولحم مقدد وكريمة حامضة",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1630384060421-cb20aeb10cad?w=400&q=80",
    category: "Sides",
    categoryAr: "جانبية",
    popular: true,
  },
  // Napoli Pizza House
  {
    id: "m5",
    restaurantId: "2",
    name: "Margherita Pizza",
    nameAr: "بيتزا مارجريتا",
    description: "Fresh mozzarella, tomato sauce, and basil",
    descriptionAr: "موزاريلا طازجة، صلصة طماطم، وريحان",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
    category: "Pizza",
    categoryAr: "بيتزا",
    popular: true,
  },
  {
    id: "m6",
    restaurantId: "2",
    name: "Pepperoni Pizza",
    nameAr: "بيتزا بيبروني",
    description: "Classic pepperoni with mozzarella cheese",
    descriptionAr: "بيبروني كلاسيكي مع جبنة موزاريلا",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80",
    category: "Pizza",
    categoryAr: "بيتزا",
    popular: true,
  },
  // Sakura Sushi Bar
  {
    id: "m7",
    restaurantId: "3",
    name: "Salmon Sashimi",
    nameAr: "ساشيمي السلمون",
    description: "Fresh sliced salmon, 8 pieces",
    descriptionAr: "شرائح سلمون طازجة، 8 قطع",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80",
    category: "Sashimi",
    categoryAr: "ساشيمي",
    popular: true,
  },
  {
    id: "m8",
    restaurantId: "3",
    name: "Dragon Roll",
    nameAr: "لفة التنين",
    description: "Shrimp tempura, avocado, eel, and special sauce",
    descriptionAr: "تمبورا روبيان، أفوكادو، ثعبان البحر، وصلصة خاصة",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&q=80",
    category: "Rolls",
    categoryAr: "لفائف",
    popular: true,
  },
];

export const offers: Offer[] = [
  {
    id: "o1",
    title: "20% Off Your First Order",
    titleAr: "خصم 20% على طلبك الأول",
    description: "New customers get 20% off on their first order",
    descriptionAr: "العملاء الجدد يحصلون على خصم 20% على طلبهم الأول",
    code: "WELCOME20",
    discount: "20%",
    validUntil: "2025-02-28",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
  },
  {
    id: "o2",
    title: "Free Delivery Weekend",
    titleAr: "توصيل مجاني نهاية الأسبوع",
    description: "Free delivery on all orders over $25 this weekend",
    descriptionAr: "توصيل مجاني على جميع الطلبات فوق 25$ هذا الأسبوع",
    code: "FREEWEEKEND",
    discount: "Free Delivery",
    validUntil: "2025-01-26",
    image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=400&q=80",
  },
  {
    id: "o3",
    title: "Buy 1 Get 1 Free Pizza",
    titleAr: "اشتري 1 واحصل على 1 مجاناً بيتزا",
    description: "Buy any large pizza and get another one free",
    descriptionAr: "اشتري أي بيتزا كبيرة واحصل على واحدة مجاناً",
    code: "PIZZABOGO",
    discount: "BOGO",
    validUntil: "2025-01-31",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    restaurantId: "2",
  },
];
