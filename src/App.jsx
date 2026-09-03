import Navbar from "./components/Navbar.jsx";
import MobileDockNavbar from "./components/MobileDockNavbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import ServicesGrid from "./components/ServicesGrid.jsx";
import ClientDeploymentSection from "./components/ClientDeploymentSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";
import ResourcesPage from "./pages/ResourcesPage.jsx";

export default function App() {
  if (window.location.pathname === "/resources") {
    return <ResourcesPage />;
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-neutral-900 antialiased font-sans relative">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesGrid />
        <ClientDeploymentSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileDockNavbar />
    </div>
  );
}
