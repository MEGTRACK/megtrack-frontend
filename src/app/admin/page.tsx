"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import AdminSidebar, { type AdminTab } from "@/components/admin/AdminSidebar";
import DashboardOverview from "@/components/admin/DashboardOverview";
import QuotesPanel from "@/components/admin/QuotesPanel";
import TrackingPanel from "@/components/admin/TrackingPanel";
import BlogManager from "@/components/admin/BlogManager";
import InvoicesPanel from "@/components/admin/InvoicesPanel"; // 👈 Add this
import {
  ServicesPanel,
  FormsPanel,
  BookingsPanel,
  PartnersPanel,
  OffersPanel,
  RatesPanel,
  SettingsPanel,
} from "@/components/admin/FrontendPanels"; // 👈 Remove InvoicesPanel from here

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const auth = localStorage.getItem("megtrackAdminAuth");
      if (!auth) router.replace("/admin/login");
    }
  }, [router]);

  function handleLogout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("megtrackAdminAuth");
    }
    router.replace("/admin/login");
  }

  return (
    <div className="admin-shell flex min-h-screen md:h-screen bg-[#f5f5f6] text-[#211414] font-sans text-sm antialiased md:overflow-hidden">
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        mobileOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 md:h-screen md:overflow-hidden">
        <header className="h-16 bg-white border-b border-[#e6e1e2] border-t-2 border-t-[#d1293b] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 shrink-0 shadow-xs z-10 sticky top-0 md:static">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="md:hidden p-2 -ml-1 rounded-lg text-[#211414] hover:bg-[#f5f5f6] cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
            <span className="hidden sm:inline-block text-xs font-bold uppercase tracking-widest text-[#d1293b] bg-[#d1293b]/10 px-2.5 py-1 rounded-md shrink-0">
              MEGTRACK System
            </span>
            <h1 className="text-lg font-bold text-[#211414] tracking-tight capitalize m-0 truncate">
              {activeTab}
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-[#1e7a4f]/10 text-[#1e7a4f] border border-[#1e7a4f]/20">
              <span className="w-2 h-2 rounded-full bg-[#1e7a4f] animate-pulse" />
              <span className="hidden sm:inline">Admin Session Active</span>
              <span className="sm:hidden">Active</span>
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="w-full max-w-[1600px] mx-auto">
            {activeTab === "dashboard" && (
              <DashboardOverview onNavigate={setActiveTab} />
            )}

            {activeTab === "services" && <ServicesPanel />}
            {activeTab === "forms" && <FormsPanel />}
            {activeTab === "quotes" && <QuotesPanel />}
            {activeTab === "tracking" && <TrackingPanel />}
            {activeTab === "bookings" && <BookingsPanel />}
            {activeTab === "invoices" && <InvoicesPanel />}
            {activeTab === "partners" && <PartnersPanel />}
            {activeTab === "offers" && <OffersPanel />}
            {activeTab === "rates" && <RatesPanel />}
            {activeTab === "blogs" && <BlogManager />}
            {activeTab === "settings" && <SettingsPanel />}
          </div>
        </main>
      </div>
    </div>
  );
}
