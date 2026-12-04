"use client";

import { useCallback, useEffect, useState } from "react";
import {
  FileText,
  Handshake,
  ClipboardList,
  Newspaper,
  PackageSearch,
  Clock,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ChevronRight,
  Plane,
  ArrowRight,
  Settings,
} from "lucide-react";
import {
  fetchQuotes,
  fetchPartners,
  fetchContacts,
  type Quote,
  type Partner,
  type Contact,
} from "@/lib/api";
import { getStoredBlogs } from "@/lib/blogStore";
import type { AdminTab } from "./AdminSidebar";

interface DashboardStats {
  quotes: { total: number; new: number; inReview: number; quoted: number };
  partners: { total: number; new: number; active: number; onboarding: number };
  inquiries: { total: number; new: number; replied: number };
  blogs: { total: number; featured: number };
}

interface RecentItem {
  id: string;
  type: "quote" | "partner" | "inquiry";
  label: string;
  sub: string;
  time: string;
}

const typeMeta: Record<
  RecentItem["type"],
  { icon: typeof FileText; color: string; bg: string; tab: AdminTab }
> = {
  quote: {
    icon: FileText,
    color: "text-[#d1293b]",
    bg: "bg-[#d1293b]/10",
    tab: "quotes",
  },
  partner: {
    icon: Handshake,
    color: "text-purple-600",
    bg: "bg-purple-100",
    tab: "partners",
  },
  inquiry: {
    icon: ClipboardList,
    color: "text-blue-600",
    bg: "bg-blue-100",
    tab: "forms",
  },
};

export default function DashboardOverview({
  onNavigate,
}: {
  onNavigate: (tab: AdminTab) => void;
}) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recent, setRecent] = useState<RecentItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [quotesRes, partnersRes, contactsRes] = await Promise.allSettled([
        fetchQuotes(),
        fetchPartners(),
        fetchContacts(),
      ]);

      const quotes: Quote[] =
        quotesRes.status === "fulfilled" && Array.isArray(quotesRes.value)
          ? quotesRes.value
          : [];
      const partners: Partner[] =
        partnersRes.status === "fulfilled" && Array.isArray(partnersRes.value)
          ? partnersRes.value
          : [];
      const contacts: Contact[] =
        contactsRes.status === "fulfilled" && Array.isArray(contactsRes.value)
          ? contactsRes.value
          : [];
      const blogs = getStoredBlogs();

      setStats({
        quotes: {
          total: quotes.length,
          new: quotes.filter(
            (q) => !q.status || q.status === "new" || q.status === "pending"
          ).length,
          inReview: quotes.filter((q) => q.status === "in-review").length,
          quoted: quotes.filter(
            (q) => q.status === "quoted" || q.status === "completed"
          ).length,
        },
        partners: {
          total: partners.length,
          new: partners.filter((p) => p.status === "new").length,
          onboarding: partners.filter(
            (p) => p.status === "onboarding" || p.status === "contacted"
          ).length,
          active: partners.filter((p) => p.status === "active").length,
        },
        inquiries: {
          total: contacts.length,
          new: contacts.filter((c) => c.status === "new").length,
          replied: contacts.filter((c) => c.status === "replied").length,
        },
        blogs: {
          total: blogs.length,
          featured: blogs.filter((b) => b.featured).length,
        },
      });

      const feed: RecentItem[] = [
        ...quotes.slice(0, 4).map((q) => ({
          id: q._id || q.id || q.email,
          type: "quote" as const,
          label: `Quote · ${q.name || "Unnamed"}`,
          sub: `${q.fromCity || "India"} → ${q.toCity || "Australia"} (${q.weight} kg)`,
          time: q.createdAt || "",
        })),
        ...partners.slice(0, 4).map((p) => ({
          id: p._id,
          type: "partner" as const,
          label: `Partner · ${p.company || p.name}`,
          sub: `${p.cities || p.country || "—"} · ${p.status}`,
          time: p.createdAt || "",
        })),
        ...contacts.slice(0, 4).map((c) => ({
          id: c._id,
          type: "inquiry" as const,
          label: `Inquiry · ${c.name || c.email}`,
          sub: c.message?.slice(0, 50) || "Contact form",
          time: c.createdAt || "",
        })),
      ]
        .filter((item) => item.id)
        .sort((a, b) => {
          const ta = a.time ? new Date(a.time).getTime() : 0;
          const tb = b.time ? new Date(b.time).getTime() : 0;
          return tb - ta;
        })
        .slice(0, 6);

      setRecent(feed);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const statCards = [
    {
      key: "quotes",
      label: "Quote Requests",
      icon: FileText,
      tab: "quotes" as AdminTab,
      accent: "text-[#d1293b]",
      bg: "bg-[#d1293b]/10",
      total: stats?.quotes.total ?? 0,
      detail: `${stats?.quotes.new ?? 0} new · ${stats?.quotes.quoted ?? 0} quoted`,
    },
    {
      key: "partners",
      label: "Partner Applications",
      icon: Handshake,
      tab: "partners" as AdminTab,
      accent: "text-purple-600",
      bg: "bg-purple-100",
      total: stats?.partners.total ?? 0,
      detail: `${stats?.partners.new ?? 0} new · ${stats?.partners.active ?? 0} active`,
    },
    {
      key: "inquiries",
      label: "Contact Inquiries",
      icon: ClipboardList,
      tab: "forms" as AdminTab,
      accent: "text-blue-600",
      bg: "bg-blue-100",
      total: stats?.inquiries.total ?? 0,
      detail: `${stats?.inquiries.new ?? 0} new · ${stats?.inquiries.replied ?? 0} replied`,
    },
    {
      key: "blogs",
      label: "Published Blogs",
      icon: Newspaper,
      tab: "blogs" as AdminTab,
      accent: "text-emerald-600",
      bg: "bg-emerald-100",
      total: stats?.blogs.total ?? 0,
      detail: `${stats?.blogs.featured ?? 0} featured articles`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* MEGTRACK Signature Gradient Banner */}
      <div
        className="rounded-2xl p-5 sm:p-6 lg:p-8 text-white shadow-md flex flex-wrap items-center justify-between gap-5 sm:gap-6"
        style={{
          background:
            "linear-gradient(110deg, #d1293b 0%, #8e2131 45%, #3a1719 80%, #211414 100%)",
        }}
      >
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-widest text-[#f2a7ae]">
            <Plane size={13} /> India → Australia Corridor
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-white m-0 tracking-tight">
            MEGTRACK Command Center
          </h2>
          <p className="text-xs lg:text-sm text-white/80 m-0 max-w-2xl">
            Monitor live quote requests, partner applications, customer inquiries, shipment milestones, and blog articles in one place.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate("tracking")}
            className="bg-white/15 hover:bg-white/25 text-white border border-white/20 text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-2 cursor-pointer"
          >
            <PackageSearch size={15} /> Track Shipment
          </button>
          <button
            type="button"
            onClick={() => onNavigate("blogs")}
            className="bg-white/15 hover:bg-white/25 text-white border border-white/20 text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-2 cursor-pointer"
          >
            <Newspaper size={15} /> Manage Blogs
          </button>
          <button
            type="button"
            onClick={() => void loadAll()}
            disabled={loading}
            className="bg-white text-[#211414] hover:bg-[#f5f5f6] text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-sm flex items-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </div>

      {/* Stat Cards + Status Breakdown */}
      <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-[#e6e1e2] shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.key}
                onClick={() => onNavigate(card.tab)}
                type="button"
                className="text-left p-5 rounded-xl border border-[#e6e1e2] bg-[#f5f5f6]/50 hover:bg-white hover:border-[#d1293b]/50 hover:shadow-md transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${card.bg} ${card.accent}`}>
                    <Icon size={18} />
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-[#e6e1e2] group-hover:text-[#d1293b] group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <div className="text-3xl font-black text-[#211414]">
                  {loading ? "—" : card.total}
                </div>
                <div className="text-xs font-bold text-[#211414] mt-1">
                  {card.label}
                </div>
                <div className="text-[11px] text-[#5c5458] mt-0.5">
                  {loading ? "Loading…" : card.detail}
                </div>
              </button>
            );
          })}
        </div>

        {/* Status Breakdown Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50 border border-blue-200">
            <Clock size={18} className="text-blue-600 shrink-0" />
            <div>
              <div className="text-lg font-black text-blue-700">
                {loading
                  ? "—"
                  : (stats?.quotes.new ?? 0) +
                    (stats?.partners.new ?? 0) +
                    (stats?.inquiries.new ?? 0)}
              </div>
              <div className="text-[11px] font-bold text-blue-700/80 uppercase tracking-wide">
                Pending New Items
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
            <AlertCircle size={18} className="text-amber-600 shrink-0" />
            <div>
              <div className="text-lg font-black text-amber-700">
                {loading
                  ? "—"
                  : (stats?.quotes.inReview ?? 0) +
                    (stats?.partners.onboarding ?? 0)}
              </div>
              <div className="text-[11px] font-bold text-amber-700/80 uppercase tracking-wide">
                In Progress / Review
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
            <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
            <div>
              <div className="text-lg font-black text-emerald-700">
                {loading
                  ? "—"
                  : (stats?.quotes.quoted ?? 0) +
                    (stats?.partners.active ?? 0) +
                    (stats?.inquiries.replied ?? 0)}
              </div>
              <div className="text-[11px] font-bold text-emerald-700/80 uppercase tracking-wide">
                Completed / Approved
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower 2-Column Section: Recent Activity (2 cols) + Quick Actions (1 col) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-[#e6e1e2] shadow-sm">
          <div className="flex items-center justify-between pb-5 border-b border-[#e6e1e2]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#211414] text-white rounded-xl shadow-xs">
                <Clock size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#211414] m-0">
                  Recent Activity
                </h3>
                <p className="text-xs text-[#5c5458] mt-0.5 m-0">
                  Latest submissions from all public MEGTRACK forms
                </p>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center text-sm text-[#5c5458]">
              Loading recent activity…
            </div>
          ) : recent.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#5c5458]">
              No activity yet. New submissions will appear here automatically.
            </div>
          ) : (
            <div className="divide-y divide-[#e6e1e2] mt-2">
              {recent.map((item) => {
                const meta = typeMeta[item.type];
                const Icon = meta.icon;
                return (
                  <button
                    key={`${item.type}-${item.id}`}
                    onClick={() => onNavigate(meta.tab)}
                    type="button"
                    className="w-full flex items-center gap-4 py-3.5 text-left hover:bg-[#f5f5f6]/70 rounded-lg px-2 transition cursor-pointer"
                  >
                    <div
                      className={`w-9 h-9 rounded-lg ${meta.bg} ${meta.color} flex items-center justify-center shrink-0`}
                    >
                      <Icon size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm text-[#211414] truncate">
                        {item.label}
                      </div>
                      <div className="text-xs text-[#5c5458] truncate">
                        {item.sub}
                      </div>
                    </div>
                    {item.time && (
                      <div className="text-[11px] text-[#5c5458] whitespace-nowrap shrink-0">
                        {new Date(item.time).toLocaleString(undefined, {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    )}
                    <ChevronRight
                      size={14}
                      className="text-[#e6e1e2] shrink-0"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* MEGTRACK Quick Actions & Corridor Panel */}
        <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-[#e6e1e2] shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="pb-4 border-b border-[#e6e1e2]">
              <h3 className="text-lg font-bold text-[#211414] m-0">
                Quick Actions
              </h3>
              <p className="text-xs text-[#5c5458] mt-0.5 m-0">
                Jump directly to MEGTRACK workflows
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onNavigate("quotes")}
                className="w-full flex items-center justify-between p-3.5 rounded-xl border border-[#e6e1e2] hover:border-[#d1293b]/50 hover:bg-[#d1293b]/5 transition text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-[#d1293b]" />
                  <span className="text-xs font-bold text-[#211414]">
                    Review Quote Requests
                  </span>
                </div>
                <ArrowRight size={14} className="text-[#5c5458]" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("tracking")}
                className="w-full flex items-center justify-between p-3.5 rounded-xl border border-[#e6e1e2] hover:border-[#d1293b]/50 hover:bg-[#d1293b]/5 transition text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <PackageSearch size={16} className="text-[#211414]" />
                  <span className="text-xs font-bold text-[#211414]">
                    Update Shipment Milestones
                  </span>
                </div>
                <ArrowRight size={14} className="text-[#5c5458]" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("partners")}
                className="w-full flex items-center justify-between p-3.5 rounded-xl border border-[#e6e1e2] hover:border-[#d1293b]/50 hover:bg-[#d1293b]/5 transition text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Handshake size={16} className="text-purple-600" />
                  <span className="text-xs font-bold text-[#211414]">
                    Manage Partner Network
                  </span>
                </div>
                <ArrowRight size={14} className="text-[#5c5458]" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("settings")}
                className="w-full flex items-center justify-between p-3.5 rounded-xl border border-[#e6e1e2] hover:border-[#d1293b]/50 hover:bg-[#d1293b]/5 transition text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Settings size={16} className="text-[#5c5458]" />
                  <span className="text-xs font-bold text-[#211414]">
                    Admin Password &amp; Settings
                  </span>
                </div>
                <ArrowRight size={14} className="text-[#5c5458]" />
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#211414] text-white space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#f2a7ae]">
              Active Corridor
            </div>
            <div className="text-sm font-bold">
              India Hubs → Australian Ports
            </div>
            <div className="text-xs text-white/70">
              Backend connected at{" "}
              <span className="font-mono text-white">
                {process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
