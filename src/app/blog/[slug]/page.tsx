import { Suspense } from "react";
import { posts } from "@/lib/data/posts";
import { QuoteBand } from "@/components/home/QuoteBand";
import { BlogPostClient } from "@/components/blog/BlogPostClient";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function BlogPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BlogPostClient slug={slug} />;
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Suspense
        fallback={
          <div className="mx-auto max-w-[1240px] px-7 py-24 text-sm text-[var(--muted)]">
            Loading article…
          </div>
        }
      >
        <BlogPostContent params={params} />
      </Suspense>
      <QuoteBand />
    </>
  );
}
