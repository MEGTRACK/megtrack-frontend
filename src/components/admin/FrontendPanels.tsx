"use client";

import { useEffect, useState } from "react";
import {
  fetchPartners,
  updatePartner,
  deletePartner,
  fetchContacts,
  updateContact,
  deleteContact,
  changeAdminPassword,
  type Partner,
  type PartnerStatus,
  type Contact,
  type ContactStatus,
} from "@/lib/api";
import RateSheetUploader from "./RateSheetUploader";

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

/* ---------------- Other tabs ---------------- */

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

/** Rate Sheet tab — fully wired. */
export function RatesPanel() {
  return <RateSheetUploader />;
}

export function BlogsPanel() {
  return <Placeholder title="Blogs" />;
}

export function SettingsPanel() {
  const [saved, setSaved] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwLoading, setPwLoading] = useState(false);
  const [pwMessage, setPwMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    setPwMessage(null);

    if (newPassword.length < 4) {
      setPwMessage({
        type: "error",
        text: "New password must be at least 4 characters.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPwMessage({
        type: "error",
        text: "New password and confirmation do not match.",
      });
      return;
    }

    setPwLoading(true);
    try {
      const username =
        (typeof window !== "undefined" &&
          localStorage.getItem("megtrackAdminUser")) ||
        "admin";
      const res = await changeAdminPassword(
        currentPassword,
        newPassword,
        username,
      );
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPwMessage({
        type: "success",
        text: res.message || "Password updated successfully.",
      });
    } catch (err) {
      setPwMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to update password.",
      });
    } finally {
      setPwLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-[#e6e1e2] shadow-sm space-y-6">
        <div className="pb-4 border-b border-[#e6e1e2]">
          <h2 className="text-xl font-bold text-[#211414] m-0">Settings</h2>
          <p className="text-xs text-[#5c5458] mt-1 m-0">
            MEGTRACK admin portal &amp; backend connection
          </p>
        </div>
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
            <span className="text-xs font-semibold text-[#1e7a4f]">
              Saved locally
            </span>
          )}
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-[#e6e1e2] shadow-sm space-y-6">
        <div className="pb-4 border-b border-[#e6e1e2]">
          <h2 className="text-xl font-bold text-[#211414] m-0">
            Change Admin Password
          </h2>
          <p className="text-xs text-[#5c5458] mt-1 m-0">
            Updates the bcrypt-encrypted admin password in megtrack-backend
          </p>
        </div>

        {pwMessage && (
          <div
            className={`p-4 rounded-xl text-xs font-semibold border max-w-2xl ${
              pwMessage.type === "success"
                ? "bg-[#1e7a4f]/10 text-[#1e7a4f] border-[#1e7a4f]/25"
                : "bg-[#d1293b]/10 text-[#b81f31] border-[#d1293b]/25"
            }`}
          >
            {pwMessage.text}
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-4 max-w-2xl">
          <div>
            <label className="block text-xs font-semibold text-[#211414] mb-1.5">
              Current Password
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e6e1e2] text-sm focus:outline-none focus:border-[#d1293b]"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#211414] mb-1.5">
                New Password
              </label>
              <input
                type="password"
                required
                minLength={4}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min 4 characters"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#e6e1e2] text-sm focus:outline-none focus:border-[#d1293b]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#211414] mb-1.5">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                minLength={4}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#e6e1e2] text-sm focus:outline-none focus:border-[#d1293b]"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={pwLoading}
            className="bg-[#211414] hover:bg-[#d1293b] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition cursor-pointer disabled:opacity-60"
          >
            {pwLoading ? "Updating Password..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="p-6 text-center text-sm text-[#5c5458] bg-white rounded-2xl border border-[#e6e1e2]">
      {title} module — ready for backend wiring.
    </div>
  );
}
