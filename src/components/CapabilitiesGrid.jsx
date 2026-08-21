import { useState } from "react";
import { Check, Shield, ToggleLeft, ToggleRight } from "lucide-react";
import { platformCapabilities } from "../data/site.js";

export default function CapabilitiesGrid() {
  const [inventoryEnabled, setInventoryEnabled] = useState(true);

  return (
    <section id="capabilities" className="scroll-mt-20 bg-white py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary">
            <Shield className="h-4 w-4" />
            <span>Platform Overview</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-neutral-900">
            Platform Capabilities
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600">
            Operational capabilities built into the PawsitiveCare architecture.
          </p>
        </div>

        {/* 6 Capabilities Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platformCapabilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`relative flex flex-col justify-between rounded-3xl border p-7 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                  item.isConfigurable
                    ? "border-orange-200 bg-orange-50/30 hover:border-orange-300"
                    : "border-neutral-200 bg-white hover:border-orange-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-brand-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    {item.isConfigurable && (
                      <button
                        onClick={() => setInventoryEnabled(!inventoryEnabled)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-neutral-700 shadow-xs border border-orange-200 cursor-pointer transition-colors hover:bg-orange-100"
                        title="Click to toggle module status demo"
                      >
                        {inventoryEnabled ? (
                          <>
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            <span className="text-emerald-700">Module: Enabled</span>
                            <ToggleRight className="h-4 w-4 text-emerald-600 ml-1" />
                          </>
                        ) : (
                          <>
                            <span className="h-2 w-2 rounded-full bg-neutral-400" />
                            <span className="text-neutral-500">Module: Disabled</span>
                            <ToggleLeft className="h-4 w-4 text-neutral-400 ml-1" />
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-neutral-900 mb-2">{item.title}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>

                {item.isConfigurable && (
                  <div className="mt-4 pt-3 border-t border-orange-200/60 text-xs text-orange-900 font-medium">
                    {inventoryEnabled ? (
                      <span className="text-emerald-700 font-semibold flex items-center gap-1">
                        <Check className="h-3.5 w-3.5" /> Module active in system interface
                      </span>
                    ) : (
                      <span className="text-neutral-500 italic">
                        Module turned off (hidden from facility interface)
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
