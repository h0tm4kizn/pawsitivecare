import { Home, Info, Layers, Mail } from "lucide-react";
import Dock from "./Dock.jsx";

const dockItems = [
  { icon: <Home className="h-5 w-5" />, label: "Home", onClick: () => { window.location.href = "#home"; } },
  { icon: <Info className="h-5 w-5" />, label: "About Us", onClick: () => { window.location.href = "#about"; } },
  { icon: <Layers className="h-5 w-5" />, label: "Services", onClick: () => { window.location.href = "#services"; } },
  { icon: <Mail className="h-5 w-5" />, label: "Contact Us", onClick: () => { window.location.href = "#contact"; } },
];

export default function MobileDockNavbar() {
  return (
    <div className="fixed bottom-4 inset-x-0 z-[9999] flex justify-center pointer-events-auto lg:hidden">
      <Dock
        items={dockItems}
        panelHeight={60}
        baseItemSize={42}
        magnification={62}
      />
    </div>
  );
}
