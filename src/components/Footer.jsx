export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary w-full max-w-container-max mx-auto px-gutter py-lg flex flex-col md:flex-row justify-between items-start border-t border-outline/20">
      <div className="mb-8 md:mb-0 space-y-6 max-w-sm">
        <div className="font-headline-md text-headline-md font-bold text-white">GURUDEV IMPEX</div>
        <p className="text-surface-variant/70 font-body-md text-body-md">Your trusted partner in global electronic component sourcing and premium software engineering services.</p>
        <div className="space-y-2">
          <p className="flex items-center gap-2 text-surface-variant/70"><span className="material-symbols-outlined text-sm">location_on</span> Global Headquarters: Chennai, India</p>
          <p className="flex items-center gap-2 text-surface-variant/70"><span className="material-symbols-outlined text-sm">call</span> +91 91765 63567</p>
          <p className="flex items-center gap-2 text-surface-variant/70"><span className="material-symbols-outlined text-sm">mail</span> ravi11189@gmail.com</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-12">
        <div className="flex flex-col gap-4">
          <span className="text-white font-bold uppercase tracking-wider text-sm">Company</span>
          <nav className="flex flex-col gap-3">
            <a className="text-surface-variant/70 hover:text-white hover:translate-x-1 transition-transform duration-200" href="#">About Us</a>
            <a className="text-surface-variant/70 hover:text-white hover:translate-x-1 transition-transform duration-200" href="#">Our Services</a>
            <a className="text-surface-variant/70 hover:text-white hover:translate-x-1 transition-transform duration-200" href="#">Contact</a>
            <a className="text-surface-variant/70 hover:text-white hover:translate-x-1 transition-transform duration-200" href="#">Sitemap</a>
          </nav>
        </div>
        <div className="flex flex-col gap-4">
          <span className="text-white font-bold uppercase tracking-wider text-sm">Legal & Sourcing</span>
          <nav className="flex flex-col gap-3">
            <a className="text-surface-variant/70 hover:text-white hover:translate-x-1 transition-transform duration-200" href="#">Privacy Policy</a>
            <a className="text-surface-variant/70 hover:text-white hover:translate-x-1 transition-transform duration-200" href="#">Terms of Service</a>
            <a className="text-surface-variant/70 hover:text-white hover:translate-x-1 transition-transform duration-200" href="#">Global Sourcing</a>
            <a className="text-surface-variant/70 hover:text-white hover:translate-x-1 transition-transform duration-200" href="#">Software Support</a>
          </nav>
        </div>
      </div>
      <div className="mt-12 md:mt-0 pt-8 md:pt-0 border-t md:border-t-0 border-outline/20 w-full md:w-auto">
        <p className="text-surface-variant/70 text-sm">© 2024 GURUDEV IMPEX. All rights reserved.</p>
      </div>
    </footer>
  );
}
