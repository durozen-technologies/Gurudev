import { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 flex justify-between items-center px-gutter py-4 w-full max-w-container-max mx-auto bg-white/70 backdrop-blur-md border-b border-surface-variant/50 shadow-sm">
      <div className="flex items-center gap-2">
        <img alt="GURUDEV IMPEX Logo" className="h-10 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvLhmyXp94QpXmwtYT7qdFwWcU5gkbTp-tjYPFPyDjel-NBrKPST6fET2bJnyU_PUpvsyKfBQX4-YobF41JfCx5GcZKhLY8qMiXKx2XR3hQmmacfAFFJkYA_CNCPnpk4rHnGxJZvA0YYYBOofR19NLd-8VdJU2a1LnCmvXB2cX8uJpTorrSawk9rllA9MiX6hLwBRIHI6wrWPv0g3kWyx5xZMg9FgueS3yWxjQ25AigY5RYxeor5zdagmHyZhuDlmap5Dcbt85OPo"/>
        <span className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary">GURUDEV IMPEX</span>
      </div>
      
      <nav className="hidden md:flex items-center gap-8">
        <a className="text-secondary font-semibold border-b-2 border-secondary pb-1 font-body-md text-body-md" href="#">Home</a>
        <a className="text-on-surface-variant hover:text-secondary transition-all duration-300 font-body-md text-body-md" href="#services">Services</a>
        <a className="text-on-surface-variant hover:text-secondary transition-all duration-300 font-body-md text-body-md" href="#industries">Industries</a>
        <a className="text-on-surface-variant hover:text-secondary transition-all duration-300 font-body-md text-body-md" href="#solutions">Solutions</a>
        <a className="text-on-surface-variant hover:text-secondary transition-all duration-300 font-body-md text-body-md" href="#about">About</a>
        <a className="text-on-surface-variant hover:text-secondary transition-all duration-300 font-body-md text-body-md" href="#contact">Contact</a>
      </nav>
      
      <div className="flex items-center gap-4">
        <button className="cta-gradient text-white px-6 py-2 rounded-lg font-semibold cursor-pointer active:scale-95 transition-transform hidden md:block">Get Quote</button>
        <button 
          className="md:hidden p-2 text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-surface-variant/50 shadow-xl md:hidden flex flex-col p-6 gap-6 text-center z-50">
          <a className="text-secondary font-semibold font-body-lg text-body-lg" href="#" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a className="text-on-surface-variant font-body-lg text-body-lg" href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
          <a className="text-on-surface-variant font-body-lg text-body-lg" href="#industries" onClick={() => setIsMobileMenuOpen(false)}>Industries</a>
          <a className="text-on-surface-variant font-body-lg text-body-lg" href="#solutions" onClick={() => setIsMobileMenuOpen(false)}>Solutions</a>
          <a className="text-on-surface-variant font-body-lg text-body-lg" href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a className="text-on-surface-variant font-body-lg text-body-lg" href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          <button className="cta-gradient text-white px-6 py-4 rounded-lg font-bold text-lg cursor-pointer active:scale-95 transition-transform w-full mt-2">Get Quote</button>
        </div>
      )}
    </header>
  );
}
