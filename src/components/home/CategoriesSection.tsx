import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/hooks/useTranslation";
import { categories } from "@/data/mockData";
import { cn } from "@/lib/utils";

export function CategoriesSection() {
  const { language } = useTheme();
  const { t } = useTranslation();

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8">
          {t("categories")}
        </h2>

        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-3 md:gap-4">
          {categories.map((category, index) => (
            <button
              key={category.id}
              className={cn(
                "group flex flex-col items-center gap-2 p-3 md:p-4 rounded-2xl",
                "bg-card border border-border/50 shadow-card",
                "hover:shadow-card-hover hover:border-primary/30 hover:-translate-y-1",
                "transition-all duration-300 ease-out animate-fade-up"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-xl overflow-hidden">
                <img
                  src={category.image}
                  alt={language === "ar" ? category.nameAr : category.name}
                  className="w-full h-full object-cover food-image group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <span className="absolute inset-0 flex items-center justify-center text-2xl">
                  {category.icon}
                </span>
              </div>
              <span className="text-xs md:text-sm font-medium text-foreground text-center truncate w-full">
                {language === "ar" ? category.nameAr : category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
