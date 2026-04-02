import album1 from "@/assets/album1.jpg";
import album2 from "@/assets/album2.jpg";
import album3 from "@/assets/album3.jpg";

const albums = [
  {
    title: "永夜森林",
    year: "2024",
    image: album1,
    tracks: ["I. 黎明之前", "II. 枯木之歌", "III. 迷雾降临", "IV. 永恒的沉默"],
  },
  {
    title: "灰烬圣殿",
    year: "2022",
    image: album2,
    tracks: ["I. 火焰与雪", "II. 废墟祈祷", "III. 灰烬之冠", "IV. 最后的钟声"],
  },
  {
    title: "虚空之颅",
    year: "2020",
    image: album3,
    tracks: ["I. 深渊凝视", "II. 骨与角", "III. 虚无回响", "IV. 归于尘土"],
  },
];

const Discography = () => {
  return (
    <section id="discography" className="py-24 bg-secondary/30 relative grain">
      <div className="container px-4">
        <h2 className="font-gothic text-5xl md:text-6xl text-primary text-glow-red text-center mb-16">
          专辑
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {albums.map((album, i) => (
            <div
              key={album.title}
              className="group bg-card border border-border hover:border-primary/50 transition-all duration-500"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <div className="overflow-hidden">
                <img
                  src={album.image}
                  alt={album.title}
                  loading="lazy"
                  width={512}
                  height={512}
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-muted-foreground tracking-widest uppercase">{album.year}</p>
                <h3 className="font-gothic text-3xl text-foreground mt-1">{album.title}</h3>
                <ul className="mt-4 space-y-1">
                  {album.tracks.map((track) => (
                    <li key={track} className="text-sm text-muted-foreground">{track}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Discography;
