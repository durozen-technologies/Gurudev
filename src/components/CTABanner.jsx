export default function CTABanner() {
  return (
    <section className="py-xl px-gutter scroll-reveal">
      <div className="container mx-auto">
        <div className="bg-primary rounded-2xl p-lg md:p-xl text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary to-transparent"></div>
          </div>
          <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white">Need Electronic Components or Software Solutions?</h2>
            <p className="font-body-lg text-primary-fixed-dim">Our team is ready to assist with your most challenging procurement needs and technical bottlenecks.</p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
              <button className="cta-gradient text-white px-10 py-4 rounded-lg font-bold text-lg shadow-xl active:scale-95 w-full sm:w-auto">Request Quote</button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all active:scale-95 w-full sm:w-auto">Contact Consultant</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
