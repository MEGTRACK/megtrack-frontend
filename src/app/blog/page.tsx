import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { QuoteBand } from "@/components/home/QuoteBand";
import { BlogBrowser } from "@/components/blog/BlogBrowser";

export default function BlogPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Blog" }]}
        title="Insights for shipping from India to Australia"
        lead="Guides on freight, customs, documentation and planning, written for senders in India and businesses in Australia."
      />
      <Section>
        <BlogBrowser />
      </Section>
      <QuoteBand />
    </>
  );
}
