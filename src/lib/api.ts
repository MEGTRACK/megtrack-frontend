const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export interface ShipmentEvent {
  status: string;
  location?: string;
  timestamp?: string;
  description?: string;
}

export interface Shipment {
  trackingNumber: string;
  status: string;
  events?: ShipmentEvent[];
  updatedAt?: string;
}

export interface CreateQuotePayload {
  name: string;
  email: string;
  phone: string;
  fromCity: string;
  toCity: string;
  weight: number;
  serviceType?: string;
  company?: string;
  state?: string;
  notes?: string;
  who?: string;
  services?: string[];
}

export interface Quote extends CreateQuotePayload {
  _id?: string;
  id?: string;
  status?: string;
  createdAt?: string;
}

export interface CreateShipmentPayload {
  trackingNumber: string;
  status?: string;
  events?: ShipmentEvent[];
}

/* ---------- Partners ---------- */

export type PartnerStatus =
  | "new"
  | "contacted"
  | "onboarding"
  | "active"
  | "rejected";

export interface CreatePartnerPayload {
  company: string;
  name: string;
  email: string;
  country?: string;
  cities?: string;
  monthlyVolume?: string;
  dataFormat?: string;
}

export interface Partner extends CreatePartnerPayload {
  _id: string;
  status: PartnerStatus;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

/* ---------- Contacts ---------- */

export type ContactStatus = "new" | "read" | "replied" | "archived";

export interface CreateContactPayload {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export interface Contact extends CreateContactPayload {
  _id: string;
  status: ContactStatus;
  createdAt: string;
  updatedAt?: string;
}

/* ---------- Rate Sheet ---------- */

export interface RateSheetZone {
  name: string;
  group: string;
  states: string[];
}

export interface RateSheetRate {
  zoneName: string;
  zoneGroup: string;
  slabLabel: string;
  weightFrom: number;
  weightTo: number | null;
  pricePerKg: number;
  unit: string;
}

export interface RateSheet {
  _id: string;
  title: string;
  companyName: string;
  address?: string;
  transitTime?: string;
  currency?: string;
  zones: RateSheetZone[];
  rates: RateSheetRate[];
  isActive: boolean;
  uploadedAt: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UploadRateSheetResult {
  success: boolean;
  message: string;
  summary: {
    zones: number;
    rates: number;
    rateSheetId: string;
  };
}

export interface CalculateRateResult {
  success: boolean;
  data: {
    weight: number;
    state: string;
    zone: string;
    slabLabel: string;
    pricePerKg: number;
    totalPrice: number;
    currency: string;
    transitTime: string;
  };
}

/* ---------- core fetch helper ---------- */

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let message = text || `Request failed with status ${res.status}`;
    try {
      const parsed = JSON.parse(text);
      if (parsed?.message) {
        message = Array.isArray(parsed.message)
          ? parsed.message.join(", ")
          : String(parsed.message);
      }
    } catch {
      /* keep raw text */
    }
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

/* ---------- Tracking / Quotes ---------- */

export function fetchTracking(trackingNumber: string): Promise<Shipment> {
  return apiFetch<Shipment>(`/tracking/${encodeURIComponent(trackingNumber)}`);
}

export function createQuote(payload: CreateQuotePayload) {
  return apiFetch<Quote>("/quotes", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchQuotes(): Promise<Quote[]> {
  return apiFetch<Quote[]>("/quotes");
}

export function updateQuote(
  id: string,
  payload: { status: string },
): Promise<Quote> {
  return apiFetch<Quote>(`/quotes/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteQuote(id: string): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>(`/quotes/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export function createShipment(
  payload: CreateShipmentPayload,
): Promise<Shipment> {
  return apiFetch<Shipment>("/tracking", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function addShipmentEvent(
  trackingNumber: string,
  event: ShipmentEvent,
): Promise<Shipment> {
  return apiFetch<Shipment>(
    `/tracking/${encodeURIComponent(trackingNumber)}/events`,
    {
      method: "POST",
      body: JSON.stringify(event),
    },
  );
}

/* ---------- Partners ---------- */

export function createPartner(payload: CreatePartnerPayload): Promise<Partner> {
  return apiFetch<Partner>("/partners", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchPartners(): Promise<Partner[]> {
  return apiFetch<Partner[]>("/partners");
}

export function updatePartner(
  id: string,
  payload: { status?: PartnerStatus; notes?: string },
): Promise<Partner> {
  return apiFetch<Partner>(`/partners/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deletePartner(id: string): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>(`/partners/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

/* ---------- Contacts ---------- */

export function createContact(payload: CreateContactPayload): Promise<Contact> {
  return apiFetch<Contact>("/contacts", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchContacts(): Promise<Contact[]> {
  return apiFetch<Contact[]>("/contacts");
}

export function updateContact(
  id: string,
  payload: { status: ContactStatus },
): Promise<Contact> {
  return apiFetch<Contact>(`/contacts/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteContact(id: string): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>(`/contacts/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

/* ---------- Admin Auth ---------- */

export function adminLogin(
  username: string,
  password: string,
): Promise<{ ok: boolean; username: string; token?: string }> {
  return apiFetch<{ ok: boolean; username: string; token?: string }>(
    "/admin/login",
    {
      method: "POST",
      body: JSON.stringify({ username, password }),
    },
  );
}

export function changeAdminPassword(
  currentPassword: string,
  newPassword: string,
  username = "admin",
): Promise<{ ok: boolean; message: string }> {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("megtrackAdminToken")
      : null;
  return apiFetch<{ ok: boolean; message: string }>("/admin/change-password", {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: JSON.stringify({ username, currentPassword, newPassword }),
  });
}

/* ---------- Blogs ---------- */

import type { AdminBlogPost } from "@/lib/blogStore";

export interface BackendBlog extends Omit<AdminBlogPost, "id"> {
  _id: string;
  id?: string;
}

export function fetchBlogs(): Promise<BackendBlog[]> {
  return apiFetch<BackendBlog[]>("/blogs");
}

export function fetchBlogBySlug(slug: string): Promise<BackendBlog> {
  return apiFetch<BackendBlog>(`/blogs/${encodeURIComponent(slug)}`);
}

export function createBlog(
  payload: Omit<AdminBlogPost, "id">,
): Promise<BackendBlog> {
  return apiFetch<BackendBlog>("/blogs", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateBlog(
  id: string,
  payload: Partial<Omit<AdminBlogPost, "id">>,
): Promise<BackendBlog> {
  return apiFetch<BackendBlog>(`/blogs/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deleteBlog(id: string): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>(`/blogs/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

/* ---------- Rate Sheet ---------- */

/** GET /rates — returns the active sheet or null on 404. */
export async function fetchRateSheet(): Promise<RateSheet | null> {
  const res = await fetch(`${API_URL}/rates`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let message = text || `Request failed with status ${res.status}`;
    try {
      const parsed = JSON.parse(text);
      if (parsed?.message) {
        message = Array.isArray(parsed.message)
          ? parsed.message.join(", ")
          : String(parsed.message);
      }
    } catch {
      /* keep raw */
    }
    throw new Error(message);
  }
  const json = (await res.json()) as { success: boolean; rateSheet: RateSheet };
  return json.rateSheet ?? null;
}

/** POST /rates/upload — multipart upload, replaces all existing data. */
export async function uploadRateSheet(
  file: File,
): Promise<UploadRateSheetResult> {
  const fd = new FormData();
  fd.append("file", file);

  const res = await fetch(`${API_URL}/rates/upload`, {
    method: "POST",
    body: fd,
    // Do NOT set Content-Type; browser sets boundary for multipart.
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let message = text || `Upload failed with status ${res.status}`;
    try {
      const parsed = JSON.parse(text);
      if (parsed?.message) {
        message = Array.isArray(parsed.message)
          ? parsed.message.join(", ")
          : String(parsed.message);
      }
    } catch {
      /* keep raw */
    }
    throw new Error(message);
  }

  return (await res.json()) as UploadRateSheetResult;
}

/** DELETE /rates — removes every stored rate sheet. */
export async function clearRateSheet(): Promise<{
  success: boolean;
  deleted: number;
}> {
  const res = await fetch(`${API_URL}/rates`, { method: "DELETE" });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Delete failed with status ${res.status}`);
  }
  return res.json();
}

/** POST /rates/calculate — price for a weight + origin state. */
export function calculateRate(
  weight: number,
  state: string,
): Promise<CalculateRateResult> {
  return apiFetch<CalculateRateResult>("/rates/calculate", {
    method: "POST",
    body: JSON.stringify({ weight, state }),
  });
}
