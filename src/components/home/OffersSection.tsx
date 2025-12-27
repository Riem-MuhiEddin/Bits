import { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/hooks/useTranslation";
import { offers } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Copy, Check, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function OffersSection() {
  const { language } = useTheme();
  const { t } = useTranslation();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            {t("activeOffers")}
          </h2>
          <Button variant="ghost" className="text-primary hover:text-primary/80">
            View All
            <ArrowRight className="ml-2 h-4 w-4 rtl-flip" />
          </Button>
        </div>

        {/* Offers Carousel */}
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          {offers.map((offer, index) => (
            <div
              key={offer.id}
              className={cn(
                "flex-shrink-0 w-[320px] sm:w-[380px] rounded-2xl overflow-hidden",
                "bg-card border border-border/50 shadow-card hover:shadow-card-hover",
                "transition-all duration-300 snap-start animate-fade-up"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Offer Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={offer.image}
                  alt={language === "ar" ? offer.titleAr : offer.title}
                  className="w-full h-full object-cover food-image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                
                {/* Discount Badge */}
                <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-cta text-cta-foreground font-bold text-sm">
                  {offer.discount}
                </div>
              </div>

              {/* Offer Content */}
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                  {language === "ar" ? offer.titleAr : offer.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {language === "ar" ? offer.descriptionAr : offer.description}
                </p>

                {/* Promo Code & Expiry */}
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => handleCopyCode(offer.code, offer.id)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 rounded-lg",
                      "bg-primary/10 text-primary font-mono font-medium text-sm",
                      "hover:bg-primary/20 transition-colors"
                    )}
                  >
                    {copiedId === offer.id ? (
                      <>
                        <Check className="h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        {offer.code}
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    <span>
                      {t("validUntil")} {formatDate(offer.validUntil)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
