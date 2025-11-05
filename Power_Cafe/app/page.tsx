import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { menuSections } from "@/data/menu";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-20 space-y-20 sm:space-y-24 md:space-y-32">
        {menuSections.map((section) => (
          <MenuSection key={section.id} section={section} />
        ))}
      </div>
      <Footer />
    </main>
  );
}
