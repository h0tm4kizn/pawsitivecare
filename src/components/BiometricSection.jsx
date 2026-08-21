import { Cpu, Info, Search, Activity, Scan, FileText } from "lucide-react";
import { biometricData } from "../data/site.js";

export default function BiometricSection() {
  return (
    <section id="biometrics" className="scroll-mt-20 bg-white py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary">
            <Cpu className="h-4 w-4" />
            <span>Biometric Core</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-neutral-900">
            {biometricData.heading}
          </h2>
          <p className="text-base font-bold text-brand-primary sm:text-lg">
            {biometricData.subheading}
          </p>
        </div>

        {/* Neural Engine Card featuring img12.webp */}
        <div className="mt-12 rounded-3xl bg-gradient-to-br from-white via-orange-50/40 to-orange-100/50 p-8 sm:p-10 text-neutral-900 border border-orange-200/80 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-block rounded-md bg-brand-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                Neural Network Engine
              </div>
              <h3 className="text-xl sm:text-2xl font-black leading-tight text-neutral-900">
                Siamese Neural Network & EfficientNetV2B0
              </h3>
              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                <strong className="font-bold text-brand-primary">Architecture:</strong> {biometricData.architecture}
              </p>
              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                <strong className="font-bold text-brand-primary">Verification Model:</strong> {biometricData.approach}
              </p>

              {/* Methods */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {biometricData.methods.map((method, i) => (
                  <div key={i} className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-black uppercase tracking-wider text-brand-primary">{method.tag}</span>
                      <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand-primary border border-orange-200">
                        {method.species}
                      </span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-neutral-900 mb-1">{method.method}</h4>
                    <p className="text-[11px] text-neutral-600 leading-relaxed">{method.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Image Asset: species-adaptive-pets.webp for Species Adaptive Engine */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-md w-full">
                <img
                  src={biometricData.engineImage}
                  alt="Species Adaptive System Interface Preview"
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Workflow Section featuring img14.webp & Generous Spacing */}
        <div className="mt-28 sm:mt-36 pt-16 border-t border-neutral-200/80">
          <div className="mb-10 text-center space-y-2">
            <h3 className="text-xl font-black text-neutral-900 sm:text-2xl">Verification Workflow</h3>
            <p className="text-xs sm:text-sm text-neutral-500">Four-step check-in process supporting staff verification</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Design Image Asset: img14.webp for Workflow */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-orange-50/40 p-4 shadow-sm">
                <img
                  src={biometricData.workflowImage}
                  alt="Verification Workflow Mobile Preview"
                  className="h-auto w-full object-contain rounded-xl"
                />
              </div>
            </div>

            {/* 4 Workflow Step Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {biometricData.workflow.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="relative rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-black text-brand-primary">{item.step}</span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-brand-primary border border-orange-200 shadow-xs">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-neutral-900 mb-1">{item.title}</h4>
                    <p className="text-[11px] sm:text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* Verification Note */}
        <div className="mt-12 flex items-center justify-center gap-2 rounded-xl bg-orange-50 border border-orange-200/80 p-4 text-center text-xs text-orange-900 font-medium">
          <Info className="h-4 w-4 text-brand-primary shrink-0" />
          <span><strong className="font-bold">Verification Support Tool:</strong> Species-Adaptive Pet Identification is engineered as a tool to support and verify pet identity alongside staff review and care records.</span>
        </div>

      </div>
    </section>
  );
}
