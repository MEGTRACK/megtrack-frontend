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
    throw new Error(text || `Request failed with status ${res.status}`);
  }

  return res.json() as Promise<T>;
}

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

export function createShipment(payload: CreateShipmentPayload): Promise<Shipment> {
  return apiFetch<Shipment>("/tracking", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function addShipmentEvent(
  trackingNumber: string,
  event: ShipmentEvent
): Promise<Shipment> {
  return apiFetch<Shipment>(
    `/tracking/${encodeURIComponent(trackingNumber)}/events`,
    {
      method: "POST",
      body: JSON.stringify(event),
    }
  );
}
