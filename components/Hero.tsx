import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden grain">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Dark forest"
          className="w-full h-full object-cover opacity-40"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="font-gothic text-7xl md:text-9xl text-primary text-glow-red animate-flicker mb-6">
          Nocturn
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground tracking-[0.3em] uppercase max-w-xl mx-auto">
          从黑暗深渊中升起的寒冷之声
        </p>
        <div className="mt-12 flex gap-4 justify-center">
          <a
            href="#discography"
            className="px-8 py-3 border border-primary text-primary text-sm uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-all glow-red"
          >
            聆听
          </a>
          <a
            href="#blog"
            className="px-8 py-3 border border-border text-muted-foreground text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-all"
          >
            最新动态
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
