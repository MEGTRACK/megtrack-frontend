"use client";

import {
  LayoutDashboard,
  Boxes,
  ClipboardList,
  FileText,
  PackageSearch,
  Package,
  Receipt,
  Handshake,
  Tag,
  FileSpreadsheet,
  Newspaper,
  Settings,
  LogOut,
  ChevronRight,
  X,
} from "lucide-react";

export type AdminTab =
  | "dashboard"
  | "services"
  | "forms"
  | "quotes"
  | "tracking"
  | "bookings"
  | "invoices"
  | "partners"
  | "offers"
  | "rates"
  | "blogs"
  | "settings";

interface AdminSidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  onLogout: () => void;
  mobileOpen?: boolean;
  onClose?: () => void;
}

const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] =
  [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "services", label: "Services", icon: Boxes },
    { id: "forms", label: "Forms", icon: ClipboardList },
    { id: "quotes", label: "Quotes", icon: FileText },
    { id: "tracking", label: "Tracking", icon: PackageSearch },
    { id: "bookings", label: "Bookings", icon: Package },
    { id: "invoices", label: "Invoices", icon: Receipt },
    { id: "partners", label: "Partners", icon: Handshake },
    { id: "offers", label: "Offers", icon: Tag },
    { id: "rates", label: "Rate Sheet", icon: FileSpreadsheet },
    { id: "blogs", label: "Blogs", icon: Newspaper },
    { id: "settings", label: "Settings", icon: Settings },
  ];

export default function AdminSidebar({
  activeTab,
  setActiveTab,
  onLogout,
  mobileOpen = false,
  onClose,
}: AdminSidebarProps) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#211414] text-white flex flex-col h-screen shrink-0 border-r border-[#2c1c1d] shadow-2xl select-none transition-transform duration-200 md:sticky md:top-0 md:z-30 md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-[#2c1c1d] flex items-center justify-between gap-3 bg-[#1a0f10]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#d1293b] text-white font-black text-lg flex items-center justify-center shadow-md shrink-0">
              M
            </div>
            <div>
              <h2 className="text-lg font-black text-white tracking-tight m-0 leading-none">
                MEGTRACK Admin
              </h2>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#f2a7ae]">
                India → Australia
              </span>
            </div>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="md:hidden p-1.5 rounded-lg text-[#f2a7ae] hover:bg-[#2c1c1d] hover:text-white cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="px-3 mb-2 text-[10px] font-black tracking-widest text-[#f5f5f6]/40 uppercase">
            Menu
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    onClose?.();
                  }}
                  type="button"
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group text-left cursor-pointer ${
                    isActive
                      ? "bg-[#d1293b] text-white shadow-lg shadow-[#d1293b]/20 font-semibold translate-x-1"
                      : "text-[#f5f5f6]/80 hover:bg-[#2c1c1d] hover:text-white hover:translate-x-1"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      size={17}
                      className={`transition-transform duration-200 ${
                        isActive
                          ? "text-white scale-105"
                          : "text-[#f2a7ae] group-hover:scale-110"
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight
                    size={14}
                    className={`transition-all duration-200 ${
                      isActive
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#2c1c1d] bg-[#1a0f10]/90">
          <button
            onClick={onLogout}
            type="button"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#d1293b]/40 text-[#f2a7ae] hover:text-white hover:bg-[#d1293b] hover:border-[#d1293b] font-semibold text-xs tracking-wide transition-all duration-200 shadow-sm cursor-pointer"
          >
            <LogOut size={15} />
            <span>Terminate Session (Logout)</span>
          </button>
        </div>
      </aside>
    </>
  );
}
