import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { CartProvider } from "@/contexts/CartContext";
import { Layout } from "@/components/layout/Layout";
import { HomePage } from "@/pages/HomePage";
import { RestaurantPage } from "@/pages/RestaurantPage";

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-background">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                <p className="text-muted-foreground">Loading...</p>
              </div>
            </div>
          }
        >
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/restaurant/:id" element={<RestaurantPage />} />
            </Routes>
          </Layout>
        </Suspense>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
