export default function Hero() {
  return (
    <section className="relative flex items-center px-6 py-2 md:py-6 overflow-hidden bg-white scroll-reveal">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary-container/30 to-transparent"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-12 gap-md items-center z-10">
        <div className="md:col-span-6 space-y-6 text-center md:text-left">
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary leading-tight">
            Search • Source <br />
            Compare • Procure
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mx-auto md:mx-0">
            Providing global electronic component sourcing, software solutions, inventory management, and engineering support for high-stakes industrial applications.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center md:justify-start gap-4 pt-4">
            <button className="bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-secondary transition-colors shadow-lg active:scale-95 w-full sm:w-auto">Get Quote</button>
            <button className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary/5 transition-colors active:scale-95 w-full sm:w-auto">Contact Us</button>
          </div>
        </div>
        <div className="md:col-span-6 flex justify-center items-start relative">
          <div className="relative w-full rounded-2xl overflow-hidden">
            <img
              alt="GURUDEV IMPEX Hero Illustration"
              className="w-full h-auto object-contain drop-shadow-2xl rounded-2xl"
              src="/hero.png"
            />
            {/* Floating decorative elements */}
            <div className="absolute top-6 right-6 w-20 h-20 bg-white/40 backdrop-blur-md rounded-xl border border-white/50 shadow-xl animate-bounce hidden md:block" style={{ animationDuration: '4s' }}></div>
            <div className="absolute bottom-6 left-6 w-28 h-14 bg-white/40 backdrop-blur-md rounded-xl border border-white/50 shadow-xl animate-pulse hidden md:block" style={{ animationDuration: '3s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
