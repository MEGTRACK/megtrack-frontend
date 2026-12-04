"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  type AdminBlogPost,
  getStoredBlogs,
  saveStoredBlogs,
  seedDefaultBlogs,
} from "@/lib/blogStore";
import { fetchBlogs } from "@/lib/api";

export function BlogBrowser() {
  const [posts, setPosts] = useState<AdminBlogPost[]>(() => seedDefaultBlogs());
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const remote = await fetchBlogs();
        if (!cancelled && Array.isArray(remote) && remote.length > 0) {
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
          setPosts(mapped);
          saveStoredBlogs(mapped);
          return;
        }
      } catch {
        // fallback to local store
      }
      if (!cancelled) {
        setPosts(getStoredBlogs());
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const featuredPosts = posts.filter((post) => post.featured);
  const categories = [
    "All",
    ...Array.from(new Set(posts.map((post) => post.tag || post.category))),
  ];

  const filtered = posts.filter((post) => {
    const postCat = post.tag || post.category;
    const matchesCat = category === "All" || postCat === category;
    const matchesQuery = `${post.title} ${post.description}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <>
      {featuredPosts.map((post) => {
        const img = post.previewImage || post.bannerImage;
        return (
          <Link
            key={post.id || post.slug}
            href={`/blog/${post.slug}`}
            className="mb-10 grid grid-cols-[1.2fr_1fr] items-center gap-9 rounded-[26px] border border-[var(--line)] bg-white p-4 no-underline max-[900px]:grid-cols-1"
          >
            {img ? (
              <img
                src={img}
                alt={post.previewImageAlt || post.bannerImageAlt || post.title}
                className="aspect-video w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="aspect-video rounded-2xl bg-[var(--jet)] flex items-center justify-center text-5xl">
                {post.icon || "🇦🇺"}
              </div>
            )}
            <div>
              <span className="rounded-full bg-[#fbe9eb] px-3 py-1 text-[0.78rem] font-bold text-[var(--red-deep)]">
                {post.tag || post.category}
              </span>
              <h2 className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.3rem)]">
                {post.title}
              </h2>
              <p className="text-[var(--muted)]">{post.description}</p>
              <span className="font-bold text-[var(--red-deep)]">
                Read the article →
              </span>
            </div>
          </Link>
        );
      })}

      <div className="bfilter">
        <div className="chips" role="group" aria-label="Filter by category">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="bsearch">
          <label className="sr" htmlFor="bq">
            Search articles
          </label>
          <input
            id="bq"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles"
          />
        </div>
      </div>

      <p className="muted text-[0.9rem]" aria-live="polite">
        {filtered.length} article{filtered.length === 1 ? "" : "s"}
      </p>

      <div className="pcards">
        {filtered.map((post) => {
          const img = post.previewImage || post.bannerImage;
          return (
            <Link
              key={post.id || post.slug}
              href={`/blog/${post.slug}`}
              className="pcard"
            >
              {img ? (
                <img
                  src={img}
                  alt={post.previewImageAlt || post.bannerImageAlt || post.title}
                  className="cover aspect-video w-full object-cover"
                />
              ) : (
                <div className="cover aspect-video flex items-center justify-center text-3xl">
                  {post.icon || "📦"}
                </div>
              )}
              <div className="meta">
                <span className="cat">{post.tag || post.category}</span>
                <time>{post.publishedDate}</time>
              </div>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <span className="tlink">Read article</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
