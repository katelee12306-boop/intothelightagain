const Footer = () => {
  return (
    <footer id="contact" className="py-16 border-t border-border bg-void">
      <div className="container max-w-3xl mx-auto px-4 text-center">
        <h2 className="font-gothic text-4xl text-primary text-glow-red mb-8">Nocturn</h2>
        
        <div className="flex justify-center gap-8 mb-8">
          {["Bandcamp", "Spotify", "Instagram", "YouTube"].map((platform) => (
            <a
              key={platform}
              href="#"
              className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
            >
              {platform}
            </a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground tracking-widest">
          联系邮箱：nocturn@blackmetal.com
        </p>

        <div className="flex items-center justify-center mt-8 gap-4">
          <div className="h-px w-16 bg-border" />
          <span className="text-primary text-sm">✧</span>
          <div className="h-px w-16 bg-border" />
        </div>

        <p className="text-xs text-muted-foreground mt-8">
          © 2024 Nocturn. 万物归于虚无.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
