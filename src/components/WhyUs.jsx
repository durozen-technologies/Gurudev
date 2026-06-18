export default function WhyUs() {
  return (
    <section className="py-xl px-gutter bg-surface-container scroll-reveal">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-lg gap-4">
          <div className="max-w-2xl">
            <h2 className="font-headline-md text-headline-md text-primary mb-4">Why Industry Leaders Choose GURUDEV IMPEX</h2>
            <p className="font-body-lg text-on-surface-variant">Unmatched reliability in the electronic distribution landscape.</p>
          </div>
          <div className="pb-2">
            <button className="text-secondary font-semibold flex items-center gap-2 group">
              Explore Our Process <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-xl shadow-sm border border-outline-variant/30 hover:shadow-md transition-shadow">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4">public</span>
            <h4 className="font-headline-sm text-headline-sm text-primary mb-2">Global Search</h4>
            <p className="text-on-surface-variant">Access to proprietary databases covering every major manufacturing hub worldwide.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-outline-variant/30 hover:shadow-md transition-shadow">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4">bolt</span>
            <h4 className="font-headline-sm text-headline-sm text-primary mb-2">Faster Procurement</h4>
            <p className="text-on-surface-variant">Streamlined logistics pipelines that cut standard lead times by up to 40%.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-outline-variant/30 hover:shadow-md transition-shadow">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4">alt_route</span>
            <h4 className="font-headline-sm text-headline-sm text-primary mb-2">Alternate Recommendations</h4>
            <p className="text-on-surface-variant">Expert engineering support to find drop-in replacements for end-of-life components.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-outline-variant/30 hover:shadow-md transition-shadow">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4">savings</span>
            <h4 className="font-headline-sm text-headline-sm text-primary mb-2">Cost Reduction</h4>
            <p className="text-on-surface-variant">Aggregated volume buying power passed directly to our small-to-midsize partners.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-outline-variant/30 hover:shadow-md transition-shadow">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4">handshake</span>
            <h4 className="font-headline-sm text-headline-sm text-primary mb-2">Reliable Partner</h4>
            <p className="text-on-surface-variant">Transparent communication and long-term commitment to your production success.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-outline-variant/30 hover:shadow-md transition-shadow">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4">construction</span>
            <h4 className="font-headline-sm text-headline-sm text-primary mb-2">Retrofit Support</h4>
            <p className="text-on-surface-variant">Upgrading legacy systems with modern silicon while maintaining system integrity.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
