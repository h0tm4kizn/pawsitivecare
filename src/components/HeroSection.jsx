import { Mail, ChevronRight, ShieldCheck, PawPrint } from "lucide-react";
import { heroData } from "../data/site.js";
import FadeIn from "./FadeIn.jsx";

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-orange-50/40 via-white to-white py-16 md:py-32">
      {/* Background Graphic */}
      <div className="pointer-events-none absolute right-0 top-0 z-0 h-full w-full opacity-30 lg:w-1/2 lg:opacity-60">
        <img
          src="/assets/images/yellow_bg.webp"
          alt=""
          className="h-full w-full object-cover object-right-top"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14">
        <FadeIn>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            
            {/* Left Column */}
            <div className="space-y-6 text-left lg:col-span-7">
              {/* 1. Tagline Badge Pill - Pure white background with crisp orange border */}
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary shadow-xs">
                <PawPrint className="h-4 w-4 text-brand-primary shrink-0" aria-hidden="true" />
                <span>{heroData.tagline}</span>
              </div>

              {/* 2. Mobile Image Placement: dogs.webp appears right after tagline on mobile screens */}
              <div className="lg:hidden my-4 flex justify-center">
                <img
                  src="/assets/images/dogs.webp"
                  alt="Pet management system verification preview"
                  className="h-auto w-full max-w-[280px] sm:max-w-[360px] object-contain drop-shadow-xl animate-float-slow"
                />
              </div>

              {/* 3. Main Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-900 leading-tight">
                Every Pet Deserves{" "}
                <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
                  Pawsitive Care.
                </span>
              </h1>

              {/* 4. Subheading */}
              <p className="max-w-2xl text-xs sm:text-base leading-relaxed text-neutral-600">
                {heroData.subheading}
              </p>

              {/* 5. Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary px-8 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-200 hover:bg-brand-secondary hover:shadow-orange-500/30 hover:-translate-y-0.5 active:translate-y-0 focus:outline-hidden focus:ring-4 focus:ring-orange-200"
                >
                  <Mail className="h-4 w-4" />
                  <span>{heroData.primaryAction}</span>
                </a>

                <a
                  href="#about"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-neutral-200 bg-white px-7 py-3 text-sm sm:text-base font-bold text-neutral-800 transition-all duration-200 hover:border-brand-primary hover:text-brand-primary hover:-translate-y-0.5 focus:outline-hidden focus:ring-4 focus:ring-orange-100"
                >
                  <span>{heroData.secondaryAction}</span>
                </a>
              </div>

              {/* 6. Micro Indicators */}
              <div className="pt-6 border-t border-neutral-100 flex flex-wrap items-center justify-start gap-5 text-xs sm:text-sm font-medium text-neutral-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-brand-primary shrink-0" />
                  <span>Species-Adaptive Verification</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span>PowerSync Offline Sync Ready</span>
                </div>
              </div>
            </div>

            {/* Desktop Column: dogs.webp displayed on desktop screens */}
            <div className="hidden lg:flex relative justify-center lg:col-span-5 lg:justify-end">
              <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-none">
                <div className="relative z-10 flex justify-center">
                  <img
                    src="/assets/images/dogs.webp"
                    alt="Pet management system verification preview"
                    className="h-auto w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[460px] object-contain drop-shadow-xl animate-float-slow"
                  />
                </div>

                {/* Decorative Badge */}
                <div className="absolute -bottom-4 left-4 sm:left-8 z-20 flex items-center gap-3 rounded-2xl bg-white/90 p-4 shadow-xl backdrop-blur-md border border-neutral-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-brand-primary">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Target Establishments</div>
                    <div className="text-sm font-bold text-neutral-800">Pet Care Facilities & Clinics</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </FadeIn>
      </div>
    </section>
  );
}
