import { useState, useRef, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useTheme } from "@/contexts/ThemeContext";
import { useCart } from "@/contexts/CartContext";
import { useTranslation } from "@/hooks/useTranslation";
import { restaurants, menuItems, MenuItem } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Star,
  Clock,
  MapPin,
  ArrowLeft,
  Plus,
  Minus,
  ShoppingCart,
  Heart,
  Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function RestaurantPage() {
  const { id } = useParams();
  const { language } = useTheme();
  const { addItem, setCartOpen } = useCart();
  const { t } = useTranslation();

  const restaurant = restaurants.find((r) => r.id === id);
  const items = menuItems.filter((item) => item.restaurantId === id);

  const [activeCategory, setActiveCategory] = useState<string>("");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedCustomizations, setSelectedCustomizations] = useState<string[]>([]);
  const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Get unique categories
  const categories = [...new Set(items.map((item) => item.category))];

  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0]);
    }
  }, [categories, activeCategory]);

  // Handle scroll to update active category
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const category of categories) {
        const element = categoryRefs.current[category];
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveCategory(category);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [categories]);

  const scrollToCategory = (category: string) => {
    const element = categoryRefs.current[category];
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: "smooth",
      });
    }
  };

  const handleAddToCart = () => {
    if (!selectedItem || !restaurant) return;

    addItem({
      id: `${selectedItem.id}-${Date.now()}`,
      name: selectedItem.name,
      nameAr: selectedItem.nameAr,
      price: selectedItem.price,
      quantity,
      image: selectedItem.image,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      customizations: selectedCustomizations,
    });

    setSelectedItem(null);
    setQuantity(1);
    setSelectedCustomizations([]);
    setCartOpen(true);
  };

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Restaurant not found</h2>
          <Link to="/" className="text-primary hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen pb-20">
      {/* Cover Image */}
      <div className="relative h-64 md:h-80">
        <img
          src={restaurant.coverImage}
          alt={language === "ar" ? restaurant.nameAr : restaurant.name}
          className="w-full h-full object-cover food-image"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Back Button */}
        <Link
          to="/"
          className="absolute top-4 left-4 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
        >
          <ArrowLeft className="h-5 w-5 rtl-flip" />
        </Link>

        {/* Actions */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button className="p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors">
            <Heart className="h-5 w-5" />
          </button>
          <button className="p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors">
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {/* Restaurant Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
            {language === "ar" ? restaurant.nameAr : restaurant.name}
          </h1>
          <p className="text-white/80 mb-3">
            {language === "ar" ? restaurant.descriptionAr : restaurant.description}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-warning text-warning" />
              <span className="font-medium">{restaurant.rating}</span>
              <span className="text-white/60">({restaurant.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{restaurant.distance}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 pt-6">
        <div className="flex gap-8">
          {/* Category Sidebar - Desktop */}
          <aside className="hidden lg:block w-48 flex-shrink-0">
            <div className="sticky top-24 space-y-1">
              <h3 className="font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-wide">
                {t("categories")}
              </h3>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => scrollToCategory(category)}
                  className={cn(
                    "w-full text-left px-4 py-2 rounded-lg text-sm transition-colors",
                    activeCategory === category
                      ? "bg-primary text-primary-foreground font-medium"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  {language === "ar"
                    ? items.find((i) => i.category === category)?.categoryAr
                    : category}
                </button>
              ))}
            </div>
          </aside>

          {/* Menu Items */}
          <div className="flex-1">
            {/* Mobile Category Tabs */}
            <div className="lg:hidden sticky top-16 z-10 -mx-4 px-4 py-3 bg-background/95 backdrop-blur-sm border-b border-border mb-6">
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => scrollToCategory(category)}
                    className={cn(
                      "flex-shrink-0 px-4 py-2 rounded-full text-sm transition-colors",
                      activeCategory === category
                        ? "bg-primary text-primary-foreground font-medium"
                        : "bg-secondary text-secondary-foreground"
                    )}
                  >
                    {language === "ar"
                      ? items.find((i) => i.category === category)?.categoryAr
                      : category}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu Categories */}
            {categories.map((category) => (
              <div
                key={category}
                ref={(el) => (categoryRefs.current[category] = el)}
                className="mb-10"
              >
                <h2 className="font-display text-xl font-bold text-foreground mb-4">
                  {language === "ar"
                    ? items.find((i) => i.category === category)?.categoryAr
                    : category}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {items
                    .filter((item) => item.category === category)
                    .map((item, index) => (
                      <button
                        key={item.id}
                        onClick={() => setSelectedItem(item)}
                        className={cn(
                          "flex gap-4 p-4 rounded-xl bg-card border border-border/50",
                          "shadow-card hover:shadow-card-hover hover:border-primary/30",
                          "transition-all duration-300 text-left animate-fade-up"
                        )}
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <img
                          src={item.image}
                          alt={language === "ar" ? item.nameAr : item.name}
                          className="w-24 h-24 rounded-lg object-cover food-image flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-medium text-foreground truncate">
                              {language === "ar" ? item.nameAr : item.name}
                            </h3>
                            {item.popular && (
                              <Badge variant="secondary" className="flex-shrink-0 text-xs">
                                Popular
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                            {language === "ar" ? item.descriptionAr : item.description}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-mono font-bold text-primary">
                              ${item.price.toFixed(2)}
                            </span>
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary">
                              <Plus className="h-4 w-4" />
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Item Detail Modal */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="sm:max-w-md p-0 overflow-hidden">
          {selectedItem && (
            <>
              <div className="relative h-48">
                <img
                  src={selectedItem.image}
                  alt={language === "ar" ? selectedItem.nameAr : selectedItem.name}
                  className="w-full h-full object-cover food-image"
                />
              </div>
              <div className="p-6">
                <DialogHeader>
                  <DialogTitle className="font-display text-xl">
                    {language === "ar" ? selectedItem.nameAr : selectedItem.name}
                  </DialogTitle>
                </DialogHeader>
                <p className="text-sm text-muted-foreground mt-2">
                  {language === "ar"
                    ? selectedItem.descriptionAr
                    : selectedItem.description}
                </p>

                {/* Customizations */}
                {selectedItem.customizations && selectedItem.customizations.length > 0 && (
                  <div className="mt-6 space-y-4">
                    {selectedItem.customizations.map((custom) => (
                      <div key={custom.id}>
                        <h4 className="font-medium text-sm mb-2">
                          {language === "ar" ? custom.nameAr : custom.name}
                        </h4>
                        <div className="space-y-2">
                          {custom.options.map((option) => (
                            <label
                              key={option.id}
                              className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-secondary/50 cursor-pointer transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <input
                                  type="checkbox"
                                  checked={selectedCustomizations.includes(option.name)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setSelectedCustomizations([
                                        ...selectedCustomizations,
                                        option.name,
                                      ]);
                                    } else {
                                      setSelectedCustomizations(
                                        selectedCustomizations.filter((c) => c !== option.name)
                                      );
                                    }
                                  }}
                                  className="w-4 h-4 rounded border-border"
                                />
                                <span className="text-sm">
                                  {language === "ar" ? option.nameAr : option.name}
                                </span>
                              </div>
                              {option.price > 0 && (
                                <span className="text-sm font-mono text-muted-foreground">
                                  +${option.price.toFixed(2)}
                                </span>
                              )}
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quantity & Add to Cart */}
                <div className="flex items-center gap-4 mt-6 pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <Button
                    onClick={handleAddToCart}
                    className="flex-1 h-12 bg-cta hover:bg-cta/90 text-cta-foreground font-medium rounded-xl press-scale"
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {t("addToCart")} - ${(selectedItem.price * quantity).toFixed(2)}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
