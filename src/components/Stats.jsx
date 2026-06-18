export default function Stats() {
  return (
    <section className="py-lg px-gutter bg-surface-container-low scroll-reveal">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-md">
          <div className="p-8 bg-white rounded-xl shadow-sm border border-outline-variant/30 text-center group hover:border-secondary transition-all">
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-2">Global Search Network</p>
            <h3 className="font-display-lg text-headline-md md:text-display-lg text-primary group-hover:text-secondary transition-colors">1000+</h3>
            <p className="font-body-md text-on-surface-variant mt-2">Verified Suppliers</p>
          </div>
          <div className="p-8 bg-white rounded-xl shadow-sm border border-outline-variant/30 text-center group hover:border-secondary transition-all">
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-2">Components Sourced</p>
            <h3 className="font-display-lg text-headline-md md:text-display-lg text-primary group-hover:text-secondary transition-colors">50,000+</h3>
            <p className="font-body-md text-on-surface-variant mt-2">Active SKUs</p>
          </div>
          <div className="p-8 bg-white rounded-xl shadow-sm border border-outline-variant/30 text-center group hover:border-secondary transition-all">
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-2">Inventory Solutions</p>
            <h3 className="font-display-lg text-headline-md md:text-display-lg text-primary group-hover:text-secondary transition-colors">500+</h3>
            <p className="font-body-md text-on-surface-variant mt-2">Active Projects</p>
          </div>
          <div className="p-8 bg-white rounded-xl shadow-sm border border-outline-variant/30 text-center group hover:border-secondary transition-all">
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-2">Customer Satisfaction</p>
            <h3 className="font-display-lg text-headline-md md:text-display-lg text-primary group-hover:text-secondary transition-colors">98%</h3>
            <p className="font-body-md text-on-surface-variant mt-2">Repeat Clients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
