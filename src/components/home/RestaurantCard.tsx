import { Link } from "react-router-dom";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/hooks/useTranslation";
import { Restaurant } from "@/data/mockData";
import { Star, Clock, MapPin, Bike } from "lucide-react";
import { cn } from "@/lib/utils";

interface RestaurantCardProps {
  restaurant: Restaurant;
  index?: number;
}

export function RestaurantCard({ restaurant, index = 0 }: RestaurantCardProps) {
  const { language } = useTheme();
  const { t } = useTranslation();

  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className={cn(
        "group block rounded-2xl overflow-hidden bg-card border border-border/50",
        "shadow-card hover:shadow-card-hover",
        "transition-all duration-300 hover:-translate-y-1 animate-fade-up"
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={restaurant.image}
          alt={language === "ar" ? restaurant.nameAr : restaurant.name}
          className="w-full h-full object-cover food-image group-hover:scale-105 transition-transform duration-500"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Featured Badge */}
        {restaurant.featured && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-cta text-cta-foreground text-xs font-medium">
            Featured
          </div>
        )}

        {/* Closed Overlay */}
        {!restaurant.isOpen && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="px-4 py-2 rounded-full bg-background/90 text-foreground text-sm font-medium">
              Closed
            </span>
          </div>
        )}

        {/* Rating Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-background/90 backdrop-blur-sm">
          <Star className="h-4 w-4 fill-warning text-warning" />
          <span className="text-sm font-medium text-foreground">
            {restaurant.rating}
          </span>
          <span className="text-xs text-muted-foreground">
            ({restaurant.reviewCount})
          </span>
        </div>

        {/* Delivery Time */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-background/90 backdrop-blur-sm">
          <Clock className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-medium text-foreground">
            {restaurant.deliveryTime}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors truncate">
          {language === "ar" ? restaurant.nameAr : restaurant.name}
        </h3>

        {/* Cuisine Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {(language === "ar" ? restaurant.cuisineAr : restaurant.cuisine).map(
            (cuisine, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-full bg-secondary text-xs text-secondary-foreground"
              >
                {cuisine}
              </span>
            )
          )}
        </div>

        {/* Info Row */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Bike className="h-3.5 w-3.5" />
            <span>
              {restaurant.deliveryFee === 0
                ? t("free")
                : `$${restaurant.deliveryFee.toFixed(2)}`}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            <span>{restaurant.distance}</span>
          </div>
          <span className="ml-auto font-mono text-foreground">
            {t("minOrder")}: ${restaurant.minOrder}
          </span>
        </div>
      </div>
    </Link>
  );
}
