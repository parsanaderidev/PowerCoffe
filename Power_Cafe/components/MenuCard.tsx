import Image from "next/image";
import Link from "next/link";
import type { MenuItem } from "@/data/menu";

type MenuCardProps = {
  item: MenuItem;
};

export function MenuCard({ item }: MenuCardProps) {
  return (
    <Link
      href={`/items/${item.slug}`}
      className="group relative block bg-gradient-to-br from-zinc-900 to-black border border-cafeLime/20 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-500 hover:border-cafeLime/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cafeLime/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      aria-label={`مشاهده اطلاعات کامل ${item.name}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-cafeLime/0 via-cafeLime/10 to-cafeLime/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 md:gap-6 p-4 sm:p-5 md:p-6 relative z-10">
        <div className="relative w-full sm:w-36 md:w-44 lg:w-48 h-40 sm:h-36 md:h-44 lg:h-48 flex-shrink-0 rounded-xl overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={item.name === "سینه مرغ گریل شده"}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
        <div className="flex-1 flex flex-col justify-between min-w-0 gap-4 sm:gap-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <h3 className="text-xl sm:text-2xl font-bold text-cafeGold group-hover:text-[#F4E4A6] transition-colors leading-tight">
                {item.name}
              </h3>
              <span
                className="text-base sm:text-xl font-bold text-cafeLime whitespace-nowrap"
                dir="ltr"
              >
                {item.price}
              </span>
            </div>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              {item.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs sm:text-sm text-gray-500">
            {item.nutrition.map((fact) => (
              <span
                key={fact.label}
                className="flex items-center gap-1 whitespace-nowrap"
              >
                <span className="text-cafeLime">●</span>
                {fact.value} {fact.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
