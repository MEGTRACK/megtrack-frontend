"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  FileText,
  Check,
  AlertCircle,
  X,
  AlignLeft,
  Heading,
  List,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Table as TableIcon,
} from "lucide-react";
import {
  type AdminBlogBlock,
  type AdminBlogPost,
  getStoredBlogs,
  saveStoredBlogs,
  seedDefaultBlogs,
} from "@/lib/blogStore";
import {
  fetchBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from "@/lib/api";

const BLOG_CATEGORIES = [
  { id: "guides", label: "Shipping Guides" },
  { id: "customs", label: "Customs & Compliance" },
  { id: "packing", label: "Packing & Prep" },
  { id: "logistics", label: "International Logistics" },
  { id: "news", label: "Company News" },
];

function ImageField({
  value,
  onChange,
  placeholder = "Image URL or upload to Cloudinary",
  label,
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  label?: string;
}) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const cloudName =
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "ee65ybpc";
    const uploadPreset =
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "Megtrack-blogs";

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );
      const data = await res.json();
      if (!res.ok || !data.secure_url) {
        throw new Error(data?.error?.message || "Cloudinary upload failed");
      }
      onChange(data.secure_url);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-xs font-bold text-[#5c5458] uppercase">
          {label}
        </label>
      )}
      <div className="flex gap-2">
        <input
          type="text"
          className="flex-1 border border-[#e6e1e2] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#d1293b] bg-white text-[#211414]"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <label className="flex items-center justify-center px-3.5 py-2 bg-[#211414] hover:bg-[#d1293b] border border-[#211414] hover:border-[#d1293b] rounded-lg cursor-pointer text-xs font-bold text-white transition-colors whitespace-nowrap select-none shadow-sm">
          {uploading ? "Uploading..." : "Upload File"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFile}
            disabled={uploading}
          />
        </label>
      </div>
    </div>
  );
}

export default function BlogManager() {
  const [blogs, setBlogs] = useState<AdminBlogPost[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<AdminBlogPost | null>(null);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);

  // Form fields
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("guides");
  const [tag, setTag] = useState("Shipping Guides");
  const [icon, setIcon] = useState("🇦🇺");
  const [description, setDescription] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [readTime, setReadTime] = useState("5 min");
  const [featured, setFeatured] = useState(false);
  const [publishedDate, setPublishedDate] = useState("");
  const [authorName, setAuthorName] = useState("MEGTRACK Team");
  const [authorInitials, setAuthorInitials] = useState("MT");
  const [activeBannerTab, setActiveBannerTab] = useState<
    "desktop" | "mobile" | "preview"
  >("desktop");
  const [bannerImage, setBannerImage] = useState("");
  const [bannerImageAlt, setBannerImageAlt] = useState("");
  const [mobileBannerImage, setMobileBannerImage] = useState("");
  const [mobileBannerImageAlt, setMobileBannerImageAlt] = useState("");
  const [previewImage, setPreviewImage] = useState("");
  const [previewImageAlt, setPreviewImageAlt] = useState("");
  const [contentBlocks, setContentBlocks] = useState<AdminBlogBlock[]>([]);
  const [insertTarget, setInsertTarget] = useState<{
    index: number;
    pos: "above" | "below";
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const remote = await fetchBlogs();
        if (!cancelled && Array.isArray(remote)) {
          const seededList = seedDefaultBlogs();
          const mapped: AdminBlogPost[] = remote.map((b) => {
            const seeded = seededList.find((s) => s.slug === b.slug);
            const hasMedia =
              Array.isArray(b.content) &&
              b.content.some(
                (blk) => blk.type === "image" || blk.type === "slideshow"
              );
            const useSeededContent =
              seeded &&
              !hasMedia &&
              (!Array.isArray(b.content) ||
                (b.content.length <= 1 &&
                  seeded.content.length > b.content.length));
            return {
              ...b,
              id: b._id || b.id || b.slug,
              content: useSeededContent ? seeded.content : b.content,
            };
          });
          setBlogs(mapped);
          saveStoredBlogs(mapped);
          return;
        }
      } catch {
        // fallback to local store if backend is offline
      }
      if (!cancelled) {
        const loaded = getStoredBlogs();
        setBlogs(loaded);
        saveStoredBlogs(loaded);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const persistBlogs = (next: AdminBlogPost[]) => {
    setBlogs(next);
    saveStoredBlogs(next);
  };

  const showMsg = (text: string, type: "success" | "error") => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 4000);
  };

  const handleOpenNewForm = () => {
    setEditingBlog(null);
    setTitle("");
    setSlug("");
    setCategory("guides");
    setTag("Shipping Guides");
    setIcon("🇦🇺");
    setDescription("");
    setMetaTitle("");
    setMetaDescription("");
    setReadTime("5 min");
    setFeatured(false);
    setPublishedDate(
      new Date().toLocaleDateString("en-AU", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    );
    setAuthorName("MEGTRACK Team");
    setAuthorInitials("MT");
    setBannerImage("");
    setBannerImageAlt("");
    setMobileBannerImage("");
    setMobileBannerImageAlt("");
    setPreviewImage("");
    setPreviewImageAlt("");
    setActiveBannerTab("desktop");
    setContentBlocks([{ type: "paragraph", text: "", layout: "none" }]);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (blog: AdminBlogPost) => {
    setEditingBlog(blog);
    setTitle(blog.title);
    setSlug(blog.slug);
    setCategory(blog.category);
    setTag(blog.tag);
    setIcon(blog.icon || "🇦🇺");
    setDescription(blog.description);
    setMetaTitle(blog.metaTitle || "");
    setMetaDescription(blog.metaDescription || "");
    setReadTime(blog.readTime || "5 min");
    setFeatured(Boolean(blog.featured));
    setPublishedDate(blog.publishedDate);
    setAuthorName(blog.author?.name || "MEGTRACK Team");
    setAuthorInitials(blog.author?.avatarInitials || "MT");
    setBannerImage(blog.bannerImage || "");
    setBannerImageAlt(blog.bannerImageAlt || "");
    setMobileBannerImage(blog.mobileBannerImage || "");
    setMobileBannerImageAlt(blog.mobileBannerImageAlt || "");
    setPreviewImage(blog.previewImage || "");
    setPreviewImageAlt(blog.previewImageAlt || "");
    setActiveBannerTab("desktop");
    setContentBlocks(
      blog.content?.length
        ? blog.content
        : [{ type: "paragraph", text: "", layout: "none" }]
    );
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    try {
      await deleteBlog(id);
    } catch {
      // ignore if local-only seed
    }
    persistBlogs(blogs.filter((b) => b.id !== id));
    showMsg("Blog post deleted", "success");
  };

  const addBlock = (
    type: AdminBlogBlock["type"],
    insertIndex?: number
  ) => {
    const block: AdminBlogBlock = { type };
    if (type === "paragraph") {
      block.text = "";
      block.layout = "none";
      block.src = "";
      block.alt = "";
      block.caption = "";
    } else if (type === "heading") {
      block.text = "";
      block.style = "h2";
    } else if (type === "callout") {
      block.text = "";
    } else if (type === "list") {
      block.items = [""];
      block.style = "bullet";
    } else if (type === "image") {
      block.src = "";
      block.alt = "";
      block.caption = "";
    } else if (type === "slideshow") {
      block.images = [{ src: "", alt: "", caption: "" }];
    } else if (type === "table") {
      block.tableData = [
        ["Header 1", "Header 2"],
        ["Row 1 Col 1", "Row 1 Col 2"],
      ];
    }
    if (typeof insertIndex === "number") {
      const next = [...contentBlocks];
      next.splice(insertIndex, 0, block);
      setContentBlocks(next);
    } else {
      setContentBlocks([...contentBlocks, block]);
    }
    setInsertTarget(null);
  };

  const removeBlock = (index: number) => {
    setContentBlocks(contentBlocks.filter((_, idx) => idx !== index));
  };

  const moveBlock = (index: number, direction: "up" | "down") => {
    if (direction === "up" && index === 0) return;
    if (direction === "down" && index === contentBlocks.length - 1) return;
    const next = [...contentBlocks];
    const target = direction === "up" ? index - 1 : index + 1;
    [next[index], next[target]] = [next[target], next[index]];
    setContentBlocks(next);
  };

  const updateBlock = (index: number, patch: Partial<AdminBlogBlock>) => {
    const next = [...contentBlocks];
    next[index] = { ...next[index], ...patch };
    setContentBlocks(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const generatedSlug =
      slug.trim() ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const bodyPayload: Omit<AdminBlogPost, "id"> = {
      slug: generatedSlug,
      category,
      tag,
      icon,
      title,
      description,
      metaTitle,
      metaDescription,
      readTime,
      featured,
      publishedDate,
      bannerImage,
      bannerImageAlt,
      mobileBannerImage,
      mobileBannerImageAlt,
      previewImage,
      previewImageAlt,
      author: {
        name: authorName,
        avatarInitials: authorInitials || "MT",
      },
      content: contentBlocks,
    };

    try {
      if (editingBlog) {
        const updated = await updateBlog(editingBlog.id, bodyPayload);
        const mapped: AdminBlogPost = {
          ...updated,
          id: updated._id || editingBlog.id,
        };
        persistBlogs(blogs.map((b) => (b.id === editingBlog.id ? mapped : b)));
        showMsg("Blog updated successfully!", "success");
      } else {
        const created = await createBlog(bodyPayload);
        const mapped: AdminBlogPost = {
          ...created,
          id: created._id || `blog-${Date.now()}`,
        };
        persistBlogs([mapped, ...blogs]);
        showMsg("Blog created successfully!", "success");
      }
      setIsFormOpen(false);
    } catch (err) {
      showMsg(
        err instanceof Error ? err.message : "Failed to save blog post",
        "error"
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-[#e6e1e2] shadow-sm space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#e6e1e2]">
          <div>
            <h2 className="text-xl font-bold text-[#211414] m-0">
              Blog Manager
            </h2>
            <p className="mt-1 text-xs text-[#5c5458] m-0">
              Publish shipping guides, customs updates, and announcements for MEGTRACK.
            </p>
          </div>
          {!isFormOpen && (
            <button
              type="button"
              onClick={handleOpenNewForm}
              className="bg-[#d1293b] text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-[#b81f31] transition shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <Plus size={16} />
              Create Blog
            </button>
          )}
        </div>

        {/* Feedback Banner */}
        {message && (
          <div
            className={`p-4 rounded-xl flex items-center gap-3 border text-sm font-semibold ${
              message.type === "success"
                ? "bg-[#1e7a4f]/10 text-[#1e7a4f] border-[#1e7a4f]/25"
                : "bg-[#d1293b]/10 text-[#b81f31] border-[#d1293b]/25"
            }`}
          >
            {message.type === "success" ? (
              <Check size={18} className="shrink-0" />
            ) : (
              <AlertCircle size={18} className="shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {isFormOpen ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-between items-center border-b border-[#e6e1e2] pb-4">
              <div>
                <h3 className="text-lg font-bold text-[#211414] m-0">
                  {editingBlog ? "Edit Blog Post" : "New Blog Post"}
                </h3>
                <p className="text-xs text-[#5c5458] mt-0.5 m-0">
                  Fill in the details below to configure your article.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="text-[#5c5458] hover:text-[#211414] p-1.5 rounded-lg hover:bg-[#f5f5f6] transition cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                  Title <span className="text-[#d1293b]">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none text-sm text-[#211414]"
                  placeholder="e.g. Complete Guide: Shipping India to Australia"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                  Slug (URL endpoint)
                </label>
                <input
                  type="text"
                  className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none text-xs font-mono text-[#211414]"
                  placeholder="auto-generated if left blank"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                  Category
                </label>
                <select
                  className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none bg-white text-sm text-[#211414]"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    const found = BLOG_CATEGORIES.find(
                      (c) => c.id === e.target.value
                    );
                    if (found) setTag(found.label);
                  }}
                >
                  {BLOG_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                  Category Tag <span className="text-[#d1293b]">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none text-sm text-[#211414]"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                  Icon / Emoji <span className="text-[#d1293b]">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none text-sm text-[#211414]"
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                  Read Time <span className="text-[#d1293b]">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none text-sm text-[#211414]"
                  value={readTime}
                  onChange={(e) => setReadTime(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                  Author Name <span className="text-[#d1293b]">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none text-sm text-[#211414]"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                  Author Initials <span className="text-[#d1293b]">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={3}
                  className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none text-sm text-[#211414] uppercase"
                  value={authorInitials}
                  onChange={(e) =>
                    setAuthorInitials(
                      e.target.value.replace(/[^A-Za-z]/g, "").toUpperCase()
                    )
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                  Published Date <span className="text-[#d1293b]">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none text-sm text-[#211414]"
                  value={publishedDate}
                  onChange={(e) => setPublishedDate(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                Short Summary / Description{" "}
                <span className="text-[#d1293b]">*</span>
              </label>
              <textarea
                required
                rows={2}
                className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none text-sm text-[#211414]"
                placeholder="Provide a quick snippet that displays on the blog card..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                  Meta Title (SEO)
                </label>
                <input
                  type="text"
                  className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none text-sm text-[#211414]"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#211414] uppercase mb-1.5">
                  Meta Description (SEO)
                </label>
                <input
                  type="text"
                  className="w-full border border-[#e6e1e2] rounded-xl px-3.5 py-2.5 focus:border-[#d1293b] focus:outline-none text-sm text-[#211414]"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                />
              </div>
            </div>

            {/* Banner Images */}
            <div className="p-4 rounded-xl bg-[#f5f5f6] border border-[#e6e1e2] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#211414] uppercase">
                  Banner &amp; Preview Images (Optional)
                </span>
                <div className="flex bg-white rounded-lg p-1 border border-[#e6e1e2]">
                  {(["desktop", "mobile", "preview"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveBannerTab(tab)}
                      className={`px-3 py-1 text-xs font-bold rounded-md capitalize transition cursor-pointer ${
                        activeBannerTab === tab
                          ? "bg-[#211414] text-white"
                          : "text-[#5c5458] hover:text-[#211414]"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {activeBannerTab === "desktop" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <ImageField
                    label="Desktop Banner URL"
                    value={bannerImage}
                    onChange={setBannerImage}
                  />
                  <div>
                    <label className="block text-xs font-bold text-[#5c5458] uppercase mb-1">
                      Desktop Alt Text
                    </label>
                    <input
                      type="text"
                      className="w-full border border-[#e6e1e2] rounded-lg px-3 py-2 text-sm bg-white"
                      value={bannerImageAlt}
                      onChange={(e) => setBannerImageAlt(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {activeBannerTab === "mobile" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <ImageField
                    label="Mobile Banner URL"
                    value={mobileBannerImage}
                    onChange={setMobileBannerImage}
                  />
                  <div>
                    <label className="block text-xs font-bold text-[#5c5458] uppercase mb-1">
                      Mobile Alt Text
                    </label>
                    <input
                      type="text"
                      className="w-full border border-[#e6e1e2] rounded-lg px-3 py-2 text-sm bg-white"
                      value={mobileBannerImageAlt}
                      onChange={(e) => setMobileBannerImageAlt(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {activeBannerTab === "preview" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <ImageField
                    label="Card Preview Image URL"
                    value={previewImage}
                    onChange={setPreviewImage}
                  />
                  <div>
                    <label className="block text-xs font-bold text-[#5c5458] uppercase mb-1">
                      Preview Alt Text
                    </label>
                    <input
                      type="text"
                      className="w-full border border-[#e6e1e2] rounded-lg px-3 py-2 text-sm bg-white"
                      value={previewImageAlt}
                      onChange={(e) => setPreviewImageAlt(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#211414] cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="accent-[#d1293b] w-4 h-4"
              />
              Mark as Featured Article
            </label>

            {/* Content Blocks Builder */}
            <div className="space-y-4 border-t border-[#e6e1e2] pt-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#211414] uppercase tracking-wider m-0">
                  Article Content Blocks ({contentBlocks.length})
                </h3>
              </div>

              <div className="space-y-3">
                {contentBlocks.map((block, idx) => {
                  const badgeColors: Record<AdminBlogBlock["type"], string> = {
                    paragraph: "bg-blue-600 text-white",
                    heading: "bg-amber-600 text-white",
                    list: "bg-teal-600 text-white",
                    callout: "bg-[#d1293b] text-white",
                    image: "bg-emerald-600 text-white",
                    slideshow: "bg-violet-600 text-white",
                    table: "bg-cyan-600 text-white",
                    divider: "bg-slate-600 text-white",
                  };
                  const renderInsertPicker = (targetIdx: number) => (
                    <div className="p-3 rounded-xl border border-dashed border-[#d1293b]/40 bg-white flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-[#211414] mr-1">
                        Insert:
                      </span>
                      <button
                        type="button"
                        onClick={() => addBlock("paragraph", targetIdx)}
                        className="bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 text-[11px] px-2.5 py-1 rounded-md font-bold cursor-pointer"
                      >
                        Paragraph
                      </button>
                      <button
                        type="button"
                        onClick={() => addBlock("heading", targetIdx)}
                        className="bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 text-[11px] px-2.5 py-1 rounded-md font-bold cursor-pointer"
                      >
                        Heading
                      </button>
                      <button
                        type="button"
                        onClick={() => addBlock("list", targetIdx)}
                        className="bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200 text-[11px] px-2.5 py-1 rounded-md font-bold cursor-pointer"
                      >
                        List
                      </button>
                      <button
                        type="button"
                        onClick={() => addBlock("callout", targetIdx)}
                        className="bg-rose-50 text-[#d1293b] hover:bg-rose-100 border border-rose-200 text-[11px] px-2.5 py-1 rounded-md font-bold cursor-pointer"
                      >
                        Callout
                      </button>
                      <button
                        type="button"
                        onClick={() => addBlock("image", targetIdx)}
                        className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-[11px] px-2.5 py-1 rounded-md font-bold cursor-pointer"
                      >
                        Image
                      </button>
                      <button
                        type="button"
                        onClick={() => addBlock("slideshow", targetIdx)}
                        className="bg-violet-50 text-violet-700 hover:bg-violet-100 border border-violet-200 text-[11px] px-2.5 py-1 rounded-md font-bold cursor-pointer"
                      >
                        Slideshow
                      </button>
                      <button
                        type="button"
                        onClick={() => addBlock("table", targetIdx)}
                        className="bg-cyan-50 text-cyan-700 hover:bg-cyan-100 border border-cyan-200 text-[11px] px-2.5 py-1 rounded-md font-bold cursor-pointer"
                      >
                        Table
                      </button>
                      <button
                        type="button"
                        onClick={() => addBlock("divider", targetIdx)}
                        className="bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300 text-[11px] px-2.5 py-1 rounded-md font-bold cursor-pointer"
                      >
                        Divider
                      </button>
                      <button
                        type="button"
                        onClick={() => setInsertTarget(null)}
                        className="ml-auto text-[11px] font-semibold text-[#5c5458] hover:text-[#211414] px-2 py-1 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  );

                  return (
                  <div key={idx} className="space-y-2">
                    {insertTarget?.index === idx &&
                      insertTarget.pos === "above" &&
                      renderInsertPicker(idx)}
                  <div
                    className="p-4 rounded-xl border border-[#e6e1e2] bg-[#f5f5f6]/50 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs ${badgeColors[block.type]}`}
                      >
                        {idx + 1}. {block.type}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setInsertTarget(
                              insertTarget?.index === idx &&
                                insertTarget.pos === "above"
                                ? null
                                : { index: idx, pos: "above" }
                            )
                          }
                          className="px-2 py-1 rounded-lg bg-white border border-[#e6e1e2] hover:border-[#d1293b] text-[11px] font-bold text-[#211414] cursor-pointer shadow-xs"
                        >
                          + Above
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setInsertTarget(
                              insertTarget?.index === idx &&
                                insertTarget.pos === "below"
                                ? null
                                : { index: idx, pos: "below" }
                            )
                          }
                          className="px-2 py-1 rounded-lg bg-white border border-[#e6e1e2] hover:border-[#d1293b] text-[11px] font-bold text-[#211414] cursor-pointer shadow-xs"
                        >
                          + Below
                        </button>
                        <button
                          type="button"
                          onClick={() => moveBlock(idx, "up")}
                          disabled={idx === 0}
                          className="p-1.5 rounded-lg bg-white border border-[#e6e1e2] hover:bg-slate-100 text-[#211414] disabled:opacity-30 cursor-pointer shadow-xs"
                          title="Move up"
                        >
                          <ArrowUp size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveBlock(idx, "down")}
                          disabled={idx === contentBlocks.length - 1}
                          className="p-1.5 rounded-lg bg-white border border-[#e6e1e2] hover:bg-slate-100 text-[#211414] disabled:opacity-30 cursor-pointer shadow-xs"
                          title="Move down"
                        >
                          <ArrowDown size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeBlock(idx)}
                          className="p-1.5 rounded-lg bg-rose-50 border border-rose-200 hover:bg-rose-100 text-[#d1293b] cursor-pointer shadow-xs"
                          title="Remove block"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {block.type === "paragraph" && (
                      <div className="space-y-2">
                        <textarea
                          rows={3}
                          placeholder="Write paragraph text (supports markdown like **bold** and [links](url))..."
                          value={block.text || ""}
                          onChange={(e) =>
                            updateBlock(idx, { text: e.target.value })
                          }
                          className="w-full border border-[#e6e1e2] rounded-lg p-3 text-sm bg-white"
                        />
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold text-[#5c5458]">
                            Layout:
                          </span>
                          <select
                            value={block.layout || "none"}
                            onChange={(e) =>
                              updateBlock(idx, { layout: e.target.value })
                            }
                            className="border border-[#e6e1e2] rounded-lg px-2.5 py-1.5 text-xs bg-white"
                          >
                            <option value="none">Text Only</option>
                            <option value="left-image">Image Left</option>
                            <option value="right-image">Image Right</option>
                            <option value="top-image">Image Top</option>
                            <option value="bottom-image">Image Bottom</option>
                          </select>
                        </div>
                        {block.layout && block.layout !== "none" && (
                          <ImageField
                            value={block.src || ""}
                            onChange={(src) => updateBlock(idx, { src })}
                            placeholder="Paragraph image URL"
                          />
                        )}
                      </div>
                    )}

                    {block.type === "heading" && (
                      <div className="flex gap-2">
                        <select
                          value={block.style || "h2"}
                          onChange={(e) =>
                            updateBlock(idx, { style: e.target.value })
                          }
                          className="border border-[#e6e1e2] rounded-lg px-3 py-2 text-xs font-bold bg-white"
                        >
                          <option value="h2">H2</option>
                          <option value="h3">H3</option>
                          <option value="h4">H4</option>
                        </select>
                        <input
                          type="text"
                          placeholder="Heading text..."
                          value={block.text || ""}
                          onChange={(e) =>
                            updateBlock(idx, { text: e.target.value })
                          }
                          className="flex-1 border border-[#e6e1e2] rounded-lg px-3 py-2 text-sm bg-white"
                        />
                      </div>
                    )}

                    {block.type === "callout" && (
                      <textarea
                        rows={2}
                        placeholder="Important note or callout text..."
                        value={block.text || ""}
                        onChange={(e) =>
                          updateBlock(idx, { text: e.target.value })
                        }
                        className="w-full border border-[#d1293b]/30 rounded-lg p-3 text-sm bg-[#d1293b]/5"
                      />
                    )}

                    {block.type === "list" && (
                      <div className="space-y-2">
                        <select
                          value={block.style || "bullet"}
                          onChange={(e) =>
                            updateBlock(idx, { style: e.target.value })
                          }
                          className="border border-[#e6e1e2] rounded-lg px-3 py-1.5 text-xs font-bold bg-white"
                        >
                          <option value="bullet">Bullet List</option>
                          <option value="numbered">Numbered List</option>
                        </select>
                        {(block.items || [""]).map((item, itemIdx) => (
                          <div key={itemIdx} className="flex gap-2">
                            <input
                              type="text"
                              placeholder={`Item ${itemIdx + 1}`}
                              value={item}
                              onChange={(e) => {
                                const items = [...(block.items || [])];
                                items[itemIdx] = e.target.value;
                                updateBlock(idx, { items });
                              }}
                              className="flex-1 border border-[#e6e1e2] rounded-lg px-3 py-1.5 text-sm bg-white"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const items = (block.items || []).filter(
                                  (_, i) => i !== itemIdx
                                );
                                updateBlock(idx, {
                                  items: items.length ? items : [""],
                                });
                              }}
                              className="px-2.5 text-xs text-[#d1293b] hover:bg-white rounded-lg cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() =>
                            updateBlock(idx, {
                              items: [...(block.items || []), ""],
                            })
                          }
                          className="text-xs font-bold text-[#d1293b] hover:underline cursor-pointer"
                        >
                          + Add list item
                        </button>
                      </div>
                    )}

                    {block.type === "image" && (
                      <div className="space-y-2">
                        <ImageField
                          value={block.src || ""}
                          onChange={(src) => updateBlock(idx, { src })}
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="Alt text"
                            value={block.alt || ""}
                            onChange={(e) =>
                              updateBlock(idx, { alt: e.target.value })
                            }
                            className="border border-[#e6e1e2] rounded-lg px-3 py-1.5 text-xs bg-white"
                          />
                          <input
                            type="text"
                            placeholder="Caption (optional)"
                            value={block.caption || ""}
                            onChange={(e) =>
                              updateBlock(idx, { caption: e.target.value })
                            }
                            className="border border-[#e6e1e2] rounded-lg px-3 py-1.5 text-xs bg-white"
                          />
                        </div>
                      </div>
                    )}

                    {block.type === "slideshow" && (
                      <div className="space-y-2">
                        {(block.images || []).map((img, imgIdx) => (
                          <div key={imgIdx} className="flex gap-2 items-center">
                            <div className="flex-1">
                              <ImageField
                                value={img.src}
                                onChange={(src) => {
                                  const images = [...(block.images || [])];
                                  images[imgIdx] = { ...images[imgIdx], src };
                                  updateBlock(idx, { images });
                                }}
                                placeholder={`Slide ${imgIdx + 1} URL`}
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                const images = (block.images || []).filter(
                                  (_, i) => i !== imgIdx
                                );
                                updateBlock(idx, { images });
                              }}
                              className="p-2 text-[#d1293b] hover:bg-white rounded-lg cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() =>
                            updateBlock(idx, {
                              images: [
                                ...(block.images || []),
                                { src: "", alt: "", caption: "" },
                              ],
                            })
                          }
                          className="text-xs font-bold text-[#d1293b] hover:underline cursor-pointer"
                        >
                          + Add slide image
                        </button>
                      </div>
                    )}

                    {block.type === "table" && (
                      <div className="space-y-2 overflow-x-auto">
                        {(block.tableData || []).map((row, rIdx) => (
                          <div key={rIdx} className="flex gap-2">
                            {row.map((cell, cIdx) => (
                              <input
                                key={cIdx}
                                type="text"
                                value={cell}
                                onChange={(e) => {
                                  const tableData = (
                                    block.tableData || []
                                  ).map((r) => [...r]);
                                  tableData[rIdx][cIdx] = e.target.value;
                                  updateBlock(idx, { tableData });
                                }}
                                className={`flex-1 min-w-[100px] border border-[#e6e1e2] rounded-lg px-2.5 py-1.5 text-xs bg-white ${
                                  rIdx === 0 ? "font-bold" : ""
                                }`}
                              />
                            ))}
                          </div>
                        ))}
                        <div className="flex gap-4">
                          <button
                            type="button"
                            onClick={() => {
                              const cols = block.tableData?.[0]?.length || 2;
                              updateBlock(idx, {
                                tableData: [
                                  ...(block.tableData || []),
                                  Array(cols).fill(""),
                                ],
                              });
                            }}
                            className="text-xs font-bold text-[#d1293b] hover:underline cursor-pointer"
                          >
                            + Add row
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              updateBlock(idx, {
                                tableData: (block.tableData || []).map((r) => [
                                  ...r,
                                  "",
                                ]),
                              });
                            }}
                            className="text-xs font-bold text-[#211414] hover:underline cursor-pointer"
                          >
                            + Add column
                          </button>
                        </div>
                      </div>
                    )}

                    {block.type === "divider" && (
                      <hr className="border-t border-[#e6e1e2] my-2" />
                    )}
                  </div>
                    {insertTarget?.index === idx &&
                      insertTarget.pos === "below" &&
                      renderInsertPicker(idx + 1)}
                  </div>
                );
                })}
              </div>

              {/* Add Block Toolbar */}
              <div className="p-4 rounded-xl border border-dashed border-[#e6e1e2] bg-white flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#211414] mr-2">
                  + Add Block:
                </span>
                <button
                  type="button"
                  onClick={() => addBlock("paragraph")}
                  className="bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 text-xs px-3 py-1.5 rounded-lg font-bold transition shadow-xs cursor-pointer inline-flex items-center gap-1"
                >
                  <AlignLeft size={13} /> Paragraph
                </button>
                <button
                  type="button"
                  onClick={() => addBlock("heading")}
                  className="bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 text-xs px-3 py-1.5 rounded-lg font-bold transition shadow-xs cursor-pointer inline-flex items-center gap-1"
                >
                  <Heading size={13} /> Heading
                </button>
                <button
                  type="button"
                  onClick={() => addBlock("list")}
                  className="bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200 text-xs px-3 py-1.5 rounded-lg font-bold transition shadow-xs cursor-pointer inline-flex items-center gap-1"
                >
                  <List size={13} /> List
                </button>
                <button
                  type="button"
                  onClick={() => addBlock("callout")}
                  className="bg-rose-50 text-[#d1293b] hover:bg-rose-100 border border-rose-200 text-xs px-3 py-1.5 rounded-lg font-bold transition shadow-xs cursor-pointer inline-flex items-center gap-1"
                >
                  <HelpCircle size={13} /> Callout
                </button>
                <button
                  type="button"
                  onClick={() => addBlock("image")}
                  className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs px-3 py-1.5 rounded-lg font-bold transition shadow-xs cursor-pointer inline-flex items-center gap-1"
                >
                  <ImageIcon size={13} /> Image
                </button>
                <button
                  type="button"
                  onClick={() => addBlock("slideshow")}
                  className="bg-violet-50 text-violet-700 hover:bg-violet-100 border border-violet-200 text-xs px-3 py-1.5 rounded-lg font-bold transition shadow-xs cursor-pointer inline-flex items-center gap-1"
                >
                  <Layers size={13} /> Slideshow
                </button>
                <button
                  type="button"
                  onClick={() => addBlock("table")}
                  className="bg-cyan-50 text-cyan-700 hover:bg-cyan-100 border border-cyan-200 text-xs px-3 py-1.5 rounded-lg font-bold transition shadow-xs cursor-pointer inline-flex items-center gap-1"
                >
                  <TableIcon size={13} /> Table
                </button>
                <button
                  type="button"
                  onClick={() => addBlock("divider")}
                  className="bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300 text-xs px-3 py-1.5 rounded-lg font-bold transition shadow-xs cursor-pointer"
                >
                  — Divider
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-[#e6e1e2] pt-4">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-4 py-2.5 border border-[#e6e1e2] rounded-xl text-xs font-bold text-[#211414] hover:bg-[#f5f5f6] transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#d1293b] text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-[#b81f31] transition shadow-sm cursor-pointer"
              >
                Save Article
              </button>
            </div>
          </form>
        ) : blogs.length === 0 ? (
          <div className="text-center py-16">
            <FileText className="h-12 w-12 text-[#e6e1e2] mx-auto mb-3" />
            <p className="text-sm font-bold text-[#211414] m-0">
              No blog posts created yet.
            </p>
            <p className="text-xs text-[#5c5458] mt-1 m-0">
              Share your first logistics guide or company announcement.
            </p>
            <button
              type="button"
              onClick={handleOpenNewForm}
              className="mt-4 inline-flex items-center gap-2 bg-[#d1293b] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#b81f31] transition shadow-sm cursor-pointer"
            >
              <Plus size={15} /> Create your first article
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#e6e1e2] rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f5f5f6] border-b border-[#e6e1e2] text-[11px] font-bold uppercase tracking-wider text-[#211414]">
                  <th className="px-5 py-3.5">Title &amp; URL</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Author</th>
                  <th className="px-5 py-3.5">Published Date</th>
                  <th className="px-5 py-3.5">Featured</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e1e2] text-sm text-[#211414]">
                {blogs.map((blog) => (
                  <tr
                    key={blog.id}
                    className="hover:bg-[#f5f5f6]/60 transition-colors"
                  >
                    <td className="px-5 py-4 font-medium">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{blog.icon || "🇦🇺"}</span>
                        <div>
                          <div className="font-bold text-[#211414]">
                            {blog.title}
                          </div>
                          <div className="text-xs text-[#5c5458] font-mono">
                            /blog/{blog.slug}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="bg-[#d1293b]/10 text-[#d1293b] text-xs px-3 py-1 rounded-full font-bold">
                        {blog.tag}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-[#5c5458]">
                      {blog.author?.name || "MEGTRACK Team"}
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-[#5c5458]">
                      {blog.publishedDate}
                    </td>
                    <td className="px-5 py-4">
                      {blog.featured ? (
                        <span className="bg-amber-100 text-amber-900 text-xs px-2.5 py-0.5 rounded-full font-bold">
                          ★ Featured
                        </span>
                      ) : (
                        <span className="text-[#5c5458] text-xs">No</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right space-x-1.5">
                      <button
                        type="button"
                        onClick={() => handleOpenEditForm(blog)}
                        className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200 rounded-lg transition inline-flex items-center justify-center cursor-pointer"
                        title="Edit post"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(blog.id)}
                        className="p-2 bg-rose-50 text-[#d1293b] hover:bg-rose-100 border border-rose-200 rounded-lg transition inline-flex items-center justify-center cursor-pointer"
                        title="Delete post"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
