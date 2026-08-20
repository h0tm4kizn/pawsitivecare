import { ExternalLink, MapPin, Building2, CheckCircle2 } from "lucide-react";
import { clientDeploymentData } from "../data/site.js";
import FadeIn from "./FadeIn.jsx";

export default function ClientDeploymentSection() {
  return (
    <section
      id="deployment"
      className="scroll-mt-20 relative bg-cover bg-center bg-no-repeat py-20 md:py-36 text-neutral-900"
      style={{ backgroundImage: `url('${clientDeploymentData.bgPattern}')` }}
    >
      {/* Light subtle overlay so bg_pattern.webp is clearly visible across the entire section */}
      <div className="absolute inset-0 bg-orange-50/40 backdrop-blur-3xs" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14">
        <FadeIn>
          <div className="space-y-12">
            
            {/* Outside the Card (Section Header) */}
            <div className="mx-auto max-w-3xl text-left sm:text-center space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary shadow-xs">
                <Building2 className="h-4 w-4" />
                <span>{clientDeploymentData.heading}</span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-neutral-600 max-w-2xl sm:mx-auto">
                {clientDeploymentData.subtext}
              </p>
            </div>

            {/* Inside the Card (Option 1 Streamlined Card Layout) */}
            <div className="overflow-hidden rounded-3xl border border-orange-200/90 bg-white/95 backdrop-blur-md p-6 sm:p-12 shadow-2xl space-y-10">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-neutral-100 pb-8">
                {/* Client Text Info */}
                <div className="lg:col-span-8 space-y-4 text-left">
                  
                  {/* Meta Row: Location Pill */}
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1 text-xs font-bold text-brand-primary border border-orange-300 shadow-xs">
                      <MapPin className="h-3.5 w-3.5" />
                      {clientDeploymentData.location}
                    </span>
                  </div>

                  {/* Heading */}
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-900">
                    {clientDeploymentData.clientName}
                  </h3>

                  {/* Body Copy */}
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-3xl">
                    {clientDeploymentData.description}
                  </p>

                  {/* Tags (Bottom Left) */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {clientDeploymentData.services.map((svc) => (
                      <span key={svc} className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-brand-primary border border-orange-300 shadow-xs">
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Button (Aligned Right) */}
                <div className="lg:col-span-4 flex lg:justify-end">
                  <a
                    href={clientDeploymentData.platformUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-brand-primary px-8 py-4 text-xs sm:text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition-all duration-200 hover:bg-brand-secondary hover:shadow-orange-500/35 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span>{clientDeploymentData.buttonLabel}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* CLIENT PHOTO SHOWCASE: tfc-land.webp is clickable to open live platform link */}
              <div className="flex justify-center pt-2">
                <a
                  href={clientDeploymentData.platformUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full cursor-pointer transition-transform duration-300 hover:scale-[1.01] group"
                  aria-label="Open live client platform for The Fur Club Pet Station"
                >
                  <img
                    src={clientDeploymentData.image}
                    alt="The Fur Club Pet Station Platform Showcase"
                    className="w-full h-auto max-h-[600px] object-contain rounded-2xl shadow-xl transition-shadow duration-300 group-hover:shadow-2xl"
                  />
                </a>
              </div>

            </div>

          </div>
        </FadeIn>
      </div>
    </section>
  );
}
