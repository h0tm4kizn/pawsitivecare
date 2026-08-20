import { Layers, ToggleLeft, ToggleRight } from "lucide-react";
import { platformCapabilities } from "../data/site.js";
import FadeIn from "./FadeIn.jsx";

export default function ServicesGrid() {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-20 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14">
        
        {/* Platform Capabilities Grid */}
        <FadeIn>
          <div id="capabilities" className="scroll-mt-20 space-y-12">
            <div className="text-left sm:text-center space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary shadow-xs">
                <Layers className="h-4 w-4" />
                <span>System Core</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-900">
                Platform Capabilities
              </h2>
              <p className="text-xs sm:text-sm font-medium text-neutral-600 max-w-2xl sm:mx-auto">
                Core functional modules built into the PawsitiveCare architecture supporting daily establishment operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {platformCapabilities.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="relative flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-7 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200 text-left"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-primary border border-orange-200 shadow-xs">
                          <Icon className="h-6 w-6" />
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-neutral-900 mb-2">
                        {item.title}
                      </h3>

                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
