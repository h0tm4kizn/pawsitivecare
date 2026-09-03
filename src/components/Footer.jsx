import { Mail } from "lucide-react";
import { footerData } from "../data/site.js";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const isResourcesPage = typeof window !== "undefined" && window.location.pathname === "/resources";
  const topHref = isResourcesPage ? "#top" : "/#home";
  return (
    <footer className="w-full bg-brand-primary text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border-b border-white/20 pb-8">
          
          {/* Brand - Left aligned */}
          <div className="space-y-3 text-left max-w-md">
            <a href={topHref} className="block" aria-label="PawsitiveCare home">
              <img
                src="/assets/images/pawsitiveCare-logo.webp"
                alt="PawsitiveCare Logo"
                style={{ marginLeft: '-24px' }}
                className="h-16 sm:h-20 w-auto object-contain brightness-0 invert"
              />
            </a>
            <p className="text-xs sm:text-sm opacity-90 leading-relaxed">
              Species-Adaptive Pet Management Platform connecting pet records, operational services, and biometric verification.
            </p>
          </div>

          {/* Official Contact Email - Right aligned on desktop */}
          <div className="text-left md:text-right space-y-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-orange-200">
              Official Contact
            </h3>
            <a
              href={`mailto:${footerData.contactEmail}`}
              className="inline-flex items-center gap-2 text-xs sm:text-base font-bold text-white transition-opacity hover:opacity-80"
            >
              <Mail className="h-4 w-4" />
              <span>{footerData.contactEmail}</span>
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs opacity-80 text-left">
          <p>© 2026 PawsitiveCare. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={topHref} className="hover:underline">Back to top</a>
            <a href="/resources" className="hover:underline font-semibold">Resources</a>
            <a href="/#services" className="hover:underline font-semibold">Biometrics Core</a>
            <a href="/#team" className="hover:underline font-semibold">Development Team</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
