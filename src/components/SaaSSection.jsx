export default function SaaSSection() {
  return (
    <section className="py-xl px-gutter bg-primary-container overflow-hidden scroll-reveal" id="solutions">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
          <div className="space-y-6 text-white">
            <h2 className="font-display-lg text-display-lg-mobile md:text-headline-md text-secondary-fixed">Next-Gen SaaS Solutions for Manufacturing</h2>
            <p className="text-on-primary-container text-body-lg">We don't just supply parts; we build the tools to manage them. Our custom software helps you track lifecycle, predict shortages, and automate procurement.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h5 className="font-bold text-white mb-1">Custom Development</h5>
                <p className="text-sm text-on-primary-container">Tailored ERP solutions for electronic supply chains.</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h5 className="font-bold text-white mb-1">Web Applications</h5>
                <p className="text-sm text-on-primary-container">Cloud-based tracking for global inventory visibility.</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h5 className="font-bold text-white mb-1">Data Management</h5>
                <p className="text-sm text-on-primary-container">Master data cleanup and BOM optimization.</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h5 className="font-bold text-white mb-1">UI/UX Design</h5>
                <p className="text-sm text-on-primary-container">Intuitive dashboards for complex procurement data.</p>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-secondary to-on-tertiary-container rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-[#0a1525] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
              {/* Simulated Dashboard UI */}
              <div className="h-8 bg-white/5 flex items-center px-4 gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <div className="h-6 w-32 bg-white/10 rounded"></div>
                  <div className="flex gap-2">
                    <div className="h-8 w-8 bg-white/5 rounded-full"></div>
                    <div className="h-8 w-24 bg-secondary rounded"></div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="h-20 bg-white/5 rounded-lg"></div>
                  <div className="h-20 bg-white/5 rounded-lg"></div>
                  <div className="h-20 bg-white/5 rounded-lg"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 w-full bg-white/10 rounded"></div>
                  <div className="h-4 w-3/4 bg-white/10 rounded"></div>
                  <div className="h-4 w-5/6 bg-white/10 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
