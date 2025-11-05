import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import {
  allMenuItems,
  getMenuItemBySlug
} from "@/data/menu";

type PageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return allMenuItems.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const item = getMenuItemBySlug(params.slug);

  if (!item) {
    return {
      title: "PowerCafe | آیتم منو",
      description: "اطلاعات کامل آیتم‌های منوی PowerCafe."
    };
  }

  return {
    title: `PowerCafe | ${item.name}`,
    description: item.longDescription
  };
}

export default function ItemPage({ params }: PageProps) {
  const item = getMenuItemBySlug(params.slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative overflow-hidden pb-16 sm:pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(154,205,50,0.08),_transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16">
          <Link
            href={`/#${item.sectionId}`}
            className="inline-flex items-center gap-2 text-sm sm:text-base text-cafeLime hover:text-[#c8ff7a] transition-colors mb-8"
          >
            <span aria-hidden="true" className="text-lg sm:text-xl">
              ←
            </span>
            بازگشت به بخش {item.sectionTitle}
          </Link>

          <div className="grid gap-10 xl:gap-14 lg:grid-cols-[1.15fr_1fr] bg-zinc-900/70 border border-cafeLime/15 rounded-3xl overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-lg">
            <div className="relative min-h-[260px] sm:min-h-[320px] lg:min-h-full">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/50" />
            </div>

            <div className="p-6 sm:p-8 flex flex-col gap-8">
              <header className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-cafeLime/70">
                  PowerCafe
                  <span className="w-px h-4 bg-cafeLime/30" aria-hidden="true" />
                  {item.sectionTitle}
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-cafeGold mb-2">
                    {item.name}
                  </h1>
                  <p className="text-cafeLime text-lg sm:text-xl font-semibold" dir="ltr">
                    {item.price}
                  </p>
                </div>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                  {item.longDescription}
                </p>
              </header>

              <section className="space-y-4">
                <h2 className="text-xl font-semibold text-cafeGold">
                  مواد تشکیل‌دهنده اصلی
                </h2>
                <ul className="space-y-2 text-gray-300 text-sm sm:text-base leading-relaxed">
                  {item.ingredients.map((ingredient) => (
                    <li key={ingredient} className="flex items-start gap-2">
                      <span className="text-cafeLime mt-0.5">●</span>
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-semibold text-cafeGold">
                  مزایای تغذیه‌ای برجسته
                </h2>
                <ul className="space-y-2 text-gray-300 text-sm sm:text-base leading-relaxed">
                  {item.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <span className="text-cafeLime mt-0.5">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-semibold text-cafeGold">
                  اطلاعات تغذیه‌ای هر وعده
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {item.nutrition.map((fact) => (
                    <div
                      key={fact.label}
                      className="rounded-xl border border-cafeLime/20 bg-black/40 px-4 py-3 text-center"
                    >
                      <span className="block text-xs text-gray-400 mb-1">
                        {fact.label}
                      </span>
                      <span className="text-lg font-semibold text-cafeLime">
                        {fact.value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
