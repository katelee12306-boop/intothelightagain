import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import MusicWidget from "@/components/MusicWidget";
import SiteFooter from "@/components/SiteFooter";
import BlogEditor from "@/components/BlogEditor";
import bgBlog from "@/assets/bg-blog-new.png";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Category = "article" | "book" | "album";
type SortBy = "newest" | "oldest" | "title";

const categoryLabels: Record<Category, string> = {
  article: "文章",
  book: "书籍",
  album: "专辑",
};

const sortLabels: Record<SortBy, string> = {
  newest: "最新",
  oldest: "最早",
  title: "标题",
};

const fallbackPosts = [
  {
    id: "fb-1",
    date: "2024.12.15",
    created_at: "2024-12-15",
    title: "黑金属的精神内核：从Euronymous到今天",
    excerpt: "回顾黑金属运动的思想根源，以及它在当代的演变与意义。黑金属从来不只是一种音乐风格，它是一种态度...",
    content: "回顾黑金属运动的思想根源，以及它在当代的演变与意义。黑金属从来不只是一种音乐风格，它是一种态度，一种对主流文化的彻底反叛。从早期挪威场景到如今遍布全球的地下运动，黑金属始终保持着它的核心精神：真实、极端、不妥协。",
    category: "article" as Category,
    cover_image_url: null as string | null,
    isFallback: true,
  },
  {
    id: "fb-2",
    date: "2024.09.20",
    created_at: "2024-09-20",
    title: "Burzum《Filosofem》：极简主义的极端表达",
    excerpt: "为什么这张只用了一把失真吉他和一台键盘录制的专辑，能成为黑金属史上最重要的作品之一...",
    content: "Filosofem是Burzum最具影响力的专辑之一。Varg Vikernes用极其简陋的设备创造出了一种催眠般的音乐体验。专辑中的每一首歌都像是一段冥想，将听众带入冰冷而辽阔的北欧荒野。",
    category: "album" as Category,
    cover_image_url: null as string | null,
    isFallback: true,
  },
  {
    id: "fb-3",
    date: "2024.06.01",
    created_at: "2024-06-01",
    title: "挪威黑金属场景的兴衰",
    excerpt: "从Helvete唱片店到教堂纵火案，挪威黑金属场景如何从地下运动演变为文化现象...",
    content: "挪威黑金属场景的故事是音乐史上最黑暗、最引人入胜的篇章之一。从奥斯陆的Helvete唱片店开始，一群年轻人创造了一种全新的音乐形式，同时也引发了一系列震惊世界的事件。",
    category: "article" as Category,
    cover_image_url: null as string | null,
    isFallback: true,
  },
  {
    id: "fb-4",
    date: "2024.03.10",
    created_at: "2024-03-10",
    title: "大气黑金属的崛起：从Wolves in the Throne Room到Alcest",
    excerpt: "当黑金属遇到后摇和shoegaze，一种新的声音美学诞生了...",
    content: "大气黑金属代表了黑金属最具创新性的分支之一。它将传统黑金属的侵略性与后摇的空间感结合在一起，创造出既残暴又美丽的音乐。",
    category: "album" as Category,
    cover_image_url: null as string | null,
    isFallback: true,
  },
  {
    id: "fb-5",
    date: "2024.01.05",
    created_at: "2024-01-05",
    title: "关于录音：黑金属的lo-fi美学",
    excerpt: "为什么黑金属乐队故意追求低保真的录音质量？这种选择背后的哲学与美学思考...",
    content: "低保真录音是黑金属美学的核心组成部分。这不仅仅是因为早期乐队缺乏录音预算，更是一种有意识的美学选择。粗糙的音质创造出一种原始的、不可复制的氛围。",
    category: "book" as Category,
    cover_image_url: null as string | null,
    isFallback: true,
  },
];

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("article");
  const [showEditor, setShowEditor] = useState(false);
  const [sortBy, setSortBy] = useState<SortBy>("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [manageMode, setManageMode] = useState(false);
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);
  const [clickedImageId, setClickedImageId] = useState<string | null>(null);
  const [hiddenFallbacks, setHiddenFallbacks] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("hidden-fallback-posts") || "[]");
    } catch { return []; }
  });
  const expandedRef = useRef<HTMLDivElement | null>(null);
  const queryClient = useQueryClient();

  const { data: dbPosts, refetch } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("blog_posts").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blog-posts"] });
      toast.success("文章已删除");
    },
    onError: (err) => {
      toast.error("删除失败: " + (err as Error).message);
    },
  });

  const hideFallback = (id: string) => {
    const next = [...hiddenFallbacks, id];
    setHiddenFallbacks(next);
    localStorage.setItem("hidden-fallback-posts", JSON.stringify(next));
    toast.success("文章已隐藏");
  };

  const handleDelete = (post: { id: string; isFallback: boolean }) => {
    if (!confirm("确定要删除这篇文章吗？")) return;
    if (post.isFallback) {
      hideFallback(post.id);
    } else {
      deleteMutation.mutate(post.id);
    }
  };

  const allPosts = [
    ...(dbPosts?.map((p) => ({
      id: p.id,
      date: new Date(p.created_at).toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" }).replace(/\//g, "."),
      created_at: p.created_at,
      title: p.title,
      excerpt: p.excerpt || p.content.slice(0, 100) + "...",
      content: p.content,
      category: p.category as Category,
      cover_image_url: p.cover_image_url,
      isFallback: false,
    })) || []),
    ...fallbackPosts.filter((p) => !hiddenFallbacks.includes(p.id)),
  ];

  let filteredPosts = allPosts.filter((p) => p.category === activeCategory);

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filteredPosts = filteredPosts.filter(
      (p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)
    );
  }

  filteredPosts.sort((a, b) => {
    if (sortBy === "newest") return b.created_at.localeCompare(a.created_at);
    if (sortBy === "oldest") return a.created_at.localeCompare(b.created_at);
    return a.title.localeCompare(b.title);
  });

  useEffect(() => {
    if (expandedPostId && expandedRef.current) {
      expandedRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [expandedPostId]);

  const handleImageClick = (id: string) => {
    setClickedImageId(id);
    setTimeout(() => setClickedImageId(null), 600);
  };

  return (
    <>
      <style>{`
        .blog-page {
          --black: #0d0d0d;
          --white: #f2efe8;
          --off-white: #ddd8ce;
          --crimson: #cc0000;
          --font-display: 'Anton', sans-serif;
          --font-body: 'Special Elite', serif;
          --font-mono: 'Share Tech Mono', monospace;
          min-height: 100vh;
          background: var(--black);
          color: var(--white);
          -webkit-font-smoothing: antialiased;
          position: relative;
          padding-bottom: 50px;
        }
        .blog-page::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.065;
          pointer-events: none;
          z-index: 9999;
          mix-blend-mode: multiply;
        }
        .blog-inner {
          max-width: min(900px, 100%);
          margin: 0 auto;
          min-height: 100vh;
          border-left: 2px solid var(--white);
          border-right: 2px solid var(--white);
          position: relative;
          z-index: 10;
        }
        @media (min-width: 700px) {
          .blog-inner { max-width: min(900px, 100%); }
        }
        .blog-cover-img {
          transition: filter 0.4s ease;
          filter: grayscale(1) contrast(1.1);
        }
        .blog-cover-img.color-flash {
          filter: grayscale(0) contrast(1.2) saturate(1.5) hue-rotate(330deg);
        }
        .blog-expanded-content {
          font-family: 'Special Elite', serif;
          font-size: 14px;
          line-height: 2;
          color: rgba(242,239,232,0.8);
          padding: 20px 22px;
          border-top: 2px solid var(--white);
          margin-top: 14px;
          animation: blog-expand-in 0.5s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes blog-expand-in {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Article entrance animation */
        .blog-article-enter {
          animation: blog-article-in 0.6s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes blog-article-in {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Cover image parallax shimmer */
        .blog-cover-img {
          transition: filter 0.4s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1) !important;
        }
        .blog-cover-wrap:hover .blog-cover-img {
          transform: scale(1.06);
        }

        /* Glitch title on hover */
        .blog-title-text {
          display: inline-block;
          transition: letter-spacing 0.3s ease;
        }
        .blog-title-text:hover {
          letter-spacing: 0.04em;
          color: #f2efe8;
        }

        /* Red bleed line animation on article hover */
        .blog-article-row {
          position: relative;
          transition: background 0.3s;
        }
        .blog-article-row::after {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 0;
          background: rgba(204,0,0,0.08);
          transition: width 0.4s cubic-bezier(0.22,1,0.36,1);
          pointer-events: none;
          z-index: 0;
        }
        .blog-article-row:hover::after {
          width: 100%;
        }

        /* Scanline flicker on bg image */
        .blog-bg-scanline {
          position: fixed;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent 0px, transparent 3px,
            rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 4px
          );
          pointer-events: none;
          z-index: 2;
          animation: scanline-drift 12s linear infinite;
        }
        @keyframes scanline-drift {
          from { background-position-y: 0; }
          to   { background-position-y: 100px; }
        }

        /* Category button pulse on active */
        .cat-btn-active {
          animation: cat-pulse 2s ease infinite;
        }
        @keyframes cat-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(204,0,0,0.4); }
          50%       { box-shadow: 0 0 0 4px rgba(204,0,0,0); }
        }

        /* Crimson drip line at top of page */
        .blog-drip-line {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, #cc0000 30%, #cc0000 70%, transparent 100%);
          z-index: 600;
          animation: drip-pulse 3s ease infinite;
        }
        @keyframes drip-pulse {
          0%, 100% { opacity: 0.6; transform: scaleX(1); }
          50%       { opacity: 1; transform: scaleX(1.02); }
        }
      `}</style>
      <div className="blog-page">
        {/* Background */}
        <div className="fixed inset-0">
          <img
            src={bgBlog}
            alt="Dark portrait"
            className="w-full h-full object-cover opacity-30"
            loading="lazy"
            width={1920}
            height={1080}
          />
        </div>

        <div className="blog-drip-line" />
        <div className="blog-bg-scanline" />
        <MusicWidget />
        <Navbar />

        <div className="blog-inner">
          {/* Title */}
          <div style={{ paddingTop: "62px", borderBottom: "2px solid #f2efe8" }}>
            <div style={{ padding: "0 22px" }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                style={{ display: "block", width: "100%" }}
              >
                <text x="0" y="42" fontFamily="Anton,sans-serif" fontWeight="900"
                  fontSize="44" fill="#f2efe8"
                  textLength="100%" lengthAdjust="spacingAndGlyphs">ARTICLES &</text>
                <text x="0" y="92" fontFamily="Anton,sans-serif" fontWeight="900"
                  fontSize="52" fill="#f2efe8"
                  textLength="100%" lengthAdjust="spacingAndGlyphs">THOUGHTS</text>
              </svg>
            </div>
          </div>

          {/* Controls */}
          <div style={{ borderBottom: "2px solid #f2efe8", padding: "16px 22px" }}>
            {/* Category toggles */}
            <div className="flex justify-center gap-1 mb-3">
              {(Object.keys(categoryLabels) as Category[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: "9px",
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                    padding: "8px 18px",
                    border: "2px solid",
                    borderColor: activeCategory === cat ? "#cc0000" : "#f2efe8",
                    background: activeCategory === cat ? "#cc0000" : "transparent",
                    color: activeCategory === cat ? "#f2efe8" : "rgba(242,239,232,0.6)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  {categoryLabels[cat]}
                </button>
              ))}
            </div>

            {/* Search + Sort + Manage */}
            <div className="flex items-center gap-2 flex-wrap">
              <input
                type="text"
                placeholder="搜索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: "9px",
                  letterSpacing: "2px",
                  padding: "7px 12px",
                  border: "2px solid #f2efe8",
                  background: "transparent",
                  color: "#f2efe8",
                  outline: "none",
                  flex: "1",
                  minWidth: "80px",
                }}
              />
              <div className="flex gap-0">
                {(Object.keys(sortLabels) as SortBy[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSortBy(s)}
                    style={{
                      fontFamily: "'Share Tech Mono', monospace",
                      fontSize: "8px",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      padding: "7px 10px",
                      border: "2px solid",
                      borderColor: sortBy === s ? "#cc0000" : "#f2efe8",
                      background: sortBy === s ? "rgba(204,0,0,0.15)" : "transparent",
                      color: sortBy === s ? "#cc0000" : "rgba(242,239,232,0.4)",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {sortLabels[s]}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setManageMode(!manageMode)}
                style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: "8px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  padding: "7px 12px",
                  border: "2px solid",
                  borderColor: manageMode ? "#cc0000" : "#f2efe8",
                  background: manageMode ? "rgba(204,0,0,0.15)" : "transparent",
                  color: manageMode ? "#cc0000" : "rgba(242,239,232,0.5)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {manageMode ? "✕ 退出" : "⚙ 管理"}
              </button>
              <button
                onClick={() => setShowEditor(true)}
                style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: "8px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  padding: "7px 12px",
                  border: "2px solid #cc0000",
                  background: "transparent",
                  color: "#cc0000",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                ✦ 写作
              </button>
            </div>
          </div>

          {/* Posts */}
          <div>
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                ref={expandedPostId === post.id ? expandedRef : null}
                style={{ borderBottom: "2px solid #f2efe8", padding: "16px 22px" }}
              >
                <div className="flex gap-4">
                  {/* Cover */}
                  <div
                    className="flex-shrink-0 overflow-hidden cursor-pointer"
                    style={{
                      width: "90px",
                      height: "90px",
                      border: "2px solid #f2efe8",
                      background: "rgba(242,239,232,0.05)",
                    }}
                    onClick={() => handleImageClick(post.id)}
                  >
                    {post.cover_image_url ? (
                      <img
                        src={post.cover_image_url}
                        alt={post.title}
                        className={`w-full h-full object-cover blog-cover-img ${clickedImageId === post.id ? "color-flash" : ""}`}
                      />
                    ) : (
                      <div
                        className={`w-full h-full flex items-center justify-center blog-cover-img ${clickedImageId === post.id ? "color-flash" : ""}`}
                        style={{
                          color: "rgba(242,239,232,0.15)",
                          fontFamily: "'Anton', sans-serif",
                          fontSize: "24px",
                        }}
                      >
                        ✦
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <p
                        style={{
                          fontFamily: "'Share Tech Mono', monospace",
                          fontSize: "8px",
                          color: "rgba(242,239,232,0.35)",
                          letterSpacing: "3px",
                          textTransform: "uppercase",
                          marginBottom: "4px",
                        }}
                      >
                        {post.date}
                      </p>
                      {manageMode && (
                        <button
                          onClick={() => handleDelete(post)}
                          style={{
                            fontFamily: "'Share Tech Mono', monospace",
                            fontSize: "7px",
                            letterSpacing: "2px",
                            padding: "2px 8px",
                            border: "2px solid #cc0000",
                            background: "transparent",
                            color: "#cc0000",
                            cursor: "pointer",
                            marginBottom: "4px",
                          }}
                        >
                          删除
                        </button>
                      )}
                    </div>
                    <h2
                      style={{
                        fontFamily: "'Special Elite', serif",
                        fontSize: "15px",
                        color: "#f2efe8",
                        lineHeight: 1.4,
                      }}
                    >
                      {post.title}
                    </h2>
                    <p
                      className="line-clamp-2"
                      style={{
                        fontFamily: "'Special Elite', serif",
                        fontSize: "11px",
                        color: "rgba(242,239,232,0.45)",
                        marginTop: "6px",
                        lineHeight: 1.6,
                      }}
                    >
                      {post.excerpt}
                    </p>
                    <button
                      onClick={() =>
                        setExpandedPostId(expandedPostId === post.id ? null : post.id)
                      }
                      style={{
                        display: "inline-block",
                        marginTop: "8px",
                        fontFamily: "'Share Tech Mono', monospace",
                        fontSize: "8px",
                        color: "#cc0000",
                        letterSpacing: "3px",
                        textTransform: "uppercase",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                      }}
                    >
                      {expandedPostId === post.id ? "收起 ↑" : "阅读全文 →"}
                    </button>
                  </div>
                </div>

                {expandedPostId === post.id && (
                  <div className="blog-expanded-content">
                    {post.content}
                  </div>
                )}
              </article>
            ))}

            {filteredPosts.length === 0 && (
              <p
                className="py-20 text-center"
                style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: "10px",
                  color: "rgba(242,239,232,0.25)",
                  letterSpacing: "3px",
                }}
              >
                暂无内容
              </p>
            )}
          </div>
        </div>

        <SiteFooter />

        {showEditor && (
          <BlogEditor
            onClose={() => setShowEditor(false)}
            onPublished={() => {
              refetch();
              setShowEditor(false);
            }}
          />
        )}
      </div>
    </>
  );
};

export default BlogPage;
