"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FileText, Plus, RefreshCw, Search } from "lucide-react";
import {
  createQuote,
  fetchQuotes,
  updateQuote,
  deleteQuote,
  type Quote,
} from "@/lib/api";

const STATUS_OPTIONS = [
  "new",
  "contacted",
  "quoted",
  "closed",
  "rejected",
] as const;

export default function QuotesPanel() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    fromCity: "",
    toCity: "",
    weight: "",
    serviceType: "courier",
  });

  async function loadQuotes() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchQuotes();
      setQuotes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load quotes");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function loadOnMount() {
      try {
        const data = await fetchQuotes();
        if (!cancelled) {
          setQuotes(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load quotes",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadOnMount();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await createQuote({
        name: form.name,
        email: form.email,
        phone: form.phone,
        fromCity: form.fromCity,
        toCity: form.toCity,
        weight: Number(form.weight) || 1,
        serviceType: form.serviceType,
      });
      setForm({
        name: "",
        email: "",
        phone: "",
        fromCity: "",
        toCity: "",
        weight: "",
        serviceType: "courier",
      });
      setShowForm(false);
      await loadQuotes();
      toast.success("Quote created.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to create quote";
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  async function onChangeStatus(id: string, status: string) {
    setBusyId(id);
    try {
      await updateQuote(id, { status });
      setQuotes((prev) =>
        prev.map((q) => (q._id === id ? { ...q, status } : q)),
      );
      toast.success(`Quote status updated to ${status}.`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Update failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setBusyId(null);
    }
  }

  async function onDelete(id: string) {
    if (!confirm("Delete this quote request?")) return;
    setBusyId(id);
    try {
      await deleteQuote(id);
      setQuotes((prev) => prev.filter((q) => q._id !== id));
      toast.success("Quote deleted.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Delete failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setBusyId(null);
    }
  }

  const filtered = quotes.filter((q) => {
    const term = search.toLowerCase();
    return (
      q.name?.toLowerCase().includes(term) ||
      q.email?.toLowerCase().includes(term) ||
      q.fromCity?.toLowerCase().includes(term) ||
      q.toCity?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-[#e6e1e2] shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#e6e1e2]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-[#211414] text-white rounded-xl shadow-sm">
            <FileText size={22} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#211414] m-0">Quotes</h2>
            <p className="text-xs text-[#5c5458] mt-0.5 m-0">
              Live quote requests from megtrack-backend
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => void loadQuotes()}
            className="px-3.5 py-2.5 rounded-xl border border-[#e6e1e2] text-xs font-semibold text-[#211414] hover:bg-[#f5f5f6] transition flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw size={14} /> Refresh
          </button>
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="bg-[#d1293b] hover:bg-[#b81f31] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Plus size={15} /> {showForm ? "Cancel" : "New Quote"}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-[#d1293b]/10 border border-[#d1293b]/30 text-sm text-[#b81f31] font-medium">
          {error}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="p-6 rounded-xl bg-[#f5f5f6] border border-[#e6e1e2] grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <input
            required
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="px-3.5 py-2.5 rounded-lg border border-[#e6e1e2] bg-white text-sm"
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="px-3.5 py-2.5 rounded-lg border border-[#e6e1e2] bg-white text-sm"
          />
          <input
            required
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="px-3.5 py-2.5 rounded-lg border border-[#e6e1e2] bg-white text-sm"
          />
          <input
            required
            placeholder="From City (e.g. Mumbai)"
            value={form.fromCity}
            onChange={(e) => setForm({ ...form, fromCity: e.target.value })}
            className="px-3.5 py-2.5 rounded-lg border border-[#e6e1e2] bg-white text-sm"
          />
          <input
            required
            placeholder="To City (e.g. Sydney)"
            value={form.toCity}
            onChange={(e) => setForm({ ...form, toCity: e.target.value })}
            className="px-3.5 py-2.5 rounded-lg border border-[#e6e1e2] bg-white text-sm"
          />
          <div className="flex gap-2">
            <input
              required
              type="number"
              min="0.1"
              step="0.1"
              placeholder="Weight (kg)"
              value={form.weight}
              onChange={(e) => setForm({ ...form, weight: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#e6e1e2] bg-white text-sm"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#211414] hover:bg-[#2c1c1d] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition shrink-0 cursor-pointer disabled:opacity-60"
            >
              {submitting ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      )}

      <div className="relative max-w-sm">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5c5458]"
        />
        <input
          type="text"
          placeholder="Search quotes by name, email, city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#e6e1e2] text-sm focus:outline-none focus:border-[#d1293b]"
        />
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-[#5c5458]">
          Loading quotes from backend...
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-12 text-center text-sm text-[#5c5458]">
          No quotes found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#e6e1e2] text-xs uppercase tracking-wider text-[#5c5458]">
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Route</th>
                <th className="py-3 px-4">Weight</th>
                <th className="py-3 px-4">Service</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e6e1e2]">
              {filtered.map((q, idx) => (
                <tr key={q._id || idx} className="hover:bg-[#f5f5f6]/60">
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-[#211414]">{q.name}</div>
                    <div className="text-xs text-[#5c5458]">
                      {q.email} · {q.phone}
                    </div>
                    {q.company && (
                      <div className="text-[10px] uppercase text-[#5c5458] mt-0.5">
                        {q.company}
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-medium">
                    {q.fromCity} → {q.toCity}
                    {q.state && (
                      <div className="text-xs text-[#5c5458]">{q.state}</div>
                    )}
                  </td>
                  <td className="py-3.5 px-4">{q.weight} kg</td>
                  <td className="py-3.5 px-4 capitalize">
                    {q.serviceType || "courier"}
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={q.status || "new"}
                      disabled={busyId === q._id}
                      onChange={(e) => onChangeStatus(q._id!, e.target.value)}
                      className="text-xs rounded-md border border-[#e6e1e2] px-2 py-1 bg-white"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(q._id!)}
                      disabled={busyId === q._id}
                      className="text-xs font-semibold text-[#d1293b] hover:underline disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
