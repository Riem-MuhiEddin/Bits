import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "@/components/ui/button";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative overflow-hidden">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 mesh-gradient noise-overlay" />

      <div className="container relative mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="max-w-3xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 animate-fade-up">
            <span className="text-foreground">{t("heroTitle")}</span>
            <br />
            <span className="text-primary">{t("heroTitleHighlight")}</span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg sm:text-xl text-muted-foreground mb-8 md:mb-12 max-w-xl mx-auto animate-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            {t("heroSubtitle")}
          </p>

          {/* Search Box */}
          <div
            className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            {/* Location Input */}
            <div className="relative flex-1">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
              <input
                type="text"
                placeholder={t("nearYou")}
                className="w-full h-14 pl-12 pr-4 rounded-xl border border-input bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-card theme-transition"
              />
            </div>

            {/* Search Input */}
            <div className="relative flex-[2]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full h-14 pl-12 pr-32 rounded-xl border border-input bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-card theme-transition"
              />
              <Button
                className="absolute right-2 top-1/2 -translate-y-1/2 h-10 px-6 bg-cta hover:bg-cta/90 text-cta-foreground font-medium rounded-lg press-scale"
              >
                {t("findFood")}
                <ArrowRight className="ml-2 h-4 w-4 rtl-flip" />
              </Button>
            </div>
          </div>

          {/* Popular Searches */}
          <div
            className="mt-6 flex flex-wrap items-center justify-center gap-2 animate-fade-up"
            style={{ animationDelay: "300ms" }}
          >
            <span className="text-sm text-muted-foreground">Popular:</span>
            {["Pizza", "Burgers", "Sushi", "Chinese"].map((item) => (
              <button
                key={item}
                className="px-3 py-1.5 text-sm rounded-full bg-secondary hover:bg-secondary/80 text-secondary-foreground transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Floating Food Images - Desktop Only */}
        <div className="hidden lg:block absolute -left-20 top-1/2 -translate-y-1/2 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80"
            alt=""
            className="w-48 h-48 rounded-full object-cover blur-sm"
          />
        </div>
        <div className="hidden lg:block absolute -right-20 top-1/3 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&q=80"
            alt=""
            className="w-40 h-40 rounded-full object-cover blur-sm"
          />
        </div>
      </div>
    </section>
  );
}
