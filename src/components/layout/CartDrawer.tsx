import { useCart } from "@/contexts/CartContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { X, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { state, removeItem, updateQuantity, subtotal, setCartOpen } = useCart();
  const { language } = useTheme();
  const { t } = useTranslation();

  const deliveryFee = subtotal > 25 ? 0 : 2.99;
  const total = subtotal + deliveryFee;

  return (
    <Sheet open={state.isOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side={language === "ar" ? "left" : "right"}
        className="w-full sm:max-w-md glass border-0 p-0 flex flex-col"
      >
        <SheetHeader className="p-6 pb-4">
          <SheetTitle className="flex items-center gap-2 font-display text-xl">
            <ShoppingBag className="h-5 w-5 text-primary" />
            {t("yourCart")}
            {state.items.length > 0 && (
              <span className="text-sm font-normal text-muted-foreground">
                ({state.items.length} items)
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {state.items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium text-foreground mb-2">
              {t("emptyCart")}
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              Add items from restaurants to get started
            </p>
            <Button
              onClick={() => setCartOpen(false)}
              className="bg-primary hover:bg-primary/90"
            >
              {t("continueShopping")}
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6">
              <div className="space-y-4">
                {state.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 rounded-xl bg-card border border-border/50 shadow-sm"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover food-image"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-medium text-sm text-foreground truncate">
                          {language === "ar" && item.nameAr ? item.nameAr : item.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground truncate mt-0.5">
                        {item.restaurantName}
                      </p>
                      {item.customizations && item.customizations.length > 0 && (
                        <p className="text-xs text-primary mt-1">
                          {item.customizations.join(", ")}
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-mono font-bold text-sm text-primary">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="p-1.5 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="p-1.5 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cart Footer */}
            <div className="p-6 pt-4 border-t border-border/50 bg-background/50">
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{t("subtotal")}</span>
                  <span className="font-mono font-medium">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{t("deliveryFee")}</span>
                  <span
                    className={cn(
                      "font-mono font-medium",
                      deliveryFee === 0 && "text-success"
                    )}
                  >
                    {deliveryFee === 0 ? t("free") : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <Separator className="my-2" />
                <div className="flex items-center justify-between">
                  <span className="font-medium">{t("total")}</span>
                  <span className="font-mono font-bold text-lg text-primary">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <Button
                className="w-full bg-cta hover:bg-cta/90 text-cta-foreground font-medium h-12 rounded-xl press-scale"
                onClick={() => {
                  setCartOpen(false);
                  // Navigate to checkout
                }}
              >
                {t("checkout")}
                <ArrowRight className="ml-2 h-4 w-4 rtl-flip" />
              </Button>

              {subtotal < 25 && (
                <p className="text-xs text-center text-muted-foreground mt-3">
                  Add ${(25 - subtotal).toFixed(2)} more for free delivery
                </p>
              )}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
