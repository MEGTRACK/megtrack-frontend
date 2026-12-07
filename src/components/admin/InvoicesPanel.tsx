"use client";

import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  Search,
  RefreshCw,
  Loader2,
  Receipt,
  Printer,
  Eye,
  X,
  CheckCircle2,
} from "lucide-react";

// --- MOCK DATA FOR DEMO ---
const MOCK_BOOKINGS = [
  {
    _id: "1",
    awbNo: "MEG-123456",
    shipper: {
      shipperName: "Rahul Sharma",
      shipperAddress: "123 MG Road",
      shipperCity: "Mumbai",
      shipperState: "Maharashtra",
      shipperPhone: "9876543210",
    },
    receiver: {
      receiverName: "John Doe",
      receiverCity: "Sydney",
      receiverState: "New South Wales",
    },
    boxes: [
      { weightKg: 5, lengthCm: 30, widthCm: 20, heightCm: 10, quantity: 1 },
      { weightKg: 2, lengthCm: 20, widthCm: 15, heightCm: 10, quantity: 1 },
    ],
    totalAmount: 129.5,
    status: "CONFIRMED",
    createdAt: new Date().toISOString(),
    paidAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: "2",
    awbNo: "MEG-789012",
    shipper: {
      shipperName: "Priya Patel",
      shipperAddress: "45 Nehru Nagar",
      shipperCity: "Delhi",
      shipperState: "Delhi",
      shipperPhone: "9988776655",
    },
    receiver: {
      receiverName: "Jane Smith",
      receiverCity: "Melbourne",
      receiverState: "Victoria",
    },
    boxes: [
      { weightKg: 10, lengthCm: 40, widthCm: 30, heightCm: 20, quantity: 1 },
    ],
    totalAmount: 185.0,
    status: "CONFIRMED",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    paidAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 29 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const MEGTRACK = {
  name: "MEGTRACK",
  fullAddress: "Level 1, 123 Collins Street, Melbourne VIC 3000, Australia",
  abn: "12 345 678 901",
  email: "hello@megtrack.com.au",
  website: "www.megtrack.com.au",
  logo: "/megtrack-logo.png",
};

const formatMoney = (n: number | undefined) => `AUD $${(n ?? 0).toFixed(2)}`;

const formatDate = (iso: string | undefined) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-AU", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

const totalBoxes = (b: any) =>
  (b.boxes || []).reduce(
    (sum: number, box: any) => sum + Number(box.quantity ?? 1),
    0,
  );

export default function InvoicesPanel() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [preview, setPreview] = useState<any | null>(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      // 🚀 SIMULATE FETCHING BOOKINGS (Replace with API call later)
      await new Promise((resolve) => setTimeout(resolve, 500));
      setBookings(MOCK_BOOKINGS);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const filtered = bookings.filter((b) => {
    const q = search.toLowerCase();
    return (
      b.awbNo?.toLowerCase().includes(q) ||
      b.shipper?.shipperName?.toLowerCase().includes(q) ||
      b.receiver?.receiverName?.toLowerCase().includes(q)
    );
  });

  const printInvoice = (b: any) => {
    const html = buildInvoiceHTML(b);
    const win = window.open("", "_blank", "width=900,height=1100");
    if (!win) {
      toast.error("Pop-up blocked. Please allow pop-ups to download the invoice.");
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
    win.onload = () => {
      setTimeout(() => {
        win.focus();
        win.print();
      }, 300);
    };
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#51626a]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search AWB, Shipper, Receiver..."
            className="pl-8 pr-3 py-2 rounded-lg border border-[#e6e1e2] text-sm w-72 focus:outline-none focus:ring-2 focus:ring-[#d1293b]/20 focus:border-[#d1293b]"
          />
        </div>
        <button
          onClick={fetchBookings}
          className="px-3 py-2 bg-[#f5f5f6] hover:bg-[#e6e1e2] rounded-lg text-sm font-semibold flex items-center gap-1.5 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
        <span className="text-sm text-[#5c5458] ml-auto">
          {filtered.length} confirmed booking
          {filtered.length === 1 ? "" : "s"} ready for invoice
        </span>
      </div>

      {/* Table */}
      <div className="border border-[#e6e1e2] rounded-xl overflow-hidden bg-white">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-[#5c5458]">
            <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading…
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-[#5c5458]">
            <Receipt className="w-10 h-10 mx-auto mb-2 opacity-40" />
            <div className="font-semibold">No confirmed bookings yet.</div>
            <div className="text-xs mt-1">
              Invoices only appear once a booking is marked{" "}
              <span className="font-mono font-bold">CONFIRMED</span> from the
              Bookings tab.
            </div>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-[#f5f5f6] text-[#211414] text-xs uppercase tracking-wide">
              <tr>
                <th className="text-left px-4 py-3">AWB / Date</th>
                <th className="text-left px-4 py-3">Bill To</th>
                <th className="text-left px-4 py-3">Ship To</th>
                <th className="text-left px-4 py-3">Amount</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => {
                const id = b.id || b._id || b.awbNo;
                return (
                  <tr
                    key={id}
                    className="border-t border-[#e6e1e2]/60 hover:bg-[#f5f5f6]/50"
                  >
                    <td className="px-4 py-3">
                      <div className="font-mono font-bold text-[#d1293b]">
                        {b.awbNo}
                      </div>
                      <div className="text-xs text-[#5c5458] mt-0.5">
                        {formatDate(b.createdAt)}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#211414]">
                        {b.shipper?.shipperName}
                      </div>
                      <div className="text-xs text-[#5c5458]">
                        {b.shipper?.shipperCity}, {b.shipper?.shipperState}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#211414]">
                        {b.receiver?.receiverName}
                      </div>
                      <div className="text-xs text-[#5c5458]">
                        {b.receiver?.receiverCity}, {b.receiver?.receiverState}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-[#211414]">
                      {formatMoney(b.totalAmount)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full bg-[#1e7a4f]/10 text-[#1e7a4f] border border-[#1e7a4f]/20">
                        <CheckCircle2 className="w-3 h-3" /> CONFIRMED
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        onClick={() => setPreview(b)}
                        className="text-xs font-semibold text-[#211414] hover:text-[#d1293b] mr-3 inline-flex items-center gap-1"
                        title="Preview"
                      >
                        <Eye className="w-4 h-4 inline" />
                      </button>
                      <button
                        onClick={() => printInvoice(b)}
                        className="text-xs font-bold bg-[#d1293b] hover:bg-[#b81f31] text-white px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition"
                        title="Download / Print Invoice"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Download
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Preview Modal */}
      {preview && (
        <div className="fixed inset-0 z-50 bg-[#211414]/60 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-[850px] shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#e6e1e2] sticky top-0 bg-white z-10">
              <h2 className="font-bold text-[#211414]">
                Invoice Preview —{" "}
                <span className="text-[#d1293b] font-mono">
                  {preview.awbNo}
                </span>
              </h2>
              <button
                onClick={() => setPreview(null)}
                className="text-[#5c5458] hover:text-[#211414]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-0 bg-white">
              <div
                className="bg-white mx-auto"
                dangerouslySetInnerHTML={{
                  __html: buildInvoiceBodyHTML(preview),
                }}
              />
            </div>

            <div className="px-6 py-4 border-t border-[#e6e1e2] flex justify-end gap-2 bg-white rounded-b-2xl">
              <button
                onClick={() => setPreview(null)}
                className="px-4 py-2 bg-[#f5f5f6] rounded-lg text-sm font-semibold hover:bg-[#e6e1e2]"
              >
                Close
              </button>
              <button
                onClick={() => printInvoice(preview)}
                className="px-4 py-2 bg-[#d1293b] hover:bg-[#b81f31] text-white rounded-lg text-sm font-bold flex items-center gap-2"
              >
                <Printer className="w-4 h-4" /> Download / Print
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================================================================== */
/* INVOICE HTML BUILDERS                                                */
/* ==================================================================== */

function buildInvoiceBodyHTML(b: any): string {
  const boxes = b.boxes || [];
  const totalWeight = boxes.reduce(
    (sum: number, box: any) => sum + Number(box.weightKg ?? 0),
    0,
  );
  const qty = totalBoxes(b) || 1;
  const amount = b.totalAmount ?? 0;

  const packageRows = boxes.length
    ? boxes
        .map(
          (box: any, i: number) => `
      <tr style="border-bottom:1px solid #f3f4f6;page-break-inside:avoid;">
        <td style="padding:10px 16px;font-size:12px;color:#211414;">Box #${i + 1}</td>
        <td style="padding:10px 16px;font-size:12px;color:#211414;">${box.weightKg ?? "—"} kg</td>
        <td style="padding:10px 16px;font-size:12px;color:#211414;">${box.lengthCm ?? "—"} × ${box.widthCm ?? "—"} × ${box.heightCm ?? "—"}</td>
        <td style="padding:10px 16px;font-size:12px;color:#211414;">Air Freight</td>
      </tr>`,
        )
        .join("")
    : `<tr><td colspan="4" style="padding:10px 16px;font-size:12px;color:#5c5458;">No package details available.</td></tr>`;

  const mainItemDetails = boxes.length
    ? boxes
        .map(
          (box: any, i: number) =>
            `<div style="font-size:11px;color:#5c5458;margin-top:4px;">${box.quantity ?? 1} Box | ${box.weightKg ?? "—"} kg ${
              box.lengthCm
                ? `| ${box.lengthCm} × ${box.widthCm} × ${box.heightCm} cm`
                : ""
            } | AWB: ${b.awbNo}</div>`,
        )
        .join("")
    : `<div style="font-size:11px;color:#5c5458;margin-top:4px;">1 Box | ${totalWeight} kg | AWB: ${b.awbNo}</div>`;

  return `
    <div style="font-family:'Helvetica Neue',Arial,sans-serif;color:#211414;background:#ffffff;width:100%;display:flex;flex-direction:column;flex:1;line-height:1.4;text-align:left;">

      <!-- 1. TOP DARK HEADER -->
      <div style="background:#211414;min-height:88px;padding:22px 40px;display:flex;justify-content:space-between;align-items:center;gap:24px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${MEGTRACK.logo}" alt="MEGTRACK" style="display:block;flex-shrink:0;width:120px;height:auto;object-fit:contain;" />
        </div>
        <div style="font-size:26px;line-height:1;font-weight:900;color:#d1293b;letter-spacing:0.04em;">INVOICE</div>
      </div>

      <!-- 2. SUB-HEADER -->
      <div style="padding:20px 40px;display:flex;justify-content:space-between;align-items:flex-start;gap:32px;border-bottom:2px solid #d1293b;">
        <div style="flex:1;min-width:0;font-size:11px;color:#5c5458;line-height:1.8;">
          <div>${MEGTRACK.fullAddress}</div>
          <div>ABN: ${MEGTRACK.abn}</div>
          <div>${MEGTRACK.email} | ${MEGTRACK.website}</div>
        </div>
        <div style="flex-shrink:0;font-size:11px;text-align:right;line-height:1.8;white-space:nowrap;">
          <div><span style="font-weight:800;color:#211414;">Invoice #</span> <span style="font-family:'Courier New',monospace;font-weight:700;">${b.awbNo}</span></div>
          <div><span style="color:#5c5458;">Date:</span> ${formatDate(b.createdAt)}</div>
          <div><span style="color:#5c5458;">Due Date:</span> ${formatDate(
            b.dueDate ||
              new Date(
                new Date(b.createdAt).getTime() + 30 * 24 * 60 * 60 * 1000,
              ).toISOString(),
          )}</div>
          <div><span style="color:#5c5458;">Paid On:</span> ${formatDate(b.paidAt || b.createdAt)}</div>
        </div>
      </div>

      <!-- 3. FROM / BILL TO -->
      <div style="padding:24px 40px;display:flex;justify-content:space-between;align-items:flex-start;gap:40px;">
        <div style="flex:1;min-width:0;">
          <div style="font-size:10px;font-weight:800;color:#5c5458;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px;">FROM</div>
          <div style="font-size:13px;font-weight:800;color:#211414;">${MEGTRACK.name.toUpperCase()}</div>
          <div style="font-size:12px;color:#5c5458;line-height:1.6;margin-top:4px;">
            ${MEGTRACK.fullAddress}<br/>
            Australia
          </div>
        </div>
        <div style="flex:1;min-width:0;text-align:right;overflow-wrap:break-word;">
          <div style="font-size:10px;font-weight:800;color:#5c5458;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px;">BILL TO</div>
          <div style="font-size:13px;font-weight:800;color:#211414;">${b.shipper?.shipperName ?? "Customer"}</div>
          <div style="font-size:12px;color:#5c5458;line-height:1.6;margin-top:4px;">
            ${b.shipper?.shipperAddress ?? "—"}<br/>
            ${b.shipper?.shipperCity ? b.shipper.shipperCity + ", " + b.shipper.shipperState + ", India" : ""}<br/>
            Phone: ${b.shipper?.shipperPhone ?? "—"}
          </div>
        </div>
      </div>

      <!-- 4. AWB STRIP -->
      <div style="margin:0 40px;background:#f5f5f6;border-radius:8px;padding:16px 20px;display:flex;justify-content:space-between;align-items:flex-start;gap:20px;">
        <div>
          <div style="font-size:10px;font-weight:800;color:#5c5458;letter-spacing:0.1em;text-transform:uppercase;">AWB NO.</div>
          <div style="font-size:13px;font-weight:900;color:#211414;font-family:'Courier New',monospace;margin-top:6px;">${b.awbNo}</div>
        </div>
        <div>
          <div style="font-size:10px;font-weight:800;color:#5c5458;letter-spacing:0.1em;text-transform:uppercase;">SHIP DATE</div>
          <div style="font-size:13px;font-weight:700;color:#211414;margin-top:6px;">${formatDate(b.createdAt)}</div>
        </div>
        <div>
          <div style="font-size:10px;font-weight:800;color:#5c5458;letter-spacing:0.1em;text-transform:uppercase;">SHIP TO</div>
          <div style="font-size:13px;font-weight:700;color:#211414;margin-top:6px;">${b.receiver?.receiverCity ?? "—"}, Australia</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:10px;font-weight:800;color:#5c5458;letter-spacing:0.1em;text-transform:uppercase;">AMOUNT PAID</div>
          <div style="font-size:15px;font-weight:900;color:#1e7a4f;margin-top:5px;white-space:nowrap;">${formatMoney(amount)}</div>
        </div>
      </div>

      <!-- 5. ITEM TABLE -->
      <div style="padding:24px 40px 12px;">
        <table style="width:100%;border-collapse:collapse;">
          <thead>
            <tr style="background:#211414;color:#ffffff;">
              <th style="text-align:left;padding:10px 16px;font-size:11px;font-weight:700;letter-spacing:0.05em;">Item Description</th>
              <th style="text-align:center;padding:10px 16px;font-size:11px;font-weight:700;letter-spacing:0.05em;width:60px;">Qty</th>
              <th style="text-align:right;padding:10px 16px;font-size:11px;font-weight:700;letter-spacing:0.05em;width:120px;white-space:nowrap;">Rate (AUD)</th>
              <th style="text-align:right;padding:10px 16px;font-size:11px;font-weight:700;letter-spacing:0.05em;width:120px;white-space:nowrap;">Amount (AUD)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom:1px solid #e5e7eb;">
              <td style="padding:14px 16px;font-size:12px;color:#211414;vertical-align:top;">
                <div style="font-weight:700;margin-bottom:2px;">India to Australia — Door to Door Shipping</div>
                ${mainItemDetails}
              </td>
              <td style="padding:14px 16px;font-size:12px;color:#211414;text-align:center;vertical-align:top;">${qty}</td>
              <td style="padding:14px 16px;font-size:12px;color:#211414;text-align:right;vertical-align:top;white-space:nowrap;font-family:'Courier New',monospace;">${formatMoney(amount)}</td>
              <td style="padding:14px 16px;font-size:12px;color:#211414;text-align:right;vertical-align:top;white-space:nowrap;font-family:'Courier New',monospace;">${formatMoney(amount)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 6. TOTALS BLOCK -->
      <div style="padding:0 40px;display:flex;justify-content:flex-end;page-break-inside:avoid;">
        <table style="border-collapse:collapse;min-width:320px;font-size:12px;">
          <tr>
            <td style="padding:6px 16px;color:#5c5458;">Subtotal</td>
            <td style="padding:6px 16px;text-align:right;white-space:nowrap;color:#211414;font-family:'Courier New',monospace;">${formatMoney(amount)}</td>
          </tr>
          <tr>
            <td style="padding:6px 16px;color:#5c5458;">GST (0% — Export Service)</td>
            <td style="padding:6px 16px;text-align:right;white-space:nowrap;color:#211414;font-family:'Courier New',monospace;">AUD $0.00</td>
          </tr>
          <tr>
            <td style="padding:6px 16px 10px;color:#5c5458;">Other Taxes</td>
            <td style="padding:6px 16px 10px;text-align:right;white-space:nowrap;color:#211414;font-family:'Courier New',monospace;">AUD $0.00</td>
          </tr>
          <tr style="background:#ecfdf5;border-top:2px solid #211414;">
            <td style="padding:10px 16px;font-weight:800;color:#211414;">Amount Paid (${formatDate(b.paidAt || b.createdAt)})</td>
            <td style="padding:10px 16px;text-align:right;white-space:nowrap;font-weight:800;color:#211414;font-family:'Courier New',monospace;">− ${formatMoney(amount)}</td>
          </tr>
          <tr style="background:#ecfdf5;">
            <td style="padding:10px 16px;font-weight:900;color:#211414;text-transform:uppercase;">BALANCE DUE</td>
            <td style="padding:10px 16px;text-align:right;white-space:nowrap;font-weight:900;color:#1e7a4f;font-family:'Courier New',monospace;font-size:13px;">AUD $0.00</td>
          </tr>
        </table>
      </div>

      <!-- 7. PACKAGE DETAILS -->
      <div style="padding:24px 40px;flex:1;">
        <div style="font-size:12px;font-weight:900;color:#211414;letter-spacing:0.05em;text-transform:uppercase;margin-bottom:12px;">PACKAGE DETAILS</div>
        <table style="width:100%;border-collapse:collapse;background:#ffffff;table-layout:fixed;">
          <thead>
            <tr style="background:#f5f5f6;border-bottom:1px solid #e5e7eb;">
              <th style="text-align:left;padding:10px 16px;font-size:11px;font-weight:700;color:#211414;">Box #</th>
              <th style="text-align:left;padding:10px 16px;font-size:11px;font-weight:700;color:#211414;">Weight</th>
              <th style="text-align:left;padding:10px 16px;font-size:11px;font-weight:700;color:#211414;">Dimensions (cm)</th>
              <th style="text-align:left;padding:10px 16px;font-size:11px;font-weight:700;color:#211414;">Service</th>
            </tr>
          </thead>
          <tbody>
            ${packageRows}
          </tbody>
        </table>
      </div>

      <!-- 8. FOOTER -->
      <div style="background:#211414;padding:16px 40px;display:flex;justify-content:space-between;align-items:center;gap:24px;margin-top:auto;page-break-inside:avoid;">
        <div style="font-size:10px;color:#a1a1aa;">
          ${MEGTRACK.name} · ${MEGTRACK.fullAddress} · ABN: ${MEGTRACK.abn}
        </div>
        <div style="font-size:10px;color:#a1a1aa;white-space:nowrap;">
          Page 1 of 1
        </div>
      </div>

    </div>
  `;
}

function buildInvoiceHTML(b: any): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Invoice ${b.awbNo}</title>
  <style>
    @page { size: portrait; margin: 0; }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    html, body { margin: 0; padding: 0; background: #ffffff; }
    .invoice-page {
      width: 100%;
      min-height: calc((100vh - 2px) / var(--zoom, 1));
      display: flex;
      flex-direction: column;
    }
  </style>
</head>
<body>
  <div class="invoice-page">
    ${buildInvoiceBodyHTML(b)}
  </div>
  <script>
    (function () {
      var page = document.querySelector(".invoice-page");
      page.style.width = "794px";
      page.style.minHeight = "0";
      var zoom = Math.min(1, 1030 / page.scrollHeight);
      page.style.width = "";
      page.style.minHeight = "";
      page.style.setProperty("--zoom", zoom);
      page.style.zoom = zoom;
    })();
  </script>
</body>
</html>`;
}
