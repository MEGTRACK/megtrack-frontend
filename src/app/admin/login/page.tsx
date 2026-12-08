"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { adminLogin } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await adminLogin(username.trim(), password);
      localStorage.setItem("megtrackAdminAuth", "true");
      localStorage.setItem("megtrackAdminUser", res.username || "admin");
      if (res.token) {
        localStorage.setItem("megtrackAdminToken", res.token);
      }
      toast.success("Signed in to admin panel.");
      router.replace("/admin");
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Invalid username or password.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-shell min-h-screen bg-[#f5f5f6] font-sans text-sm flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#e6e1e2] shadow-sm p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#d1293b] text-white flex items-center justify-center shadow-sm">
            <Lock size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#211414] m-0">
              MEGTRACK Admin
            </h1>
            <p className="text-xs text-[#5c5458] m-0 mt-0.5">
              Sign in to manage quotes, blogs, and shipments
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-[#d1293b]/10 border border-[#d1293b]/30 text-xs font-semibold text-[#b81f31]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#211414] mb-1.5">
              Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e6e1e2] text-sm focus:outline-none focus:border-[#d1293b]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#211414] mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e6e1e2] text-sm focus:outline-none focus:border-[#d1293b]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#d1293b] hover:bg-[#b81f31] text-white font-bold text-sm py-3 rounded-xl transition shadow-sm cursor-pointer disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
