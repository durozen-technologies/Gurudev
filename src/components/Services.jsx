export default function Services() {
  return (
    <section className="py-xl px-gutter bg-white relative scroll-reveal" id="services">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-lg">
          <h2 className="font-headline-md text-headline-md text-primary mb-4">Comprehensive Supply Chain Solutions</h2>
          <p className="font-body-lg text-on-surface-variant">We bridge the gap between manufacturer scarcity and production demand with specialized sourcing and software expertise.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Service Card 1 */}
          <div className="glass-card p-8 rounded-xl border border-secondary/20 hover:border-secondary transition-all hover:scale-[1.02] duration-300">
            <div className="w-14 h-14 bg-secondary-container rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary text-3xl">search_insights</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-4">Global Search & Procurement</h3>
            <p className="text-on-surface-variant mb-6">Leverage our extensive network of global authorized distributors and independent suppliers to find hard-to-find components.</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-body-md">
                <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Obsolete Part Sourcing
              </li>
              <li className="flex items-center gap-2 text-body-md">
                <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Multi-Region Warehousing
              </li>
              <li className="flex items-center gap-2 text-body-md">
                <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Quality Assurance Audits
              </li>
            </ul>
          </div>

          {/* Service Card 2 */}
          <div className="glass-card p-8 rounded-xl border border-secondary/20 hover:border-secondary transition-all hover:scale-[1.02] duration-300">
            <div className="w-14 h-14 bg-secondary-container rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary text-3xl">inventory_2</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-4">Excess Stock & Buy Services</h3>
            <p className="text-on-surface-variant mb-6">Convert your idle inventory into working capital with our liquiditation and asset recovery management services.</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-body-md">
                <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Consignment Management
              </li>
              <li className="flex items-center gap-2 text-body-md">
                <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Batch Buybacks
              </li>
              <li className="flex items-center gap-2 text-body-md">
                <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Global Market Valuation
              </li>
            </ul>
          </div>

          {/* Service Card 3 */}
          <div className="glass-card p-8 rounded-xl border border-secondary/20 hover:border-secondary transition-all hover:scale-[1.02] duration-300">
            <div className="w-14 h-14 bg-secondary-container rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary text-3xl">database</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-4">SaaS Software Services</h3>
            <p className="text-on-surface-variant mb-6">Modernize your procurement and inventory tracking with our custom-built cloud platforms and data solutions.</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-body-md">
                <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                ERP & API Integration
              </li>
              <li className="flex items-center gap-2 text-body-md">
                <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Real-time Analytics
              </li>
              <li className="flex items-center gap-2 text-body-md">
                <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Custom Dashboard Dev
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
