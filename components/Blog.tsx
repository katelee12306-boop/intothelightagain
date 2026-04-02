const posts = [
  {
    date: "2024.12.15",
    title: "新专辑《永夜森林》正式发行",
    excerpt: "经过两年的创作与录制，我们的第三张全长专辑终于与大家见面。这张专辑在挪威北部的一间小木屋中完成录制...",
  },
  {
    date: "2024.09.20",
    title: "秋季巡演日程公布",
    excerpt: "我们将在十月至十二月间进行为期两个月的巡演，途经北京、上海、成都、武汉等城市...",
  },
  {
    date: "2024.06.01",
    title: "关于黑金属与自然的思考",
    excerpt: "黑金属从来不只是音乐，它是一种与自然原始力量的连接。在现代都市的喧嚣中，我们如何重新找到那份荒芜与宁静...",
  },
  {
    date: "2024.03.10",
    title: "录音室手记：新专辑幕后",
    excerpt: "我们选择了最原始的录音方式——没有数字修正，没有过度制作。所有的不完美都被保留下来，因为那才是真实...",
  },
];

const Blog = () => {
  return (
    <section id="blog" className="py-24 relative grain">
      <div className="container max-w-3xl mx-auto px-4">
        <h2 className="font-gothic text-5xl md:text-6xl text-primary text-glow-red text-center mb-16">
          博客
        </h2>

        <div className="space-y-12">
          {posts.map((post) => (
            <article
              key={post.date}
              className="group border-b border-border pb-12 last:border-0 cursor-pointer"
            >
              <p className="text-xs text-muted-foreground tracking-widest">{post.date}</p>
              <h3 className="font-gothic text-3xl text-foreground mt-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-muted-foreground mt-3 leading-relaxed">{post.excerpt}</p>
              <span className="inline-block mt-4 text-xs text-primary uppercase tracking-widest group-hover:tracking-[0.3em] transition-all">
                阅读更多 →
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
