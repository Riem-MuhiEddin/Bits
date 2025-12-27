import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { restaurants } from "@/data/mockData";
import { RestaurantCard } from "./RestaurantCard";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SlidersHorizontal, Star, Clock, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

type SortOption = "rating" | "deliveryTime" | "distance";

export function RestaurantsSection() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState<SortOption>("rating");

  const sortedRestaurants = [...restaurants].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "deliveryTime":
        return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
      case "distance":
        return parseFloat(a.distance) - parseFloat(b.distance);
      default:
        return 0;
    }
  });

  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            {t("restaurants")}
          </h2>

          {/* Sort Controls */}
          <div className="flex items-center gap-3">
            <Select
              value={sortBy}
              onValueChange={(value) => setSortBy(value as SortOption)}
            >
              <SelectTrigger className="w-[180px] bg-card">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    {t("rating")}
                  </div>
                </SelectItem>
                <SelectItem value="deliveryTime">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {t("deliveryTime")}
                  </div>
                </SelectItem>
                <SelectItem value="distance">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Distance
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Restaurant Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedRestaurants.map((restaurant, index) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              index={index}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <Button
            variant="outline"
            size="lg"
            className="px-8 rounded-xl press-scale"
          >
            View All Restaurants
          </Button>
        </div>
      </div>
    </section>
  );
}
