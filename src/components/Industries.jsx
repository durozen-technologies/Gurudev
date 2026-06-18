const industries = [
  {
    name: "Electronics Manufacturing",
    image: "/electronics_mfg.png",
    alt: "Electronics Manufacturing facility with robotic assembly line",
  },
  {
    name: "Industrial Automation",
    image: "/industrial_automation.png",
    alt: "Industrial automation with robotic arms on factory floor",
  },
  {
    name: "Automotive",
    image: "/automotive.png",
    alt: "Futuristic electric automotive manufacturing plant",
  },
  {
    name: "Healthcare Tech",
    image: "/healthcare_tech.png",
    alt: "Advanced healthcare technology laboratory",
  },
  {
    name: "Aerospace",
    image: "/aerospace.png",
    alt: "Aerospace engineering and rocket launch",
  },
  {
    name: "Renewables",
    image: "/renewables.png",
    alt: "Renewable energy wind turbines and solar panels at sunset",
  },
];

export default function Industries() {
  return (
    <section className="py-xl px-gutter bg-white scroll-reveal" id="industries">
      <div className="container mx-auto">
        <div className="text-center mb-lg">
          <h2 className="font-headline-md text-headline-md text-primary">
            Industries We Serve
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
              style={{ aspectRatio: "3/4" }}
            >
              {/* Image */}
              <img
                src={industry.image}
                alt={industry.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-300 group-hover:from-black/90 group-hover:via-black/50" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-0 transition-transform duration-300">
                <span className="font-label-md text-white text-sm font-semibold leading-tight block text-center drop-shadow-md">
                  {industry.name}
                </span>
              </div>

              {/* Hover shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
