import {
  BookOpen,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Home,
  MonitorPlay,
  PawPrint,
  ShieldCheck,
} from "lucide-react";
import FadeIn from "../components/FadeIn.jsx";
import Footer from "../components/Footer.jsx";

const resources = [
  {
    title: "User Manual",
    description: "A practical guide for administrators, staff, and pet owners covering account access, records, appointments, reports, and daily system workflows.",
    type: "PDF Guide",
    icon: BookOpen,
    viewHref: "/resources/user-manual.pdf",
    downloadHref: "/resources/user-manual.pdf",
    downloadName: "the-fur-club-pawsitivecare-user-manual.pdf",
  },
  {
    title: "System Demonstration",
    description: "A guided walkthrough of the deployed platform, including service booking, staff operations, pet records, offline continuity, and biometric verification.",
    type: "Video",
    icon: MonitorPlay,
    viewHref: "/resources/system-demonstration.mp4",
    downloadHref: "/resources/system-demonstration.mp4",
    downloadName: "the-fur-club-pawsitivecare-system-demonstration.mp4",
  },
  {
    title: "GitHub Repository",
    description: "The official source repository containing the frontend, backend, PowerSync configuration, documentation assets, and biometric engine implementation.",
    type: "Repository",
    icon: Github,
    image: "/assets/images/github-ss.webp",
    viewHref: "https://github.com/h0tm4kizn/thefurclub-pawsitivecare",
    downloadHref: "https://github.com/h0tm4kizn/thefurclub-pawsitivecare/archive/refs/heads/main.zip",
    external: true,
  },
  {
    title: "Documentation",
    description: "Complete project paper covering Chapters 1 to 5, including the study background, methodology, system design, implementation, testing, results, and recommendations.",
    type: "PDF",
    icon: FileText,
    viewHref: "/resources/capstone-documentation.pdf",
    downloadHref: "/resources/capstone-documentation.pdf",
    downloadName: "the-fur-club-pawsitivecare-capstone-documentation.pdf",
  },
  {
    title: "Company Website",
    description: "The live client-facing website for The Fur Club Pet Station, presenting services and access to the operational booking platform.",
    type: "Website",
    icon: Globe,
    image: "/assets/images/tfc-land.webp",
    viewHref: "https://thefurclub-pawsitivecare.vercel.app/",
    downloadHref: "/resources/company-website-qr-reference.pdf",
    downloadName: "the-fur-club-website-reference.pdf",
    external: true,
  },
];

export default function ResourcesPage() {
  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-white text-neutral-900 antialiased font-sans">
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 md:px-12 lg:px-14">
          <a href="/" className="block transition-opacity hover:opacity-90" aria-label="PawsitiveCare home">
            <img
              src="/assets/images/pawsitiveCare-logo.webp"
              alt="PawsitiveCare Logo"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition-all hover:bg-brand-secondary hover:shadow-orange-500/30 active:scale-95"
          >
            <Home className="h-3.5 w-3.5" />
            <span>Home</span>
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/40 via-white to-white py-16 md:py-32">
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
                <div className="space-y-6 text-left lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-white px-4 py-1.5 text-xs font-bold text-brand-primary shadow-xs sm:text-sm">
                    <PawPrint className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                    <span>Resource Access Center</span>
                  </div>

                  <div className="my-4 flex justify-center lg:hidden">
                    <img
                      src="/assets/images/dogs.webp"
                      alt="PawsitiveCare platform preview"
                      className="h-auto w-full max-w-[280px] object-contain drop-shadow-xl animate-float-slow sm:max-w-[360px]"
                    />
                  </div>

                  <h1 className="text-3xl font-black leading-tight tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl">
                    The Fur Club by{" "}
                    <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
                      PawsitiveCare
                    </span>
                  </h1>

                  <p className="max-w-2xl text-xs leading-relaxed text-neutral-600 sm:text-base">
                    A centralized access page for project resources, reference materials, and official links related to The Fur Club by PawsitiveCare. View the available guides, documentation, system walkthrough, repository, and deployed client website in one place.
                  </p>

                  <div className="flex flex-col items-stretch gap-4 pt-2 sm:flex-row sm:items-center">
                    <a
                      href="#resources"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-secondary hover:shadow-orange-500/30 active:translate-y-0 focus:outline-hidden focus:ring-4 focus:ring-orange-200 sm:w-auto sm:text-base"
                    >
                      <FileText className="h-4 w-4" />
                      <span>View Resources</span>
                    </a>

                    <a
                      href="https://thefurclub-pawsitivecare.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-neutral-200 bg-white px-7 py-3 text-sm font-bold text-neutral-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary focus:outline-hidden focus:ring-4 focus:ring-orange-100 sm:w-auto sm:text-base"
                    >
                      <span>Open Client Website</span>
                      <ChevronRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="relative hidden justify-center lg:col-span-5 lg:flex lg:justify-end">
                  <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-none">
                    <div className="relative z-10 flex justify-center">
                      <img
                        src="/assets/images/dogs.webp"
                        alt="PawsitiveCare project resource preview"
                        className="h-auto w-full max-w-[460px] object-contain drop-shadow-xl animate-float-slow"
                      />
                    </div>

                    <div className="absolute -bottom-4 left-4 z-20 flex items-center gap-3 rounded-2xl border border-neutral-100 bg-white/90 p-4 shadow-xl backdrop-blur-md sm:left-8">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-brand-primary">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Prepared For</div>
                        <div className="text-sm font-bold text-neutral-800">Project Resources</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        <section id="resources" className="px-4 py-14 sm:px-6 md:px-12 lg:px-14">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-col gap-3 text-left sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.28em] text-brand-primary">Project Materials</p>
                <h2 className="mt-2 text-3xl font-black text-neutral-900">Resource Library</h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-neutral-muted">
                These materials support review, handoff, reference, and continued development for The Fur Club by PawsitiveCare.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {resources.map((resource) => {
                const Icon = resource.icon;
                return (
                  <article
                    key={resource.title}
                    className="relative flex min-h-[360px] flex-col rounded-3xl border border-neutral-200 bg-white p-3 text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
                  >
                    <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 p-2.5">
                      {resource.image ? (
                        <img
                          src={resource.image}
                          alt={`${resource.title} preview`}
                          className="aspect-[1.9/1] w-full rounded-xl object-cover object-top"
                        />
                      ) : (
                        <div className="flex aspect-[1.9/1] w-full items-center justify-center rounded-xl bg-gradient-to-br from-orange-50 via-white to-orange-100">
                          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-200 bg-white text-brand-primary shadow-xs">
                            <Icon className="h-8 w-8" />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-black leading-tight text-neutral-900">{resource.title}</h3>
                        <span className="shrink-0 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-neutral-500">
                          {resource.type}
                        </span>
                      </div>

                      <p className="mt-2 flex-1 text-xs leading-6 text-neutral-muted">{resource.description}</p>

                      <div className="mt-4 flex items-center gap-3 text-brand-primary/70">
                        <Icon className="h-4 w-4" />
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-primary/30" />
                        <span className="text-[11px] font-black uppercase tracking-[0.22em] text-neutral-subtle">
                          PawsitiveCare
                        </span>
                      </div>

                      <div className={`mt-5 grid gap-3 border-t border-neutral-200 pt-4 ${resource.external ? "grid-cols-1" : "grid-cols-2"}`}>
                        <a
                          href={resource.viewHref}
                          target={resource.external ? "_blank" : undefined}
                          rel={resource.external ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-2.5 text-[11px] font-black uppercase tracking-[0.18em] text-neutral-800 transition-all hover:border-brand-primary hover:text-brand-primary"
                        >
                          <span>{resource.external ? "Visit Site" : "View"}</span>
                          <ExternalLink className="h-4 w-4" />
                        </a>
                        {!resource.external && (
                          <a
                            href={resource.downloadHref}
                            download={resource.downloadName}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary px-3 py-2.5 text-[11px] font-black uppercase tracking-[0.18em] text-white shadow-md shadow-orange-500/20 transition-all hover:bg-brand-secondary"
                          >
                            <span>Download</span>
                            <Download className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />

    </div>
  );
}