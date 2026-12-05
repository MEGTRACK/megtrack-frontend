"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Section } from "@/components/ui/Section";
import {
  type AdminBlogBlock,
  type AdminBlogPost,
  getBlogBySlug,
  seedDefaultBlogs,
} from "@/lib/blogStore";
import { fetchBlogBySlug } from "@/lib/api";

function renderBlock(block: AdminBlogBlock, idx: number) {
  switch (block.type) {
    case "heading": {
      const tag = block.style || "h2";
      if (tag === "h3") {
        return (
          <h3 key={idx} className="mt-8 mb-3 font-bold text-[var(--jet)]">
            {block.text}
          </h3>
        );
      }
      if (tag === "h4") {
        return (
          <h4 key={idx} className="mt-6 mb-2 font-bold text-[var(--jet)]">
            {block.text}
          </h4>
        );
      }
      return (
        <h2 key={idx} className="mt-10 mb-4 font-bold text-[var(--jet)]">
          {block.text}
        </h2>
      );
    }

    case "paragraph": {
      const hasImage = block.src && block.layout && block.layout !== "none";
      if (!hasImage) {
        return (
          <p key={idx} className="mb-5 max-w-none whitespace-pre-line">
            {block.text}
          </p>
        );
      }
      if (block.layout === "left-image" || block.layout === "right-image") {
        return (
          <div
            key={idx}
            className={`my-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center ${
              block.layout === "right-image" ? "md:[&>*:first-child]:order-2" : ""
            }`}
          >
            <img
              src={block.src}
              alt={block.alt || ""}
              className="w-full rounded-2xl object-cover border border-[var(--line)]"
            />
            <p className="m-0 whitespace-pre-line">{block.text}</p>
          </div>
        );
      }
      return (
        <div key={idx} className="my-6 space-y-4">
          {block.layout === "top-image" && (
            <img
              src={block.src}
              alt={block.alt || ""}
              className="w-full rounded-2xl object-cover border border-[var(--line)]"
            />
          )}
          <p className="whitespace-pre-line">{block.text}</p>
          {block.layout === "bottom-image" && (
            <img
              src={block.src}
              alt={block.alt || ""}
              className="w-full rounded-2xl object-cover border border-[var(--line)]"
            />
          )}
        </div>
      );
    }

    case "list": {
      const items = block.items || [];
      if (block.style === "numbered") {
        return (
          <ol key={idx} className="my-5 list-decimal pl-6 space-y-2">
            {items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        );
      }
      return (
        <ul key={idx} className="my-5 list-disc pl-6 space-y-2">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    }

    case "callout":
      return (
        <div
          key={idx}
          className="my-6 rounded-2xl border border-[#d1293b]/25 bg-[#fbe9eb]/60 p-5 text-[var(--jet)] font-medium"
        >
          {block.text}
        </div>
      );

    case "image":
      return block.src ? (
        <figure key={idx} className="my-8">
          <img
            src={block.src}
            alt={block.alt || ""}
            className="w-full rounded-2xl border border-[var(--line)] object-cover"
          />
          {block.caption && (
            <figcaption className="mt-2 text-center text-sm text-[var(--muted)]">
              {block.caption}
            </figcaption>
          )}
        </figure>
      ) : null;

    case "slideshow": {
      const images = (block.images || []).filter((img) => img.src);
      if (!images.length) return null;
      return (
        <div key={idx} className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {images.map((img, i) => (
            <img
              key={i}
              src={img.src}
              alt={img.alt || ""}
              className="w-full rounded-2xl border border-[var(--line)] object-cover"
            />
          ))}
        </div>
      );
    }

    case "table": {
      const rows = block.tableData || [];
      if (!rows.length) return null;
      return (
        <div
          key={idx}
          className="my-8 overflow-x-auto rounded-2xl border border-[var(--line)]"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[var(--mist)] border-b border-[var(--line)]">
                {rows[0].map((cell, cIdx) => (
                  <th key={cIdx} className="px-4 py-3 font-bold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {rows.slice(1).map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case "divider":
      return <hr key={idx} className="my-8 border-t border-[var(--line)]" />;

    default:
      return null;
  }
}

export function BlogPostClient({ slug }: { slug: string }) {
  const [post, setPost] = useState<AdminBlogPost | null | undefined>(() =>
    seedDefaultBlogs().find((b) => b.slug === slug)
  );

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const remote = await fetchBlogBySlug(slug);
        if (!cancelled && remote) {
          const seeded = seedDefaultBlogs().find((b) => b.slug === slug);
          const hasMedia =
            Array.isArray(remote.content) &&
            remote.content.some(
              (blk) => blk.type === "image" || blk.type === "slideshow"
            );
          const useSeededContent =
            seeded &&
            !hasMedia &&
            (!Array.isArray(remote.content) ||
              (remote.content.length <= 1 &&
                seeded.content.length > remote.content.length));
          setPost({
            ...remote,
            id: remote._id || remote.id || remote.slug,
            content: useSeededContent ? seeded.content : remote.content,
          });
          return;
        }
      } catch {
        // fallback to local store
      }
      if (!cancelled) {
        const found = getBlogBySlug(slug);
        setPost(found ?? null);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (post === null) {
    return (
      <Section>
        <div className="mx-auto max-w-[640px] text-center py-16 space-y-4">
          <h1 className="text-2xl font-bold">Article not found</h1>
          <p className="text-[var(--muted)]">
            This article may have been removed or renamed in the admin panel.
          </p>
          <Link
            href="/blog"
            className="inline-block rounded-xl bg-[var(--red)] px-5 py-3 text-sm font-bold text-white no-underline"
          >
            Back to all articles
          </Link>
        </div>
      </Section>
    );
  }

  if (!post) return null;

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: post.tag || post.category },
    { label: post.title },
  ];

  return (
    <Section className="!pt-10 !pb-20 max-[760px]:!pt-6 max-[760px]:!pb-14">
      <article className="w-full max-w-none text-[1.06rem] leading-[1.75]">
        {post.bannerImage && (
          <img
            src={post.bannerImage}
            alt={post.bannerImageAlt || post.title}
            className="mb-8 w-full rounded-2xl border border-[var(--line)] object-cover"
          />
        )}

        <header className="mb-8 space-y-4">
          <nav className="crumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={`${c.label}-${i}`}>
                {i > 0 && (
                  <span aria-hidden="true" className="mx-1.5">
                    /
                  </span>
                )}
                {c.href ? (
                  <Link href={c.href}>{c.label}</Link>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
              </span>
            ))}
          </nav>

          <h1 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold not-italic leading-[1.08] text-[var(--jet)] [font-stretch:118%]">
            {post.title}
          </h1>

          {post.description && (
            <p className="max-w-none text-[1.1rem] leading-[1.6] text-[var(--muted)]">
              {post.description}
            </p>
          )}

          <div className="ctas pt-2">
            <Link href="/quote" className="btn btn-red">
              Request a quote
            </Link>
            <Link href="/contact" className="btn btn-line">
              <MessageCircle aria-hidden="true" /> WhatsApp us
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-sm text-[var(--muted)]">
            <span className="font-semibold text-[var(--jet)]">
              {post.author?.name || "MEGTRACK Team"}
            </span>
            <span>·</span>
            <time>{post.publishedDate}</time>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
        </header>

        {post.content.map((block, idx) => renderBlock(block, idx))}

          <div className="mt-10 border-t border-[var(--line)] pt-6">
            <b>Related services</b>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/services/customs-clearance"
                className="rounded-full border border-[var(--line)] px-4 py-2 no-underline"
              >
                Customs Clearance
              </Link>
              <Link
                href="/ship-from/india-to-australia"
                className="rounded-full border border-[var(--line)] px-4 py-2 no-underline"
              >
                India to Australia
              </Link>
            </div>
          </div>
        </article>
      </Section>
  );
}
