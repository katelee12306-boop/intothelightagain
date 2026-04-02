import { useState, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";

type Category = "article" | "book" | "album";

const categoryLabels: Record<Category, string> = {
  article: "文章",
  book: "书籍",
  album: "专辑",
};

interface BlogEditorProps {
  onClose: () => void;
  onPublished: () => void;
}

const BlogEditor = ({ onClose, onPublished }: BlogEditorProps) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState<Category>("article");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handlePublish = async () => {
    if (!title.trim() || !content.trim()) return;
    setPublishing(true);

    try {
      let coverUrl: string | null = null;

      if (coverFile) {
        const ext = coverFile.name.split(".").pop();
        const path = `covers/${Date.now()}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("blog-images")
          .upload(path, coverFile);
        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from("blog-images")
          .getPublicUrl(path);
        coverUrl = urlData.publicUrl;
      }

      const { error } = await supabase.from("blog_posts").insert({
        title: title.trim(),
        content: content.trim(),
        excerpt: excerpt.trim() || content.trim().slice(0, 120),
        category,
        cover_image_url: coverUrl,
      });

      if (error) throw error;
      onPublished();
    } catch (err) {
      console.error("Publish failed:", err);
      alert("发布失败，请重试");
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 backdrop-blur-sm p-4">
      <div className="bg-foreground border border-background/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-gothic text-3xl text-background">写作</h2>
          <button
            onClick={onClose}
            className="text-background/50 hover:text-background text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Category */}
        <div className="flex gap-1 mb-6">
          {(Object.keys(categoryLabels) as Category[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 text-xs font-sans uppercase tracking-[0.15em] border transition-all ${
                category === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-background/50 border-background/20 hover:text-background"
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        {/* Cover image */}
        <div
          onClick={() => fileRef.current?.click()}
          className="mb-6 border border-dashed border-background/20 h-40 flex items-center justify-center cursor-pointer hover:border-background/40 transition-colors overflow-hidden"
        >
          {coverPreview ? (
            <img src={coverPreview} alt="Cover" className="w-full h-full object-cover" />
          ) : (
            <span className="text-background/30 text-sm font-sans tracking-widest">
              + 上传封面图片
            </span>
          )}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Title */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="标题"
          className="w-full bg-transparent border-b border-background/20 text-background text-2xl font-gothic py-3 mb-4 outline-none placeholder:text-background/20 focus:border-primary transition-colors"
        />

        {/* Excerpt */}
        <input
          type="text"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          placeholder="摘要（可选）"
          className="w-full bg-transparent border-b border-background/20 text-background/70 text-sm py-2 mb-6 outline-none placeholder:text-background/20 focus:border-primary transition-colors"
        />

        {/* Content */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="正文内容..."
          rows={12}
          className="w-full bg-transparent border border-background/10 text-background/80 text-sm p-4 mb-8 outline-none placeholder:text-background/20 focus:border-primary transition-colors resize-none"
        />

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-sans uppercase tracking-[0.15em] text-background/50 hover:text-background transition-colors"
          >
            取消
          </button>
          <button
            onClick={handlePublish}
            disabled={publishing || !title.trim() || !content.trim()}
            className="px-6 py-2 text-xs font-sans uppercase tracking-[0.15em] bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {publishing ? "发布中..." : "发布"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogEditor;
