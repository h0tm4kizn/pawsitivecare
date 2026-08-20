import { useState } from "react";
import {
  Camera,
  Check,
  ChevronRight,
  Filter,
  Layers,
  LayoutDashboard,
  Menu,
  Plus,
  Receipt,
  RotateCcw,
  Scan,
  Search,
  ShieldAlert,
  ShoppingBag,
  Sliders,
  User,
  Users,
  X,
  Zap
} from "lucide-react";

export default function ResponsiveViewsDemo() {
  const [activeRole, setActiveRole] = useState("Staff");
  const [activeTab, setActiveTab] = useState("records");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Crop Modal state
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [cropZoom, setCropZoom] = useState(1);
  const [biometricResult, setBiometricResult] = useState(null);

  // Internal Payment Form state
  const [paymentAmount, setPaymentAmount] = useState("120.00");
  const [paymentRef, setPaymentRef] = useState("PAY-2026-8891");
  const [paymentStatus, setPaymentStatus] = useState("Completed");
  const [paymentLogMsg, setPaymentLogMsg] = useState("");

  const samplePets = [
    {
      id: "PET-101",
      name: "Max",
      species: "Dog",
      breed: "Golden Retriever",
      owner: "Sarah Jenkins",
      biometricStatus: "Verified (Nose Print)",
      lastService: "Grooming - Full Bath",
      status: "Checked In",
    },
    {
      id: "PET-102",
      name: "Luna",
      species: "Cat",
      breed: "Siamese",
      owner: "David Chen",
      biometricStatus: "Verified (Facial Scan)",
      lastService: "Pet Hotel - Suite 4",
      status: "Reserved",
    },
    {
      id: "PET-103",
      name: "Rocky",
      species: "Dog",
      breed: "French Bulldog",
      owner: "Maria Santos",
      biometricStatus: "Pending Verification",
      lastService: "Daycare - Group A",
      status: "Checked Out",
    },
  ];

  const handleSimulateScan = () => {
    setBiometricResult("Matching embedding found: Similarity 98.4% with Max (PET-101). Record verified.");
  };

  const handleLogPayment = (e) => {
    e.preventDefault();
    setPaymentLogMsg(`Internal Record Saved: ${paymentRef} for $${paymentAmount} [${paymentStatus}]`);
  };

  return (
    <section id="views-demo" className="scroll-mt-20 bg-gradient-to-b from-neutral-100 via-white to-orange-50/30 py-16 text-neutral-900 md:py-24 border-t border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14">
        
        {/* Title */}
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary border border-orange-200">
            <Zap className="h-4 w-4" />
            <span>Interactive Platform Views</span>
          </div>
          <h2 className="text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl">
            Responsive Role Portals
          </h2>
          <p className="text-sm sm:text-base text-neutral-600">
            Experience how PawsitiveCare adapts smoothly across Desktop (1024px+), Tablet (768px–1024px), and Mobile (&lt;640px) viewports with role-based navigation drawers and responsive data tables.
          </p>
        </div>

        {/* Role Switcher Toolbar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 border border-neutral-200 shadow-md">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Target Role:</span>
            <div className="flex rounded-xl bg-neutral-100 p-1 border border-neutral-200">
              {["Administrator", "Staff", "Pet Owner"].map((role) => (
                <button
                  key={role}
                  onClick={() => setActiveRole(role)}
                  className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                    activeRole === role
                      ? "bg-brand-primary text-white shadow-xs"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700 font-semibold border border-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>PowerSync Connected</span>
            </div>
            <button
              onClick={() => setIsCropModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-md hover:from-orange-600 hover:to-amber-600 cursor-pointer transition-all"
            >
              <Camera className="h-4 w-4" />
              <span>Biometric Scanner Tool</span>
            </button>
          </div>
        </div>

        {/* Application Layout Container (Light Theme) */}
        <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-xl text-neutral-900 min-h-[580px] flex flex-col">
          
          {/* Header Bar */}
          <header className="flex h-16 items-center justify-between border-b border-neutral-200 bg-neutral-50 px-4 sm:px-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileDrawerOpen(true)}
                className="lg:hidden rounded-lg p-2 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900 cursor-pointer"
                aria-label="Open mobile navigation drawer"
              >
                <Menu className="h-6 w-6" />
              </button>
              <div className="flex items-center gap-2 font-black text-lg text-neutral-900">
                <span className="text-brand-primary">Pawsitive</span>Care
                <span className="rounded-md bg-neutral-200/80 px-2 py-0.5 text-xs font-semibold text-neutral-700">
                  {activeRole} Portal
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs text-neutral-700 border border-neutral-200 shadow-xs">
                <User className="h-3.5 w-3.5 text-brand-primary" />
                <span>Active Role: {activeRole}</span>
              </div>
            </div>
          </header>

          {/* Body */}
          <div className="flex flex-1 relative overflow-hidden">
            
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex w-64 flex-col border-r border-neutral-200 bg-neutral-50/60 p-4 space-y-2">
              <div className="px-3 py-2 text-xs font-black uppercase tracking-wider text-neutral-400">
                Navigation Menu
              </div>
              <button
                onClick={() => setActiveTab("records")}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold cursor-pointer transition-all ${
                  activeTab === "records"
                    ? "bg-brand-primary text-white shadow-md"
                    : "text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900"
                }`}
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Pet Records Table</span>
              </button>
              <button
                onClick={() => setActiveTab("payments")}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold cursor-pointer transition-all ${
                  activeTab === "payments"
                    ? "bg-brand-primary text-white shadow-md"
                    : "text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900"
                }`}
              >
                <Receipt className="h-4 w-4" />
                <span>Internal Payments</span>
              </button>
              <button
                onClick={() => setActiveTab("biometric")}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold cursor-pointer transition-all ${
                  activeTab === "biometric"
                    ? "bg-brand-primary text-white shadow-md"
                    : "text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900"
                }`}
              >
                <Scan className="h-4 w-4" />
                <span>Species-Adaptive Identity</span>
              </button>

              <div className="mt-auto rounded-xl bg-orange-50/60 border border-orange-200 p-3 text-xs text-orange-900">
                <div className="font-bold text-brand-primary mb-1">Local Data Mode</div>
                <p>WA-SQLite active. Syncs via PowerSync during network availability.</p>
              </div>
            </aside>

            {/* Mobile Drawer Backdrop & Menu */}
            {mobileDrawerOpen && (
              <div
                className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs lg:hidden"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <aside
                  className="fixed inset-y-0 left-0 z-50 w-72 bg-white p-6 shadow-2xl flex flex-col justify-between"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-neutral-200 pb-4 mb-6">
                      <span className="font-bold text-neutral-900 text-lg">Menu</span>
                      <button
                        onClick={() => setMobileDrawerOpen(false)}
                        className="rounded-full p-1 text-neutral-500 hover:text-neutral-800 cursor-pointer"
                      >
                        <X className="h-6 w-6" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          setActiveTab("records");
                          setMobileDrawerOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold cursor-pointer ${
                          activeTab === "records" ? "bg-brand-primary text-white" : "text-neutral-700"
                        }`}
                      >
                        <LayoutDashboard className="h-5 w-5" />
                        <span>Pet Records Table</span>
                      </button>
                      <button
                        onClick={() => {
                          setActiveTab("payments");
                          setMobileDrawerOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold cursor-pointer ${
                          activeTab === "payments" ? "bg-brand-primary text-white" : "text-neutral-700"
                        }`}
                      >
                        <Receipt className="h-5 w-5" />
                        <span>Internal Payments</span>
                      </button>
                      <button
                        onClick={() => {
                          setActiveTab("biometric");
                          setMobileDrawerOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold cursor-pointer ${
                          activeTab === "biometric" ? "bg-brand-primary text-white" : "text-neutral-700"
                        }`}
                      >
                        <Scan className="h-5 w-5" />
                        <span>Species-Adaptive Identity</span>
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl bg-orange-50 border border-orange-200 p-4 text-xs text-orange-900">
                    <span className="font-bold text-brand-primary block mb-1">Active Role: {activeRole}</span>
                    Collapsible mobile navigation drawer interface.
                  </div>
                </aside>
              </div>
            )}

            {/* Main Content Area */}
            <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto">
              
              {/* Tab 1: Pet Records Table */}
              {activeTab === "records" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-neutral-900">Central Pet Records</h3>
                      <p className="text-xs sm:text-sm text-neutral-500">
                        Responsive view with horizontal scrolling on tablets and card view on mobile.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
                        <input
                          type="text"
                          placeholder="Search pet profile..."
                          className="w-full sm:w-64 rounded-xl border border-neutral-300 bg-white py-2 pl-9 pr-4 text-xs text-neutral-900 focus:border-brand-primary focus:outline-hidden"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Desktop / Tablet Table View (Horizontal Overflow Wrapper) */}
                  <div className="hidden sm:block overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-xs">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-neutral-200 bg-neutral-50 uppercase text-neutral-500 text-[11px] tracking-wider">
                        <tr>
                          <th className="py-3 px-4">Pet Details</th>
                          <th className="py-3 px-4">Species & Breed</th>
                          <th className="py-3 px-4">Owner</th>
                          <th className="py-3 px-4">Biometric Status</th>
                          <th className="py-3 px-4">Service Log</th>
                          <th className="py-3 px-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200 text-neutral-800">
                        {samplePets.map((pet) => (
                          <tr key={pet.id} className="hover:bg-orange-50/30 transition-colors">
                            <td className="py-3.5 px-4 font-bold text-neutral-900">
                              {pet.name}
                              <span className="block text-[11px] font-normal text-neutral-500">{pet.id}</span>
                            </td>
                            <td className="py-3.5 px-4">{pet.species} - {pet.breed}</td>
                            <td className="py-3.5 px-4">{pet.owner}</td>
                            <td className="py-3.5 px-4">
                              <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-brand-primary border border-orange-200">
                                <Scan className="h-3 w-3" />
                                {pet.biometricStatus}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-neutral-600">{pet.lastService}</td>
                            <td className="py-3.5 px-4">
                              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800 border border-emerald-200">
                                {pet.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card View Fallback (<640px) */}
                  <div className="block sm:hidden space-y-4">
                    {samplePets.map((pet) => (
                      <div key={pet.id} className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm space-y-3">
                        <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                          <div>
                            <span className="text-base font-bold text-neutral-900">{pet.name}</span>
                            <span className="ml-2 text-xs text-neutral-500">{pet.id}</span>
                          </div>
                          <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800 border border-emerald-200">
                            {pet.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs text-neutral-700">
                          <div>
                            <span className="text-neutral-500 block">Species/Breed</span>
                            {pet.species} ({pet.breed})
                          </div>
                          <div>
                            <span className="text-neutral-500 block">Owner</span>
                            {pet.owner}
                          </div>
                        </div>
                        <div className="text-xs pt-1 border-t border-neutral-100">
                          <span className="text-neutral-500 block">Biometric Status</span>
                          <span className="inline-flex items-center gap-1 mt-1 text-brand-primary font-bold">
                            <Scan className="h-3.5 w-3.5" />
                            {pet.biometricStatus}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Internal Payment Tracking */}
              {activeTab === "payments" && (
                <div className="max-w-2xl space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">Internal Payment Tracking</h3>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                      Designed for internal monitoring and record-keeping without third-party payment gateways.
                    </p>
                  </div>

                  <form onSubmit={handleLogPayment} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                          Reference Code
                        </label>
                        <input
                          type="text"
                          value={paymentRef}
                          onChange={(e) => setPaymentRef(e.target.value)}
                          className="w-full rounded-xl border border-neutral-300 bg-neutral-50 p-3 text-sm text-neutral-900 focus:border-brand-primary focus:outline-hidden"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                          Amount ($ USD)
                        </label>
                        <input
                          type="text"
                          value={paymentAmount}
                          onChange={(e) => setPaymentAmount(e.target.value)}
                          className="w-full rounded-xl border border-neutral-300 bg-neutral-50 p-3 text-sm text-neutral-900 focus:border-brand-primary focus:outline-hidden"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                        Internal Status
                      </label>
                      <select
                        value={paymentStatus}
                        onChange={(e) => setPaymentStatus(e.target.value)}
                        className="w-full rounded-xl border border-neutral-300 bg-neutral-50 p-3 text-sm text-neutral-900 focus:border-brand-primary focus:outline-hidden"
                      >
                        <option value="Completed">Completed / Settled</option>
                        <option value="Pending Internal Audit">Pending Internal Audit</option>
                        <option value="Waived">Waived</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-brand-primary py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-secondary transition-all cursor-pointer"
                    >
                      Save Internal Transaction Record
                    </button>

                    {paymentLogMsg && (
                      <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 font-semibold">
                        <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{paymentLogMsg}</span>
                      </div>
                    )}
                  </form>
                </div>
              )}

              {/* Tab 3: Species-Adaptive Identity Info */}
              {activeTab === "biometric" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">Species-Adaptive Biometric Identification</h3>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                      Verification method utilizing a Siamese Neural Network with EfficientNetV2B0 feature extraction.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm space-y-3">
                      <span className="text-xs font-bold text-brand-primary uppercase tracking-wider block">Canine Protocol</span>
                      <h4 className="text-lg font-bold text-neutral-900">Dog Nose Print Recognition</h4>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        Captures macro detail of the dog's nose grain structure. Embeddings are generated and compared via cosine similarity.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm space-y-3">
                      <span className="text-xs font-bold text-brand-primary uppercase tracking-wider block">Feline Protocol</span>
                      <h4 className="text-lg font-bold text-neutral-900">Cat Facial Recognition</h4>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        Analyzes feline facial geometry and structural landmarks to compute feature similarity vectors against database records.
                      </p>
                    </div>
                  </div>
                </div>
              )}

            </main>

          </div>

        </div>

      </div>

      {/* Responsive Crop & Scanner Dialog Simulation (`react-easy-crop` design) */}
      {isCropModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-neutral-200 bg-white p-6 shadow-2xl text-neutral-900 space-y-5 animate-fade-in-up">
            
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <div className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-brand-primary" />
                <h3 className="text-base font-bold text-neutral-900">
                  Species-Adaptive Photo Crop Tool
                </h3>
              </div>
              <button
                onClick={() => {
                  setIsCropModalOpen(false);
                  setBiometricResult(null);
                }}
                className="rounded-full p-1 text-neutral-400 hover:text-neutral-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Simulated Crop Area */}
            <div className="relative h-64 w-full overflow-hidden rounded-2xl border-2 border-dashed border-orange-300 bg-orange-50/30 flex flex-col items-center justify-center p-4">
              <img
                src="/assets/images/dogs.webp"
                alt="Pet photo preview"
                className="h-44 w-auto object-contain transition-transform duration-150"
                style={{ transform: `scale(${cropZoom})` }}
              />
              <div className="absolute inset-0 border-2 border-brand-primary/80 rounded-2xl pointer-events-none flex items-center justify-center">
                <div className="border border-brand-primary/60 h-36 w-36 rounded-full flex items-center justify-center">
                  <span className="text-[10px] text-brand-primary font-bold bg-white/90 px-2 py-0.5 rounded-md shadow-xs border border-orange-200">
                    Crop Region
                  </span>
                </div>
              </div>
            </div>

            {/* Zoom Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-neutral-600 font-medium">
                <span>Crop Zoom</span>
                <span>{cropZoom.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="1"
                max="2.5"
                step="0.1"
                value={cropZoom}
                onChange={(e) => setCropZoom(parseFloat(e.target.value))}
                className="w-full accent-brand-primary cursor-pointer"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleSimulateScan}
                className="flex-1 rounded-xl bg-brand-primary py-3 text-xs sm:text-sm font-bold text-white hover:bg-brand-secondary cursor-pointer transition-all"
              >
                Extract Embeddings & Verify
              </button>
            </div>

            {biometricResult && (
              <div className="flex items-center gap-2 rounded-xl bg-orange-50 border border-orange-200 p-3 text-xs text-orange-900 font-medium leading-relaxed">
                <Check className="h-4 w-4 shrink-0 text-brand-primary" />
                <span>{biometricResult}</span>
              </div>
            )}
          </div>
        </div>
      )}

    </section>
  );
}
