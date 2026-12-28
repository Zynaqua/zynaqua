import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { MobileActionBar } from "./MobileActionBar";
import { DemoSheetProvider } from "@/components/home/DemoSheetProvider";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoSheetProvider>
      <div className="public-site flex min-h-screen flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] has-[.product-mobile-cta]:pb-[calc(3.3125rem+max(0.5rem,env(safe-area-inset-bottom)))] md:pb-0">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileActionBar />
      </div>
    </DemoSheetProvider>
  );
}