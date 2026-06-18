export default function Industries() {
  return (
    <section className="py-xl px-gutter bg-white scroll-reveal" id="industries">
      <div className="container mx-auto">
        <div className="text-center mb-lg">
          <h2 className="font-headline-md text-headline-md text-primary">Industries We Serve</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          <div className="flex flex-col items-center p-6 bg-surface-container-low rounded-xl group hover:bg-secondary-container transition-colors">
            <span className="material-symbols-outlined text-4xl text-secondary mb-3">precision_manufacturing</span>
            <span className="font-label-md text-center">Electronics Mfg</span>
          </div>
          <div className="flex flex-col items-center p-6 bg-surface-container-low rounded-xl group hover:bg-secondary-container transition-colors">
            <span className="material-symbols-outlined text-4xl text-secondary mb-3">settings_input_component</span>
            <span className="font-label-md text-center">Industrial Automation</span>
          </div>
          <div className="flex flex-col items-center p-6 bg-surface-container-low rounded-xl group hover:bg-secondary-container transition-colors">
            <span className="material-symbols-outlined text-4xl text-secondary mb-3">directions_car</span>
            <span className="font-label-md text-center">Automotive</span>
          </div>
          <div className="flex flex-col items-center p-6 bg-surface-container-low rounded-xl group hover:bg-secondary-container transition-colors">
            <span className="material-symbols-outlined text-4xl text-secondary mb-3">medical_services</span>
            <span className="font-label-md text-center">Healthcare Tech</span>
          </div>
          <div className="flex flex-col items-center p-6 bg-surface-container-low rounded-xl group hover:bg-secondary-container transition-colors">
            <span className="material-symbols-outlined text-4xl text-secondary mb-3">rocket_launch</span>
            <span className="font-label-md text-center">Aerospace</span>
          </div>
          <div className="flex flex-col items-center p-6 bg-surface-container-low rounded-xl group hover:bg-secondary-container transition-colors">
            <span className="material-symbols-outlined text-4xl text-secondary mb-3">solar_power</span>
            <span className="font-label-md text-center">Renewables</span>
          </div>
        </div>
      </div>
    </section>
  );
}
