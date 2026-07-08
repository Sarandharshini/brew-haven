export default function Hero() {
  return (
      <section
  id="home"
      className="relative h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Premium Coffee,
Perfect Moments
          </h1>

            <p className="mt-6 max-w-xl text-lg md:text-xl text-gray-100 mx-auto leading-8">
              Experience handcrafted coffee made with premium beans in a warm and relaxing atmosphere.
           </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">
          <a
  href="#menu"
  className="bg-[#6F4E37] hover:bg-[#5A3E2B] px-8 py-3 rounded-full font-semibold shadow-lg transition-all duration-300 hover:scale-105 inline-block"
>
  Explore Menu
</a>

           <a
  href="#contact"
  className="border-2 border-white hover:bg-white hover:text-[#4B2E2B] px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 inline-block"
>
  Book a Table
</a>
          </div>
        </div>
      </div>
    </section>
  );
}