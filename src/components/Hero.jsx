export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center px-gutter py-xl overflow-hidden bg-white scroll-reveal">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary-container/30 to-transparent"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-12 gap-md items-center z-10">
        <div className="md:col-span-6 space-y-6 text-center md:text-left">
          <span className="inline-block px-4 py-1 rounded-full bg-primary-container text-primary-fixed-dim font-label-sm text-label-sm tracking-wider uppercase">
            YOUR GLOBAL PARTNER FOR ELECTRONIC COMPONENTS
          </span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary leading-tight">
            Search • Source <br/> 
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
        <div className="md:col-span-6 flex justify-center relative">
          <div className="relative w-full aspect-square md:aspect-auto">
            <img alt="GURUDEV IMPEX Hero Illustration" className="w-full h-auto z-10 relative drop-shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIPZqGLu9sMJbJwe1O4ScbjEOcJeaENE8xuM-KiTcFz-wcuqtrjsBHLRTt2mcsgHvt---uvm1YQqD-Jsf-5N0XJK6y2tWXE8SBY1evVVcnt7XiS78hq9nENEEEAXOUP5rsS804E63zbF_gZhvQqgzzFg1XCMTgFEZo2ssHdLWseagY4_Hqx_o0dAKjMyDhHI1adqckYk8MOXPpwE0UB7VuODrP8d3A5BNIB_RAzMU8jUBzv-vAo_NlxdN1yxqNzJClTOo5kJwF3Lc"/>
            {/* Floating chips elements simulated with CSS */}
            <div className="absolute top-10 right-10 w-24 h-24 bg-white/40 backdrop-blur-md rounded-xl border border-white/50 shadow-xl animate-bounce hidden md:block" style={{animationDuration: '4s'}}></div>
            <div className="absolute bottom-20 left-0 w-32 h-16 bg-white/40 backdrop-blur-md rounded-xl border border-white/50 shadow-xl animate-pulse hidden md:block" style={{animationDuration: '3s'}}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
