import { Mail } from "lucide-react";
import { navItems } from "../data/site.js";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 md:px-12 lg:px-14 py-3.5">
        
        {/* Brand Logo */}
        <a href="#home" className="block transition-opacity hover:opacity-90" aria-label="PawsitiveCare home">
          <img
            src="/assets/images/pawsitiveCare-logo.webp"
            alt="PawsitiveCare Logo"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:block" aria-label="Primary navigation">
          <ul className="flex items-center space-x-6 xl:space-x-8 text-sm font-semibold text-neutral-700">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-brand-primary focus:outline-hidden focus:text-brand-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA Action Button */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition-all hover:bg-brand-secondary hover:shadow-orange-500/30 active:scale-95"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Contact Us</span>
          </a>
        </div>

      </div>
    </header>
  );
}
