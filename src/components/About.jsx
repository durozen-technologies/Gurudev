import { useState } from 'react';

export default function About() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Component Sourcing',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your inquiry! We will contact you shortly.');
    setFormData({
      name: '',
      email: '',
      subject: 'Component Sourcing',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-xl px-gutter bg-surface-bright border-t border-outline-variant/30 scroll-reveal" id="about">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
          {/* About Content */}
          <div className="space-y-8">
            <div>
              <h2 className="font-headline-md text-headline-md text-primary mb-6">About GURUDEV IMPEX</h2>
              <p className="font-body-lg text-on-surface-variant mb-6">
                GURUDEV IMPEX stands as a premium distributor and technology partner, bridging global component manufacturers with industrial innovators. We specialize in identifying supply chain risks before they impact your production line.
              </p>
              <p className="font-body-lg text-on-surface-variant italic border-l-4 border-secondary pl-6">
                "Redefining Distribution – Concept to Device to Engineering Services"
              </p>
            </div>
            
            <div className="p-8 bg-white rounded-xl shadow-sm border border-outline-variant/30 space-y-6" id="contact">
              <h3 className="font-headline-sm text-headline-sm text-primary">Direct Consultation</h3>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-secondary text-3xl">person</span>
                </div>
                <div>
                  <h4 className="font-bold text-primary text-xl">K. Ravi Sankar</h4>
                  <p className="text-on-surface-variant font-label-md">Managing Partner & Principal Consultant</p>
                  <div className="mt-4 space-y-2">
                    <a className="flex items-center gap-2 text-secondary hover:underline" href="mailto:ravi11189@gmail.com">
                      <span className="material-symbols-outlined text-sm">mail</span>
                      ravi11189@gmail.com
                    </a>
                    <a className="flex items-center gap-2 text-secondary hover:underline" href="tel:+919176563567">
                      <span className="material-symbols-outlined text-sm">call</span>
                      +91 91765 63567
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-xl border border-outline-variant/30">
            <h3 className="font-headline-sm text-headline-sm text-primary mb-8">Send an Inquiry</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant">Full Name</label>
                  <input 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border-outline-variant focus:ring-2 focus:ring-secondary focus:border-secondary p-3" 
                    placeholder="John Doe" 
                    type="text"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant">Email Address</label>
                  <input 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border-outline-variant focus:ring-2 focus:ring-secondary focus:border-secondary p-3" 
                    placeholder="john@company.com" 
                    type="email"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-1">
                <label className="font-label-sm text-label-sm text-on-surface-variant">Subject</label>
                <select 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full rounded-lg border-outline-variant focus:ring-2 focus:ring-secondary focus:border-secondary p-3"
                >
                  <option>Component Sourcing</option>
                  <option>Excess Inventory Sale</option>
                  <option>SaaS Development</option>
                  <option>Other Engineering Services</option>
                </select>
              </div>
              
              <div className="space-y-1">
                <label className="font-label-sm text-label-sm text-on-surface-variant">Message / BOM Details</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-lg border-outline-variant focus:ring-2 focus:ring-secondary focus:border-secondary p-3" 
                  placeholder="List part numbers or describe your project requirements..." 
                  rows="4"
                  required
                ></textarea>
              </div>
              
              <button className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-secondary transition-all active:scale-95 flex items-center justify-center gap-2" type="submit">
                Send Message <span className="material-symbols-outlined">send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
