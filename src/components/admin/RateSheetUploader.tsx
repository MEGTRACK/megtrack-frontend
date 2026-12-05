"use client";

import { useEffect, useRef, useState } from "react";
import {
  UploadCloud,
  FileSpreadsheet,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Trash2,
  RefreshCw,
} from "lucide-react";
import {
  fetchRateSheet,
  uploadRateSheet,
  clearRateSheet,
  type RateSheet,
  type RateSheetRate,
} from "@/lib/api";

type Banner = { type: "success" | "error"; text: string } | null;

export default function RateSheetUploader() {
  const [current, setCurrent] = useState<RateSheet | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<Banner>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function load() {
    setLoading(true);
    setResult(null);
    try {
      const sheet = await fetchRateSheet();
      setCurrent(sheet);
    } catch (e) {
      setResult({
        type: "error",
        text: e instanceof Error ? e.message : "Failed to load rate sheet",
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    async function loadOnMount() {
      try {
        const sheet = await fetchRateSheet();
        if (!cancelled) setCurrent(sheet);
      } catch (e) {
        if (!cancelled)
          setResult({
            type: "error",
            text: e instanceof Error ? e.message : "Failed to load rate sheet",
          });
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void loadOnMount();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleUpload() {
    if (!file) return;
    setBusy(true);
    setResult(null);
    try {
      const res = await uploadRateSheet(file);
      setResult({
        type: "success",
        text: `Replaced rate sheet — ${res.summary.zones} zones, ${res.summary.rates} rates imported.`,
      });
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      await load();
    } catch (e) {
      setResult({
        type: "error",
        text: e instanceof Error ? e.message : "Upload failed",
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleClear() {
    if (!confirm("Delete the current rate sheet? This cannot be undone."))
      return;
    setBusy(true);
    setResult(null);
    try {
      await clearRateSheet();
      setCurrent(null);
      setResult({ type: "success", text: "Rate sheet cleared." });
    } catch (e) {
      setResult({
        type: "error",
        text: e instanceof Error ? e.message : "Failed to clear data.",
      });
    } finally {
      setBusy(false);
    }
  }

  // Group rates by zoneGroup + zoneName for display.
  const grouped: Record<
    string,
    { group: string; zoneName: string; rows: RateSheetRate[] }
  > = {};
  for (const r of current?.rates ?? []) {
    const key = `${r.zoneGroup}::${r.zoneName}`;
    (grouped[key] ??= {
      group: r.zoneGroup,
      zoneName: r.zoneName,
      rows: [],
    }).rows.push(r);
  }

  return (
    <div className="space-y-6">
      {/* Upload card */}
      <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-[#e6e1e2] shadow-sm">
        <div className="flex items-start justify-between gap-3 mb-1">
          <div>
            <h2 className="text-xl font-bold text-[#211414] m-0 flex items-center gap-2">
              <FileSpreadsheet size={20} className="text-[#d1293b]" />
              Upload Rate Sheet (.xlsx)
            </h2>
            <p className="text-xs text-[#5c5458] mt-1">
              Uploading a new file <b>replaces all existing rate sheet data</b>.
              Old zones and rates are deleted and re-imported automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={load}
            disabled={loading || busy}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#e6e1e2] bg-white hover:border-[#d1293b]/40 flex items-center gap-1.5 disabled:opacity-50"
          >
            <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <label className="mt-6 flex items-center gap-3 px-4 py-3 border-2 border-dashed border-[#e6e1e2] rounded-xl cursor-pointer hover:border-[#d1293b] transition bg-[#f5f5f6]/40">
          <UploadCloud size={20} className="text-[#5c5458]" />
          <span className="text-sm text-[#5c5458] truncate">
            {file ? file.name : "Choose an Excel file…"}
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </label>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleUpload}
            disabled={!file || busy}
            className="bg-[#d1293b] hover:bg-[#b81f31] disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-sm flex items-center gap-2"
          >
            {busy ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <UploadCloud size={14} />
            )}
            {busy ? "Importing…" : "Upload & Replace"}
          </button>

          {current && (
            <button
              type="button"
              onClick={handleClear}
              disabled={busy}
              className="text-[#d1293b] hover:bg-[#d1293b]/10 border border-[#d1293b]/30 text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-2 disabled:opacity-50"
            >
              <Trash2 size={14} /> Clear Data
            </button>
          )}
        </div>

        {result && (
          <div
            className={`mt-4 flex items-start gap-2 text-xs font-semibold px-4 py-3 rounded-xl border ${
              result.type === "success"
                ? "bg-[#1e7a4f]/10 text-[#1e7a4f] border-[#1e7a4f]/25"
                : "bg-[#d1293b]/10 text-[#b81f31] border-[#d1293b]/25"
            }`}
          >
            {result.type === "success" ? (
              <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
            ) : (
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
            )}
            <span>{result.text}</span>
          </div>
        )}
      </div>

      {/* Current sheet preview */}
      {loading ? (
        <div className="p-6 text-center text-sm text-[#5c5458] bg-white rounded-2xl border border-[#e6e1e2]">
          Loading rate sheet…
        </div>
      ) : current ? (
        <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-[#e6e1e2] shadow-sm">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <h3 className="text-lg font-bold text-[#211414] m-0">
                Active Rate Sheet
              </h3>
              <p className="text-xs text-[#5c5458] mt-1">
                Uploaded {new Date(current.uploadedAt).toLocaleString()} ·{" "}
                {current.rates.length} rates across {current.zones.length} zone
                groups · {current.currency || "AUD"}
              </p>
            </div>
            <span className="bg-[#1e7a4f]/10 text-[#1e7a4f] border border-[#1e7a4f]/20 text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap">
              Active
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            {current.zones.map((z, i) => (
              <div
                key={`${z.group}-${z.name}-${i}`}
                className="p-3 bg-[#f5f5f6] rounded-lg text-xs border border-[#e6e1e2]"
              >
                <div className="font-bold text-[#211414]">
                  {z.name}{" "}
                  <span className="text-[#5c5458] font-normal">
                    ({z.group === "REST_OF_INDIA" ? "Rest of India" : z.group})
                  </span>
                </div>
                <div className="text-[#5c5458] mt-1">
                  {z.states?.join(" · ") || "—"}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            {Object.values(grouped).map((g) => (
              <div key={`${g.group}-${g.zoneName}`}>
                <h4 className="text-sm font-bold text-[#211414] mb-2">
                  {g.zoneName}{" "}
                  <span className="text-xs text-[#5c5458] font-normal">
                    — {g.group === "REST_OF_INDIA" ? "Rest of India" : g.group}{" "}
                    · {g.rows.length} rates
                  </span>
                </h4>
                <div className="overflow-x-auto rounded-xl border border-[#e6e1e2] max-h-[420px]">
                  <table className="w-full text-xs">
                    <thead className="bg-[#211414] text-white sticky top-0">
                      <tr>
                        <th className="text-left px-4 py-3 font-semibold uppercase tracking-wider">
                          Weight Slab
                        </th>
                        <th className="text-right px-4 py-3 font-semibold uppercase tracking-wider">
                          Price
                        </th>
                        <th className="text-right px-4 py-3 font-semibold uppercase tracking-wider">
                          Unit
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {g.rows.map((r, i) => (
                        <tr
                          key={i}
                          className="border-t border-[#e6e1e2] hover:bg-[#fafafa]"
                        >
                          <td className="px-4 py-2 font-medium text-[#211414]">
                            {r.slabLabel}
                          </td>
                          <td className="px-4 py-2 text-right font-mono font-semibold text-[#d1293b]">
                            ${r.pricePerKg.toFixed(2)}
                          </td>
                          <td className="px-4 py-2 text-right text-[#5c5458]">
                            {r.unit}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-2xl border border-[#e6e1e2] shadow-sm text-center py-16">
          <FileSpreadsheet className="w-12 h-12 text-[#e6e1e2] mx-auto mb-3" />
          <h3 className="text-lg font-bold text-[#211414]">
            No Rate Sheet Active
          </h3>
          <p className="text-sm text-[#5c5458] max-w-sm mx-auto mt-1">
            Upload an Excel file above to populate the rate sheet. This will
            display the zones and bulk rates here.
          </p>
        </div>
      )}
    </div>
  );
}
