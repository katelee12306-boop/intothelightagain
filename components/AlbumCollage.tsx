import { useState, useEffect } from "react";
import cd1 from "@/assets/cd1.jpg";
import cd2 from "@/assets/cd2.jpg";
import cd3 from "@/assets/cd3.jpg";
import cd4 from "@/assets/cd4.jpg";
import cd5 from "@/assets/cd5.jpg";
import cd6 from "@/assets/cd6.jpg";
import cd7 from "@/assets/cd7.jpg";
import cd8 from "@/assets/cd8.jpg";

const albums = [
  { id: 1, title: "Filosofem", band: "Burzum", image: cd1, link: "https://open.spotify.com/album/2GFHSiFSJhKMuCksl5hL4X" },
  { id: 2, title: "Transilvanian Hunger", band: "Darkthrone", image: cd2, link: "https://open.spotify.com/album/5gZLiVMkGOjfMVrMVnaPsF" },
  { id: 3, title: "In the Nightside Eclipse", band: "Emperor", image: cd3, link: "https://open.spotify.com/album/1MSMmoSbkkMbuYEJaeYj8t" },
  { id: 4, title: "De Mysteriis Dom Sathanas", band: "Mayhem", image: cd4, link: "https://open.spotify.com/album/6FBw2sFmAH9awSHfBZ1rmB" },
  { id: 5, title: "Hvis Lyset Tar Oss", band: "Burzum", image: cd5, link: "https://open.spotify.com/album/2V1Oc1bNaRshp0l1Gc3CFN" },
  { id: 6, title: "Bergtatt", band: "Ulver", image: cd6, link: "https://open.spotify.com/album/5GRfbLJIBCCDJwaAaLrfVP" },
  { id: 7, title: "A Blaze in the Northern Sky", band: "Darkthrone", image: cd7, link: "https://open.spotify.com/album/63wJaRntYIIbJ1TQfmWLOi" },
  { id: 8, title: "Nemesis Divina", band: "Satyricon", image: cd8, link: "https://open.spotify.com/album/5RiPJZSNvPlOalHD35YXOE" },
];

/**
 * Positions matching the reference layout:
 * TOP section: 2 images — one upper-right area (portrait-ish), one mid-right
 * BOTTOM section: 3 images — one large left, two small right
 */
const topPositions = [
  // Image near top-right, tilted, overlapping the "INTO" text
  {
    className: "absolute right-[8%] top-[-15%] w-[22vw] md:w-[16vw] z-20",
    rotate: "3deg",
    clipPath: "polygon(3% 0%, 100% 2%, 97% 100%, 0% 97%)",
  },
  // Image mid-right, overlapping between title lines
  {
    className: "absolute right-[25%] top-[40%] w-[18vw] md:w-[13vw] z-20",
    rotate: "-4deg",
    clipPath: "polygon(0% 3%, 98% 0%, 100% 95%, 2% 100%)",
  },
];

const bottomPositions = [
  // Large image bottom-left
  {
    className: "absolute left-[2%] top-[10%] w-[32vw] md:w-[24vw] z-20",
    rotate: "0deg",
    clipPath: "polygon(0% 0%, 100% 2%, 98% 100%, 2% 98%)",
  },
  // Small image bottom-center
  {
    className: "absolute left-[40%] top-[20%] w-[14vw] md:w-[10vw] z-20",
    rotate: "-2deg",
    clipPath: "polygon(2% 0%, 100% 3%, 97% 100%, 0% 96%)",
  },
  // Small image bottom-right
  {
    className: "absolute right-[5%] top-[5%] w-[20vw] md:w-[15vw] z-20",
    rotate: "4deg",
    clipPath: "polygon(0% 2%, 97% 0%, 100% 97%, 3% 100%)",
  },
];

interface AlbumCollageProps {
  section: "top" | "bottom";
}

const AlbumCollage = ({ section }: AlbumCollageProps) => {
  const [coloredIds, setColoredIds] = useState<Set<number>>(new Set());
  const positions = section === "top" ? topPositions : bottomPositions;
  const startIdx = section === "top" ? 0 : 2;

  const [indices, setIndices] = useState<number[]>(
    positions.map((_, i) => (startIdx + i) % albums.length)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setIndices((prev) => {
        const next = [...prev];
        const slot = Math.floor(Math.random() * next.length);
        let newIdx: number;
        do {
          newIdx = Math.floor(Math.random() * albums.length);
        } while (next.includes(newIdx));
        next[slot] = newIdx;
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const toggleColor = (id: number) => {
    setColoredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="relative h-[35vw] md:h-[25vw]">
      {positions.map((pos, i) => {
        const album = albums[indices[i]];
        if (!album) return null;
        const isColored = coloredIds.has(album.id);

        return (
          <div
            key={`${section}-${i}`}
            className={`${pos.className} cursor-pointer transition-all duration-700`}
            style={{ transform: `rotate(${pos.rotate})` }}
            onClick={() => toggleColor(album.id)}
          >
            <img
              src={album.image}
              alt={`${album.band} - ${album.title}`}
              className={`w-full aspect-square object-cover transition-all duration-500 contrast-125 mix-blend-multiply ${
                isColored ? "grayscale-0 mix-blend-normal" : "grayscale"
              }`}
              style={{ clipPath: pos.clipPath }}
            />
            {isColored && (
              <a
                href={album.link}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-1 left-1 text-[8px] font-sans uppercase tracking-[0.15em] text-bone bg-foreground/90 px-1.5 py-0.5"
                onClick={(e) => e.stopPropagation()}
              >
                ▶ {album.band}
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AlbumCollage;
