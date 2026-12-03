import { posts } from "@/lib/data/posts";
import { QuoteBand } from "@/components/home/QuoteBand";
import { BlogPostClient } from "@/components/blog/BlogPostClient";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <>
      <BlogPostClient slug={slug} />
      <QuoteBand />
    </>
  );
}
