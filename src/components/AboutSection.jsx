import { Cpu, Info, Search, ScanFace, Scan, FileText, Sparkles, CheckCircle2, ShieldCheck } from "lucide-react";
import { aboutData, overviewData } from "../data/site.js";
import FadeIn from "./FadeIn.jsx";
import ScrollExpand from "./ScrollExpand.jsx";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 md:py-32">
      <div className="space-y-28 sm:space-y-36">
        
        {/* Part 1: Centralized Pet Management Overview */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14">
          <FadeIn>
            <div className="grid grid-cols-1 gap-16 sm:gap-20 lg:grid-cols-12 lg:gap-16 lg:items-center">
              
              {/* Image Column: webp photo for Centralized Pet Management */}
              <div className="flex lg:col-span-5 justify-center animate-fade-in-up">
                <img
                  src={aboutData.aboutImage}
                  alt="Centralized Pet Management - Pets Group"
                  className="w-full sm:max-w-none lg:w-[120%] h-auto object-contain drop-shadow-2xl rounded-3xl"
                />
              </div>

              {/* Text Column: Left aligned for effortless reading on mobile */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary shadow-xs">
                    <Info className="h-4 w-4" />
                    <span>Foundation</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-900 leading-tight">
                    {aboutData.heading}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-neutral-600">
                  {aboutData.body}
                </p>

                <div className="space-y-3 pt-2">
                  {overviewData.highlights.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx} className="flex items-start gap-3.5 rounded-2xl bg-white p-4 border border-neutral-200 shadow-xs">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand-primary border border-orange-200">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="text-left">
                          <h4 className="text-xs sm:text-sm font-bold text-neutral-900">{item.title}</h4>
                          <p className="text-[11px] sm:text-xs text-neutral-600 mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </FadeIn>
        </div>

        {/* Part 2: FULL SECTION BIOMETRIC SHOWCASE (Entire Section Width) */}
        <div id="services" className="scroll-mt-20 w-full py-10 bg-orange-50/20 border-y border-orange-100">
          <FadeIn>
            <div className="space-y-10">
              
              {/* Section Header */}
              <div className="mx-auto max-w-3xl text-center space-y-3 px-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary shadow-xs">
                  <Cpu className="h-4 w-4" />
                  <span>Biometric Core Engine</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-900 leading-tight">
                  Species-Adaptive{" "}
                  <span className="block bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
                    Pet Identification
                  </span>
                </h2>
                <p className="text-sm font-semibold text-neutral-600 sm:text-base">
                  Non-Invasive Verification for Dogs and Cats
                </p>
              </div>

              {/* FULL VIEWPORT WIDTH SCROLLEXPAND SHOWCASE */}
              <div className="w-full h-[500px] sm:h-[620px] relative">
                <ScrollExpand
                  src={aboutData.biometrics.engineImage}
                  alt="Species Adaptive Biometric Neural Network Interface"
                  title="Neural Embedding Engine"
                  scrollHint="Scroll to expand view"
                  startWidth={80}
                  startHeight={80}
                  startRadius={24}
                  endRadius={0}
                  mediaZoom={1.15}
                  style={{ '--se-object-position': '60% center' }}
                >
                  <div className="max-w-2xl mx-auto space-y-4 bg-neutral-900/85 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-white/20 text-white text-center shadow-2xl">
                    <h3
                      className="text-2xl sm:text-3xl font-black text-white"
                      style={{ textShadow: '0 2px 24px rgba(0,0,0,0.55), 0 1px 4px rgba(0,0,0,0.4)' }}
                    >
                      Siamese Neural Network & EfficientNetV2B0
                    </h3>
                    <p
                      className="text-xs sm:text-sm text-neutral-200 leading-relaxed"
                      style={{ textShadow: '0 1px 8px rgba(0,0,0,0.5)' }}
                    >
                      Compares high-dimensional visual feature embeddings to calculate similarity scores rather than fixed classification labels, supporting fast non-invasive check-in.
                    </p>
                  </div>
                </ScrollExpand>
              </div>

              {/* 2-Column Species Verification Highlights */}
              <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                  <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200">
                    <span className="inline-block rounded-full border border-orange-300 bg-white px-3 py-1 text-[11px] font-black uppercase text-brand-primary mb-3">
                      Canine Verification
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-neutral-900 mb-1.5">Dog Nose Print Recognition</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      Captures macro nose grain patterns for canine identity verification during check-in.
                    </p>
                  </div>

                  <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200">
                    <span className="inline-block rounded-full border border-orange-300 bg-white px-3 py-1 text-[11px] font-black uppercase text-brand-primary mb-3">
                      Feline Verification
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-neutral-900 mb-1.5">Cat Facial Recognition</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      Analyzes feline facial landmarks and geometry for identity verification.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </FadeIn>
        </div>

        {/* Part 3: Verification Workflow with consistent orange badge pill & left-aligned steps */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14">
          <FadeIn>
            <div className="space-y-12">
              
              {/* Consistent Section Header */}
              <div className="mx-auto max-w-3xl text-center space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary shadow-xs">
                  <ScanFace className="h-4 w-4" />
                  <span>Identity Process</span>
                </div>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-900">
                  Verification Workflow
                </h3>
                <p className="text-xs sm:text-sm font-medium text-neutral-600 max-w-2xl mx-auto">
                  Four-step check-in process supporting species-adaptive pet verification.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
                {/* scanpet.webp flows directly with gentle slow floating animation */}
                <div className="lg:col-span-6 flex justify-center">
                  <img
                    src={aboutData.biometrics.workflowImage}
                    alt="Verification Workflow Smartphone Preview"
                    className="w-full h-auto object-contain drop-shadow-2xl animate-float-slow"
                  />
                </div>

                {/* Step Cards: Left aligned for comfortable mobile reading */}
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 text-left lg:pl-4">
                  <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200">
                    <span className="text-2xl font-black text-brand-primary block mb-2">01</span>
                    <h4 className="text-sm font-bold text-neutral-900 mb-1.5">Photo Capture</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      Staff capture a clear photo of the pet&apos;s nose print or face during facility check-in.
                    </p>
                  </div>

                  <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200">
                    <span className="text-2xl font-black text-brand-primary block mb-2">02</span>
                    <h4 className="text-sm font-bold text-neutral-900 mb-1.5">Feature Extraction</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      EfficientNetV2B0 extracts high-dimensional visual feature embeddings from the image.
                    </p>
                  </div>

                  <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200">
                    <span className="text-2xl font-black text-brand-primary block mb-2">03</span>
                    <h4 className="text-sm font-bold text-neutral-900 mb-1.5">Similarity Score</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      Computes vector similarity against stored database records to identify matches.
                    </p>
                  </div>

                  <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200">
                    <span className="text-2xl font-black text-brand-primary block mb-2">04</span>
                    <h4 className="text-sm font-bold text-neutral-900 mb-1.5">Profile Match</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      Instant retrieval of verified pet profile, medical records, and owner contact info.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </FadeIn>
        </div>

      </div>
    </section>
  );
}
