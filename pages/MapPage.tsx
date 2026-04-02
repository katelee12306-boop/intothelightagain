import Navbar from "@/components/Navbar";
import MusicWidget from "@/components/MusicWidget";
import SiteFooter from "@/components/SiteFooter";

const MapPage = () => {
  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "#0d0d0d" }}>
      <MusicWidget />
      <Navbar />
      <iframe
        src="/black_metal_viz.html"
        className="absolute inset-0 w-full h-full border-0 z-10"
        style={{ filter: "contrast(1.05) brightness(1.0)" }}
        title="Black Metal World Map"
      />
      <SiteFooter />
    </div>
  );
};

export default MapPage;
