export default function Process() {
  return (
    <section className="py-xl px-gutter bg-white scroll-reveal">
      <div className="container mx-auto">
        <div className="text-center mb-lg">
          <h2 className="font-headline-md text-headline-md text-primary">Our Streamlined Procurement Process</h2>
        </div>
        <div className="relative pt-10 pb-20">
          {/* Progress Line */}
          <div className="absolute top-[72px] left-0 w-full h-1 bg-surface-container-highest -translate-y-1/2 hidden md:block"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center px-4">
              <div className="w-16 h-16 rounded-full bg-white border-4 border-secondary flex items-center justify-center mb-6 shadow-lg">
                <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>search</span>
              </div>
              <h4 className="font-headline-sm text-headline-sm text-primary mb-2">Search</h4>
              <p className="text-on-surface-variant">Input requirements into our global database network.</p>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-center text-center px-4">
              <div className="w-16 h-16 rounded-full bg-white border-4 border-secondary flex items-center justify-center mb-6 shadow-lg">
                <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>hub</span>
              </div>
              <h4 className="font-headline-sm text-headline-sm text-primary mb-2">Source</h4>
              <p className="text-on-surface-variant">Verify availability and authenticity through authorized channels.</p>
            </div>
            {/* Step 3 */}
            <div className="flex flex-col items-center text-center px-4">
              <div className="w-16 h-16 rounded-full bg-white border-4 border-secondary flex items-center justify-center mb-6 shadow-lg">
                <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>compare_arrows</span>
              </div>
              <h4 className="font-headline-sm text-headline-sm text-primary mb-2">Compare</h4>
              <p className="text-on-surface-variant">Analyze price, lead time, and alternative part compatibility.</p>
            </div>
            {/* Step 4 */}
            <div className="flex flex-col items-center text-center px-4">
              <div className="w-16 h-16 rounded-full bg-white border-4 border-on-tertiary-container flex items-center justify-center mb-6 shadow-lg animate-pulse">
                <span className="material-symbols-outlined text-on-tertiary-container text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_cart</span>
              </div>
              <h4 className="font-headline-sm text-headline-sm text-primary mb-2">Procure</h4>
              <p className="text-on-surface-variant">Secure procurement and door-to-door logistics management.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
