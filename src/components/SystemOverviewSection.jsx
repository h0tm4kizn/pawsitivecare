import { CheckCircle2, Laptop, Smartphone, Tablet } from "lucide-react";
import { overviewData } from "../data/site.js";

export default function SystemOverviewSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-neutral-50 py-24 md:py-36 border-y border-neutral-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Image Feature using img1.webp */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-lg rounded-3xl bg-white p-4 sm:p-6 shadow-xl border border-neutral-200/80 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-orange-50/40 p-2 flex justify-center">
                <img
                  src={overviewData.image}
                  alt="Centralized Pet Management - Pets Group"
                  className="h-auto max-h-[320px] w-full object-contain rounded-xl drop-shadow-sm"
                />
              </div>

              {/* Supported Devices Badge */}
              <div className="flex items-center justify-around rounded-xl bg-orange-50/60 p-3 border border-orange-100">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                  <Laptop className="h-4 w-4 text-brand-primary" />
                  <span>Desktop</span>
                </div>
                <div className="h-4 w-px bg-neutral-300" />
                <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                  <Tablet className="h-4 w-4 text-brand-primary" />
                  <span>Tablet</span>
                </div>
                <div className="h-4 w-px bg-neutral-300" />
                <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                  <Smartphone className="h-4 w-4 text-brand-primary" />
                  <span>Mobile</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Concise Text Content */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-block rounded-md bg-orange-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              About the Platform
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-neutral-900 leading-tight">
              {overviewData.heading}
            </h2>

            <p className="text-xs sm:text-sm leading-relaxed text-neutral-600">
              {overviewData.body}
            </p>

            <div className="space-y-3 pt-2">
              {overviewData.highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-start gap-3 rounded-3xl bg-white p-4 border border-neutral-200 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-white text-brand-primary border border-orange-200 shadow-xs">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-neutral-900">{item.title}</h4>
                      <p className="text-[11px] sm:text-xs text-neutral-600 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
