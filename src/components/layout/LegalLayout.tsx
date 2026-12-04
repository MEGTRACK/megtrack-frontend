import { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function LegalLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}) {
  return (
    <main className="bg-white pt-[120px] pb-24 min-h-screen">
      <Container>
        <div className="max-w-[760px] mx-auto">
          <h1 className="text-4xl font-extrabold text-[var(--jet)] mb-4 font-display">
            {title}
          </h1>
          <p className="text-sm font-semibold text-[var(--muted)] uppercase tracking-wider mb-10 pb-6 border-b border-[var(--line)]">
            Last updated: {lastUpdated}
          </p>

          {/* Legal Content Wrapper */}
          <div className="legal-content text-[var(--jet)] leading-relaxed space-y-6">
            {children}
          </div>
        </div>
      </Container>
    </main>
  );
}
