"use client";

import { useState } from "react";
import {
  Boxes,
  ClipboardList,
  Package,
  Receipt,
  Handshake,
  Tag,
  FileSpreadsheet,
  Newspaper,
  Settings,
  Plus,
  Upload,
  CheckCircle2,
} from "lucide-react";

function PanelHeader({
  icon: Icon,
  title,
  subtitle,
  action,
}: {
  icon: typeof Boxes;
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#e6e1e2] mb-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-[#211414] text-white rounded-xl shadow-sm">
          <Icon size={22} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#211414] m-0">{title}</h2>
          <p className="text-xs text-[#5c5458] mt-0.5 m-0">{subtitle}</p>
        </div>
      </div>
      {action}
    </div>
  );
}

export function ServicesPanel() {
  const services = [
    { name: "Courier Import Handling", route: "India → Australia", status: "Active" },
    { name: "Cargo Import Handling", route: "India → Australia", status: "Active" },
    { name: "Customs Clearance", route: "Australian Ports", status: "Active" },
    { name: "Last-Mile Delivery", route: "Australia-wide", status: "Active" },
  ];

  return (
    <div className="bg-white p-8 rounded-2xl border border-[#e6e1e2] shadow-sm">
      <PanelHeader
        icon={Boxes}
        title="Services"
        subtitle="Manage freight, courier, and customs services offered on MEGTRACK"
        action={
          <button
            type="button"
            className="bg-[#d1293b] hover:bg-[#b81f31] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <Plus size={15} /> Add Service
          </button>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((s) => (
          <div
            key={s.name}
            className="p-4 rounded-xl border border-[#e6e1e2] bg-[#f5f5f6]/50 flex items-center justify-between"
          >
            <div>
              <div className="font-semibold text-sm text-[#211414]">{s.name}</div>
              <div className="text-xs text-[#5c5458] mt-0.5">{s.route}</div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#1e7a4f]/10 text-[#1e7a4f]">
              {s.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FormsPanel() {
  return (
    <div className="bg-white p-8 rounded-2xl border border-[#e6e1e2] shadow-sm">
      <PanelHeader
        icon={ClipboardList}
        title="Contact Inquiries"
        subtitle="Shipment inquiries submitted from the public contact form"
      />
      <div className="py-16 flex flex-col items-center justify-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#f5f5f6] text-[#5c5458] flex items-center justify-center mb-4 border border-[#e6e1e2]">
          <ClipboardList size={26} />
        </div>
        <h3 className="text-base font-bold text-[#211414] m-0">
          No Contact Inquiries Yet
        </h3>
        <p className="text-xs text-[#5c5458] mt-1 max-w-md m-0">
          Frontend view ready. Connect to a contact-inquiries endpoint when backend support is added.
        </p>
      </div>
    </div>
  );
}

export function BookingsPanel() {
  return (
    <div className="bg-white p-8 rounded-2xl border border-[#e6e1e2] shadow-sm">
      <PanelHeader
        icon={Package}
        title="Shipment Bookings"
        subtitle="All India to Australia shipments booked via the public portal"
      />
      <div className="py-16 flex flex-col items-center justify-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#f5f5f6] text-[#5c5458] flex items-center justify-center mb-4 border border-[#e6e1e2]">
          <Package size={26} />
        </div>
        <h3 className="text-base font-bold text-[#211414] m-0">
          Bookings Queue Empty
        </h3>
        <p className="text-xs text-[#5c5458] mt-1 max-w-md m-0">
          Frontend view ready. Confirmed bookings and airway bill assignments will appear here.
        </p>
      </div>
    </div>
  );
}

export function InvoicesPanel() {
  return (
    <div className="bg-white p-8 rounded-2xl border border-[#e6e1e2] shadow-sm">
      <PanelHeader
        icon={Receipt}
        title="Invoices"
        subtitle="Download invoices for confirmed shipments only"
      />
      <div className="py-16 flex flex-col items-center justify-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#f5f5f6] text-[#5c5458] flex items-center justify-center mb-4 border border-[#e6e1e2]">
          <Receipt size={26} />
        </div>
        <h3 className="text-base font-bold text-[#211414] m-0">
          No Invoices Generated
        </h3>
        <p className="text-xs text-[#5c5458] mt-1 max-w-md m-0">
          Frontend view ready. Invoices for confirmed shipments will be downloadable here.
        </p>
      </div>
    </div>
  );
}

export function PartnersPanel() {
  return (
    <div className="bg-white p-8 rounded-2xl border border-[#e6e1e2] shadow-sm">
      <PanelHeader
        icon={Handshake}
        title="Partners"
        subtitle="B2B shipping partnership applications from the public site"
      />
      <div className="py-16 flex flex-col items-center justify-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#f5f5f6] text-[#5c5458] flex items-center justify-center mb-4 border border-[#e6e1e2]">
          <Handshake size={26} />
        </div>
        <h3 className="text-base font-bold text-[#211414] m-0">
          Partner Applications
        </h3>
        <p className="text-xs text-[#5c5458] mt-1 max-w-md m-0">
          Frontend view ready. Review India pickup hubs and Australian partner inquiries here.
        </p>
      </div>
    </div>
  );
}

export function OffersPanel() {
  return (
    <div className="bg-white p-8 rounded-2xl border border-[#e6e1e2] shadow-sm">
      <PanelHeader
        icon={Tag}
        title="Offers"
        subtitle="Promotions, special freight rates, and seasonal discounts"
        action={
          <button
            type="button"
            className="bg-[#d1293b] hover:bg-[#b81f31] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <Plus size={15} /> Create Offer
          </button>
        }
      />
      <div className="py-16 flex flex-col items-center justify-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#f5f5f6] text-[#5c5458] flex items-center justify-center mb-4 border border-[#e6e1e2]">
          <Tag size={26} />
        </div>
        <h3 className="text-base font-bold text-[#211414] m-0">
          Promotional Offers
        </h3>
        <p className="text-xs text-[#5c5458] mt-1 max-w-md m-0">
          Configure custom discount banners, seasonal specials, or customized freight deals.
        </p>
      </div>
    </div>
  );
}

export function RatesPanel() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  return (
    <div className="bg-white p-8 rounded-2xl border border-[#e6e1e2] shadow-sm">
      <PanelHeader
        icon={FileSpreadsheet}
        title="Rate Sheet"
        subtitle="Upload the Excel rate sheet — old data is replaced automatically"
      />
      <label className="border-2 border-dashed border-[#e6e1e2] hover:border-[#d1293b] rounded-2xl p-12 flex flex-col items-center justify-center text-center cursor-pointer transition bg-[#f5f5f6]/40">
        <Upload size={28} className="text-[#d1293b] mb-3" />
        <div className="text-sm font-bold text-[#211414]">
          {selectedFile ? `Selected: ${selectedFile}` : "Click to select .xlsx or .csv rate sheet"}
        </div>
        <div className="text-xs text-[#5c5458] mt-1">
          Frontend uploader preview — backend sync can be wired later
        </div>
        <input
          type="file"
          accept=".xlsx,.xls,.csv"
          className="hidden"
          onChange={(e) => setSelectedFile(e.target.files?.[0]?.name || null)}
        />
      </label>
    </div>
  );
}

export function BlogsPanel() {
  return (
    <div className="bg-white p-8 rounded-2xl border border-[#e6e1e2] shadow-sm">
      <PanelHeader
        icon={Newspaper}
        title="Blogs"
        subtitle="Manage shipping guides, customs updates, and announcements"
        action={
          <button
            type="button"
            className="bg-[#d1293b] hover:bg-[#b81f31] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <Plus size={15} /> New Post
          </button>
        }
      />
      <div className="py-16 flex flex-col items-center justify-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#f5f5f6] text-[#5c5458] flex items-center justify-center mb-4 border border-[#e6e1e2]">
          <Newspaper size={26} />
        </div>
        <h3 className="text-base font-bold text-[#211414] m-0">
          Blog Manager
        </h3>
        <p className="text-xs text-[#5c5458] mt-1 max-w-md m-0">
          Frontend view ready. Create, edit, and publish MEGTRACK articles here.
        </p>
      </div>
    </div>
  );
}

export function SettingsPanel() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-white p-8 rounded-2xl border border-[#e6e1e2] shadow-sm space-y-6">
      <PanelHeader
        icon={Settings}
        title="Settings"
        subtitle="MEGTRACK admin portal & notification preferences"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
        <div>
          <label className="block text-xs font-semibold text-[#211414] mb-1.5">
            Portal Name
          </label>
          <input
            defaultValue="MEGTRACK Freight Forwarding"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#e6e1e2] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#211414] mb-1.5">
            Backend API URL
          </label>
          <input
            readOnly
            value={process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#e6e1e2] bg-[#f5f5f6] text-sm text-[#5c5458]"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="bg-[#d1293b] hover:bg-[#b81f31] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition cursor-pointer"
        >
          Save Settings
        </button>
        {saved && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e7a4f]">
            <CheckCircle2 size={15} /> Saved locally
          </span>
        )}
      </div>
    </div>
  );
}
