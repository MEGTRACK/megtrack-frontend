"use client";

import { usePathname } from "next/navigation";

interface SiteChromeProps {
  header: React.ReactNode;
  footer: React.ReactNode;
  mobileBar: React.ReactNode;
  children: React.ReactNode;
}

export function SiteChrome({
  header,
  footer,
  mobileBar,
  children,
}: SiteChromeProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      {header}
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      {footer}
      {mobileBar}
    </>
  );
}
