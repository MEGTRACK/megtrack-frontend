"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar, { type AdminTab } from "@/components/admin/AdminSidebar";
import DashboardOverview from "@/components/admin/DashboardOverview";
import QuotesPanel from "@/components/admin/QuotesPanel";
import TrackingPanel from "@/components/admin/TrackingPanel";
import BlogManager from "@/components/admin/BlogManager";
import {
  ServicesPanel,
  FormsPanel,
  BookingsPanel,
  InvoicesPanel,
  PartnersPanel,
  OffersPanel,
  RatesPanel,
  SettingsPanel,
} from "@/components/admin/FrontendPanels";

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");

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
    <div className="admin-shell flex min-h-screen bg-[#f5f5f6] text-[#211414] font-sans text-sm antialiased overflow-hidden">
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-[#e6e1e2] border-t-2 border-t-[#d1293b] px-6 lg:px-8 flex items-center justify-between shrink-0 shadow-xs z-10">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d1293b] bg-[#d1293b]/10 px-2.5 py-1 rounded-md">
              MEGTRACK System
            </span>
            <h1 className="text-lg font-bold text-[#211414] tracking-tight capitalize m-0">
              {activeTab}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#1e7a4f]/10 text-[#1e7a4f] border border-[#1e7a4f]/20">
              <span className="w-2 h-2 rounded-full bg-[#1e7a4f] animate-pulse" />
              Admin Session Active
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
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
