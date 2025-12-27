export const translations = {
  en: {
    // Navigation
    home: "Home",
    restaurants: "Restaurants",
    offers: "Offers",
    orders: "Orders",
    profile: "Profile",
    cart: "Cart",
    search: "Search",
    searchPlaceholder: "Search for restaurants or dishes...",
    
    // Hero
    heroTitle: "Delicious Food,",
    heroTitleHighlight: "Delivered Fast",
    heroSubtitle: "Order from your favorite restaurants and get it delivered to your doorstep",
    findFood: "Find Food",
    nearYou: "Near You",
    
    // Categories
    categories: "Categories",
    allCategories: "All",
    burgers: "Burgers",
    pizza: "Pizza",
    sushi: "Sushi",
    chinese: "Chinese",
    indian: "Indian",
    mexican: "Mexican",
    salads: "Salads",
    desserts: "Desserts",
    
    // Restaurant Card
    deliveryTime: "Delivery Time",
    minOrder: "Min. Order",
    rating: "Rating",
    reviews: "reviews",
    
    // Menu
    menuItems: "Menu Items",
    addToCart: "Add to Cart",
    customize: "Customize",
    
    // Cart
    yourCart: "Your Cart",
    emptyCart: "Your cart is empty",
    subtotal: "Subtotal",
    deliveryFee: "Delivery Fee",
    total: "Total",
    checkout: "Checkout",
    continueShopping: "Continue Shopping",
    
    // Checkout
    deliveryAddress: "Delivery Address",
    paymentMethod: "Payment Method",
    orderSummary: "Order Summary",
    placeOrder: "Place Order",
    
    // Order Status
    orderStatus: "Order Status",
    pending: "Pending",
    confirmed: "Confirmed",
    preparing: "Preparing",
    onTheWay: "On the Way",
    delivered: "Delivered",
    estimatedTime: "Estimated Time",
    
    // Auth
    login: "Login",
    signup: "Sign Up",
    logout: "Logout",
    email: "Email",
    password: "Password",
    forgotPassword: "Forgot Password?",
    
    // Profile
    personalInfo: "Personal Info",
    savedAddresses: "Saved Addresses",
    orderHistory: "Order History",
    preferences: "Preferences",
    
    // Offers
    activeOffers: "Active Offers",
    copyCode: "Copy Code",
    validUntil: "Valid Until",
    
    // Common
    loading: "Loading...",
    error: "Error",
    retry: "Retry",
    cancel: "Cancel",
    save: "Save",
    edit: "Edit",
    delete: "Delete",
    confirm: "Confirm",
    free: "Free",
  },
  ar: {
    // Navigation
    home: "الرئيسية",
    restaurants: "المطاعم",
    offers: "العروض",
    orders: "الطلبات",
    profile: "الملف الشخصي",
    cart: "السلة",
    search: "بحث",
    searchPlaceholder: "ابحث عن مطاعم أو أطباق...",
    
    // Hero
    heroTitle: "طعام لذيذ،",
    heroTitleHighlight: "توصيل سريع",
    heroSubtitle: "اطلب من مطاعمك المفضلة واحصل على التوصيل لباب منزلك",
    findFood: "ابحث عن الطعام",
    nearYou: "بالقرب منك",
    
    // Categories
    categories: "الفئات",
    allCategories: "الكل",
    burgers: "برجر",
    pizza: "بيتزا",
    sushi: "سوشي",
    chinese: "صيني",
    indian: "هندي",
    mexican: "مكسيكي",
    salads: "سلطات",
    desserts: "حلويات",
    
    // Restaurant Card
    deliveryTime: "وقت التوصيل",
    minOrder: "الحد الأدنى",
    rating: "التقييم",
    reviews: "تقييمات",
    
    // Menu
    menuItems: "قائمة الطعام",
    addToCart: "أضف للسلة",
    customize: "تخصيص",
    
    // Cart
    yourCart: "سلتك",
    emptyCart: "سلتك فارغة",
    subtotal: "المجموع الفرعي",
    deliveryFee: "رسوم التوصيل",
    total: "الإجمالي",
    checkout: "إتمام الطلب",
    continueShopping: "متابعة التسوق",
    
    // Checkout
    deliveryAddress: "عنوان التوصيل",
    paymentMethod: "طريقة الدفع",
    orderSummary: "ملخص الطلب",
    placeOrder: "تأكيد الطلب",
    
    // Order Status
    orderStatus: "حالة الطلب",
    pending: "قيد الانتظار",
    confirmed: "تم التأكيد",
    preparing: "جاري التحضير",
    onTheWay: "في الطريق",
    delivered: "تم التوصيل",
    estimatedTime: "الوقت المتوقع",
    
    // Auth
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    logout: "تسجيل الخروج",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    forgotPassword: "نسيت كلمة المرور؟",
    
    // Profile
    personalInfo: "المعلومات الشخصية",
    savedAddresses: "العناوين المحفوظة",
    orderHistory: "سجل الطلبات",
    preferences: "التفضيلات",
    
    // Offers
    activeOffers: "العروض النشطة",
    copyCode: "نسخ الكود",
    validUntil: "صالح حتى",
    
    // Common
    loading: "جاري التحميل...",
    error: "خطأ",
    retry: "إعادة المحاولة",
    cancel: "إلغاء",
    save: "حفظ",
    edit: "تعديل",
    delete: "حذف",
    confirm: "تأكيد",
    free: "مجاني",
  },
};

export type TranslationKey = keyof typeof translations.en;
