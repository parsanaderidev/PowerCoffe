export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 md:px-10 py-16 sm:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.08),_transparent_65%)] pointer-events-none" />
      <div className="relative z-10 text-center max-w-4xl mx-auto w-full">
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-4 sm:mb-6 px-2 golden-text">
          منوی کافه
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-cafeLime font-light tracking-wide px-2 sm:px-4">
          غذاهای سالم برای بدنسازان و ورزشکاران
        </p>
      </div>
      <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-cafeLime rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-cafeLime rounded-full" />
        </div>
      </div>
    </section>
  );
}
