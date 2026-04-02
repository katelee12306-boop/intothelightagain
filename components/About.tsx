const About = () => {
  return (
    <section id="about" className="py-24 relative grain">
      <div className="container max-w-3xl mx-auto px-4">
        <h2 className="font-gothic text-5xl md:text-6xl text-primary text-glow-red text-center mb-12">
          关于
        </h2>
        <div className="space-y-6 text-muted-foreground leading-relaxed text-center">
          <p>
            Nocturn 成立于 2019 年的冰冷冬夜。我们从北欧黑金属的原始精神中汲取灵感，
            将大气键盘与粗粝的吉他音墙融合，创造出属于我们自己的黑暗之声。
          </p>
          <p>
            我们的音乐探索自然的荒芜、存在的虚无与古老的神秘主义。
            每一首曲目都是一次穿越黑暗森林的旅程，一次与内心深处对话的仪式。
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center mt-16 gap-4">
          <div className="h-px w-16 bg-primary/30" />
          <span className="text-primary text-xl">✧</span>
          <div className="h-px w-16 bg-primary/30" />
        </div>

        {/* Members */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 text-center">
          {[
            { name: "寒霜", role: "主唱 / 词作" },
            { name: "暗影", role: "吉他" },
            { name: "虚空", role: "贝斯 / 键盘" },
            { name: "灰烬", role: "鼓" },
          ].map((member) => (
            <div key={member.name}>
              <p className="font-gothic text-2xl text-foreground">{member.name}</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
