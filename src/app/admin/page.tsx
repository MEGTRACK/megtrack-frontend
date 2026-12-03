"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  PackageSearch,
  Package,
  Handshake,
  ClipboardList,
  ChevronRight,
} from "lucide-react";
import AdminSidebar, { type AdminTab } from "@/components/admin/AdminSidebar";
import QuotesPanel from "@/components/admin/QuotesPanel";
import TrackingPanel from "@/components/admin/TrackingPanel";
import {
  ServicesPanel,
  FormsPanel,
  BookingsPanel,
  InvoicesPanel,
  PartnersPanel,
  OffersPanel,
  RatesPanel,
  BlogsPanel,
  SettingsPanel,
} from "@/components/admin/FrontendPanels";
import { fetchQuotes } from "@/lib/api";

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [quoteCount, setQuoteCount] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const auth = localStorage.getItem("megtrackAdminAuth");
      if (!auth) router.replace("/admin/login");
    }
  }, [router]);

  useEffect(() => {
    fetchQuotes()
      .then((data) => setQuoteCount(Array.isArray(data) ? data.length : 0))
      .catch(() => setQuoteCount(null));
  }, []);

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
        <header className="h-20 bg-white border-b border-[#e6e1e2] px-8 flex items-center justify-between shrink-0 shadow-sm z-10">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d1293b] bg-[#d1293b]/10 px-2.5 py-1 rounded-md">
              MEGTRACK System
            </span>
            <h1 className="text-xl font-bold text-[#211414] tracking-tight capitalize m-0">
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

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === "dashboard" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <button
                    type="button"
                    onClick={() => setActiveTab("quotes")}
                    className="bg-white p-6 rounded-2xl border border-[#e6e1e2] shadow-sm hover:border-[#d1293b]/40 transition text-left cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-[#d1293b]/10 text-[#d1293b]">
                        <FileText size={20} />
                      </div>
                      <ChevronRight
                        size={16}
                        className="text-[#5c5458] group-hover:text-[#d1293b] transition"
                      />
                    </div>
                    <div className="text-2xl font-bold text-[#211414]">
                      {quoteCount !== null ? quoteCount : "—"}
                    </div>
                    <div className="text-xs font-semibold text-[#5c5458] mt-1">
                      Quote Requests (Live)
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("tracking")}
                    className="bg-white p-6 rounded-2xl border border-[#e6e1e2] shadow-sm hover:border-[#d1293b]/40 transition text-left cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-[#211414]/10 text-[#211414]">
                        <PackageSearch size={20} />
                      </div>
                      <ChevronRight
                        size={16}
                        className="text-[#5c5458] group-hover:text-[#d1293b] transition"
                      />
                    </div>
                    <div className="text-2xl font-bold text-[#211414]">
                      Live
                    </div>
                    <div className="text-xs font-semibold text-[#5c5458] mt-1">
                      Shipment Tracking
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("bookings")}
                    className="bg-white p-6 rounded-2xl border border-[#e6e1e2] shadow-sm hover:border-[#d1293b]/40 transition text-left cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-[#1e7a4f]/10 text-[#1e7a4f]">
                        <Package size={20} />
                      </div>
                      <ChevronRight
                        size={16}
                        className="text-[#5c5458] group-hover:text-[#d1293b] transition"
                      />
                    </div>
                    <div className="text-2xl font-bold text-[#211414]">0</div>
                    <div className="text-xs font-semibold text-[#5c5458] mt-1">
                      Bookings
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("partners")}
                    className="bg-white p-6 rounded-2xl border border-[#e6e1e2] shadow-sm hover:border-[#d1293b]/40 transition text-left cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-[#7a4868]/10 text-[#7a4868]">
                        <Handshake size={20} />
                      </div>
                      <ChevronRight
                        size={16}
                        className="text-[#5c5458] group-hover:text-[#d1293b] transition"
                      />
                    </div>
                    <div className="text-2xl font-bold text-[#211414]">0</div>
                    <div className="text-xs font-semibold text-[#5c5458] mt-1">
                      Partner Applications
                    </div>
                  </button>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#e6e1e2] shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#f5f5f6] text-[#211414]">
                      <ClipboardList size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#211414]">
                        MEGTRACK Operations Overview
                      </div>
                      <div className="text-xs text-[#5c5458]">
                        Quotes and Tracking are connected to megtrack-backend; other modules are ready for future backend wiring.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
            {activeTab === "blogs" && <BlogsPanel />}
            {activeTab === "settings" && <SettingsPanel />}
          </div>
        </main>
      </div>
    </div>
  );
}
