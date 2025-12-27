import { ReactNode } from "react";
import { Header } from "./Header";
import { CartDrawer } from "./CartDrawer";
import { ChatWidget } from "@/components/chatbot/ChatWidget";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background theme-transition">
      <Header />
      {children}
      <CartDrawer />
      <ChatWidget />
    </div>
  );
}
