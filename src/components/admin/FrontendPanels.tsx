"use client";

import { useEffect, useState } from "react";
import {
  fetchPartners,
  updatePartner,
  deletePartner,
  fetchContacts,
  updateContact,
  deleteContact,
  type Partner,
  type PartnerStatus,
  type Contact,
  type ContactStatus,
} from "@/lib/api";

const PARTNER_STATUS_OPTIONS = [
  "new",
  "contacted",
  "onboarding",
  "active",
  "rejected",
] as const;

const CONTACT_STATUS_OPTIONS = ["new", "read", "replied", "archived"] as const;

export function FormsPanel() {
  const [activeSubTab, setActiveSubTab] = useState<"partners" | "contacts">(
    "partners",
  );

  return (
    <div className="space-y-5">
      <div className="flex gap-2 border-b border-[#e6e1e2] pb-2">
        <button
          type="button"
          onClick={() => setActiveSubTab("partners")}
          className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition ${
            activeSubTab === "partners"
              ? "bg-white text-[#d1293b] border-b-2 border-[#d1293b]"
              : "text-[#5c5458] hover:text-[#211414]"
          }`}
        >
          Partner Submissions
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab("contacts")}
          className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition ${
            activeSubTab === "contacts"
              ? "bg-white text-[#d1293b] border-b-2 border-[#d1293b]"
              : "text-[#5c5458] hover:text-[#211414]"
          }`}
        >
          Contact Messages
        </button>
      </div>

      {activeSubTab === "partners" && <PartnersList />}
      {activeSubTab === "contacts" && <ContactsList />}
    </div>
  );
}

/* ---------------- Partners List ---------------- */

function PartnersList() {
  const [rows, setRows] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPartners();
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load submissions");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    async function loadOnMount() {
      try {
        const data = await fetchPartners();
        if (!cancelled) setRows(Array.isArray(data) ? data : []);
      } catch (e) {
        if (!cancelled)
          setError(
            e instanceof Error ? e.message : "Failed to load submissions",
          );
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void loadOnMount();
    return () => {
      cancelled = true;
    };
  }, []);

  async function onChangeStatus(id: string, status: PartnerStatus) {
    setBusyId(id);
    try {
      await updatePartner(id, { status });
      setRows((prev) => prev.map((r) => (r._id === id ? { ...r, status } : r)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Update failed");
    } finally {
      setBusyId(null);
    }
  }

  async function onDelete(id: string) {
    if (!confirm("Delete this partner enquiry?")) return;
    setBusyId(id);
    try {
      await deletePartner(id);
      setRows((prev) => prev.filter((r) => r._id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#211414]">
            Partner Form Submissions
          </h2>
          <p className="text-xs text-[#5c5458]">
            Enquiries submitted via the public “Become a partner” form.
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#e6e1e2] bg-white hover:border-[#d1293b]/40"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
          {error}
        </div>
      )}

      {loading ? (
        <div className="p-6 text-center text-sm text-[#5c5458] bg-white rounded-2xl border border-[#e6e1e2]">
          Loading submissions…
        </div>
      ) : rows.length === 0 ? (
        <div className="p-6 text-center text-sm text-[#5c5458] bg-white rounded-2xl border border-[#e6e1e2]">
          No partner submissions yet.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#e6e1e2] shadow-sm overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-[#f5f5f6] text-[#5c5458] uppercase tracking-wider">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Submitted</th>
                <th className="text-left px-4 py-3 font-semibold">Company</th>
                <th className="text-left px-4 py-3 font-semibold">Contact</th>
                <th className="text-left px-4 py-3 font-semibold">Cities</th>
                <th className="text-left px-4 py-3 font-semibold">Volume</th>
                <th className="text-left px-4 py-3 font-semibold">Data</th>
                <th className="text-left px-4 py-3 font-semibold">Status</th>
                <th className="text-right px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr
                  key={r._id}
                  className="border-t border-[#e6e1e2] hover:bg-[#fafafa]"
                >
                  <td className="px-4 py-3 text-[#5c5458] whitespace-nowrap">
                    {new Date(r.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#211414]">
                    {r.company}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-[#211414]">{r.name}</div>
                    <a
                      href={`mailto:${r.email}`}
                      className="text-[#d1293b] hover:underline"
                    >
                      {r.email}
                    </a>
                    <div className="text-[#5c5458]">{r.country}</div>
                  </td>
                  <td className="px-4 py-3 text-[#5c5458]">
                    {r.cities || "—"}
                  </td>
                  <td className="px-4 py-3 text-[#5c5458]">
                    {r.monthlyVolume}
                  </td>
                  <td className="px-4 py-3 text-[#5c5458]">{r.dataFormat}</td>
                  <td className="px-4 py-3">
                    <select
                      value={r.status}
                      disabled={busyId === r._id}
                      onChange={(e) =>
                        onChangeStatus(r._id, e.target.value as PartnerStatus)
                      }
                      className="text-xs rounded-md border border-[#e6e1e2] px-2 py-1 bg-white"
                    >
                      {PARTNER_STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(r._id)}
                      disabled={busyId === r._id}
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

/* ---------------- Contacts List ---------------- */

function ContactsList() {
  const [rows, setRows] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchContacts();
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load messages");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    async function loadOnMount() {
      try {
        const data = await fetchContacts();
        if (!cancelled) setRows(Array.isArray(data) ? data : []);
      } catch (e) {
        if (!cancelled)
          setError(e instanceof Error ? e.message : "Failed to load messages");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void loadOnMount();
    return () => {
      cancelled = true;
    };
  }, []);

  async function onChangeStatus(id: string, status: ContactStatus) {
    setBusyId(id);
    try {
      await updateContact(id, { status });
      setRows((prev) => prev.map((r) => (r._id === id ? { ...r, status } : r)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Update failed");
    } finally {
      setBusyId(null);
    }
  }

  async function onDelete(id: string) {
    if (!confirm("Delete this message?")) return;
    setBusyId(id);
    try {
      await deleteContact(id);
      setRows((prev) => prev.filter((r) => r._id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#211414]">Contact Messages</h2>
          <p className="text-xs text-[#5c5458]">
            Messages submitted via the public “Contact” form.
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#e6e1e2] bg-white hover:border-[#d1293b]/40"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
          {error}
        </div>
      )}

      {loading ? (
        <div className="p-6 text-center text-sm text-[#5c5458] bg-white rounded-2xl border border-[#e6e1e2]">
          Loading messages…
        </div>
      ) : rows.length === 0 ? (
        <div className="p-6 text-center text-sm text-[#5c5458] bg-white rounded-2xl border border-[#e6e1e2]">
          No contact messages yet.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#e6e1e2] shadow-sm overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-[#f5f5f6] text-[#5c5458] uppercase tracking-wider">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Submitted</th>
                <th className="text-left px-4 py-3 font-semibold">Name</th>
                <th className="text-left px-4 py-3 font-semibold">Contact</th>
                <th className="text-left px-4 py-3 font-semibold">Message</th>
                <th className="text-left px-4 py-3 font-semibold">Status</th>
                <th className="text-right px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr
                  key={r._id}
                  className="border-t border-[#e6e1e2] hover:bg-[#fafafa]"
                >
                  <td className="px-4 py-3 text-[#5c5458] whitespace-nowrap">
                    {new Date(r.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#211414]">
                    {r.name}
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={`mailto:${r.email}`}
                      className="text-[#d1293b] hover:underline"
                    >
                      {r.email}
                    </a>
                    {r.phone && <div className="text-[#5c5458]">{r.phone}</div>}
                  </td>
                  <td className="px-4 py-3 text-[#5c5458] max-w-md">
                    <p className="line-clamp-3 whitespace-pre-wrap">
                      {r.message}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={r.status}
                      disabled={busyId === r._id}
                      onChange={(e) =>
                        onChangeStatus(r._id, e.target.value as ContactStatus)
                      }
                      className="text-xs rounded-md border border-[#e6e1e2] px-2 py-1 bg-white"
                    >
                      {CONTACT_STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(r._id)}
                      disabled={busyId === r._id}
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

/* ---------------- Placeholders for other tabs ---------------- */

export function ServicesPanel() {
  return <Placeholder title="Services" />;
}
export function BookingsPanel() {
  return <Placeholder title="Bookings" />;
}
export function InvoicesPanel() {
  return <Placeholder title="Invoices" />;
}
export function PartnersPanel() {
  return <Placeholder title="Partners" />;
}
export function OffersPanel() {
  return <Placeholder title="Offers" />;
}
export function RatesPanel() {
  return <Placeholder title="Rates" />;
}
export function BlogsPanel() {
  return <Placeholder title="Blogs" />;
}
export function SettingsPanel() {
  return <Placeholder title="Settings" />;
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="p-6 text-center text-sm text-[#5c5458] bg-white rounded-2xl border border-[#e6e1e2]">
      {title} module — ready for backend wiring.
    </div>
  );
}
