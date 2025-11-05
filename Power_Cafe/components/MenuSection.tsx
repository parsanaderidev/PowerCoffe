import type { MenuSection as MenuSectionType } from "@/data/menu";
import { MenuCard } from "./MenuCard";

type MenuSectionProps = {
  section: MenuSectionType;
};

export function MenuSection({ section }: MenuSectionProps) {
  return (
    <section id={section.id} className="scroll-mt-24">
      <div className="mb-8 sm:mb-12 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-cafeGold mb-4">
          {section.title}
        </h2>
        <div className="h-1 w-24 sm:w-32 bg-gradient-to-r from-cafeLime to-transparent" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
        {section.items.map((item) => (
          <MenuCard key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}
