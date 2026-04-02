import { useState } from "react";
import cd1 from "@/assets/cd1.jpg";
import cd2 from "@/assets/cd2.jpg";
import cd3 from "@/assets/cd3.jpg";
import cd4 from "@/assets/cd4.jpg";
import cd5 from "@/assets/cd5.jpg";
import cd6 from "@/assets/cd6.jpg";
import cd7 from "@/assets/cd7.jpg";
import cd8 from "@/assets/cd8.jpg";

const albums = [
  { id: 1, title: "Filosofem", band: "Burzum", year: "1996", image: cd1, link: "https://open.spotify.com/album/2GFHSiFSJhKMuCksl5hL4X" },
  { id: 2, title: "Transilvanian Hunger", band: "Darkthrone", year: "1994", image: cd2, link: "https://open.spotify.com/album/5gZLiVMkGOjfMVrMVnaPsF" },
  { id: 3, title: "In the Nightside Eclipse", band: "Emperor", year: "1994", image: cd3, link: "https://open.spotify.com/album/1MSMmoSbkkMbuYEJaeYj8t" },
  { id: 4, title: "De Mysteriis Dom Sathanas", band: "Mayhem", year: "1994", image: cd4, link: "https://open.spotify.com/album/6FBw2sFmAH9awSHfBZ1rmB" },
  { id: 5, title: "Hvis Lyset Tar Oss", band: "Burzum", year: "1994", image: cd5, link: "https://open.spotify.com/album/2V1Oc1bNaRshp0l1Gc3CFN" },
  { id: 6, title: "Bergtatt", band: "Ulver", year: "1995", image: cd6, link: "https://open.spotify.com/album/5GRfbLJIBCCDJwaAaLrfVP" },
  { id: 7, title: "A Blaze in the Northern Sky", band: "Darkthrone", year: "1992", image: cd7, link: "https://open.spotify.com/album/63wJaRntYIIbJ1TQfmWLOi" },
  { id: 8, title: "Nemesis Divina", band: "Satyricon", year: "1996", image: cd8, link: "https://open.spotify.com/album/5RiPJZSNvPlOalHD35YXOE" },
];

const row1 = [...albums, ...albums];

const AlbumCard = ({ album, hoveredId, setHoveredId }: { album: typeof albums[0]; hoveredId: number | null; setHoveredId: (id: number | null) => void }) => (
  <a
    href={album.link}
    target="_blank"
    rel="noopener noreferrer"
    className="flex-shrink-0 w-20 md:w-24 mx-1 group cursor-pointer"
    onMouseEnter={() => setHoveredId(album.id)}
    onMouseLeave={() => setHoveredId(null)}
  >
    <div className="relative overflow-hidden border border-border/20">
      <img
        src={album.image}
        alt={`${album.band} - ${album.title}`}
        loading="lazy"
        width={512}
        height={512}
        className={`w-full aspect-square object-cover transition-all duration-500 ${
          hoveredId === album.id ? "scale-105 grayscale-0" : "grayscale"
        }`}
      />
      {hoveredId === album.id && (
        <div className="absolute inset-0 bg-foreground/70 flex items-center justify-center transition-opacity">
          <span className="text-background text-[10px] font-sans uppercase tracking-widest">
            ▶
          </span>
        </div>
      )}
    </div>
  </a>
);

export const CDStrip = ({ direction = "left" }: { direction?: "left" | "right" }) => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <div className="overflow-hidden flex-1">
      <div
        className={`flex ${direction === "left" ? "animate-scroll-left" : "animate-scroll-right"}`}
        style={{ width: "fit-content" }}
      >
        {row1.map((album, i) => (
          <AlbumCard key={`strip-${album.id}-${i}`} album={album} hoveredId={hoveredId} setHoveredId={setHoveredId} />
        ))}
      </div>
    </div>
  );
};

export default CDStrip;
