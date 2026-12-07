"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { PackageSearch, Plus, Search, MapPin } from "lucide-react";
import {
  addShipmentEvent,
  createShipment,
  fetchTracking,
  type Shipment,
} from "@/lib/api";

export default function TrackingPanel() {
  const [lookupId, setLookupId] = useState("");
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [newTrackingNumber, setNewTrackingNumber] = useState("");
  const [newStatus, setNewStatus] = useState("picked_up");

  const [eventStatus, setEventStatus] = useState("in_transit");
  const [eventLocation, setEventLocation] = useState("");
  const [eventDescription, setEventDescription] = useState("");

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    const id = lookupId.trim();
    if (!id) return;
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const data = await fetchTracking(id);
      setShipment(data);
    } catch (err) {
      setShipment(null);
      setError(err instanceof Error ? err.message : "Shipment not found");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateShipment(e: React.FormEvent) {
    e.preventDefault();
    const tn = newTrackingNumber.trim();
    if (!tn) return;
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const created = await createShipment({
        trackingNumber: tn,
        status: newStatus,
      });
      setShipment(created);
      setLookupId(tn);
      setNewTrackingNumber("");
      setSuccess(`Shipment ${tn} created.`);
      toast.success(`Shipment ${tn} created.`);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to create shipment";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddEvent(e: React.FormEvent) {
    e.preventDefault();
    if (!shipment) return;
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const updated = await addShipmentEvent(shipment.trackingNumber, {
        status: eventStatus,
        location: eventLocation || undefined,
        description: eventDescription || undefined,
        timestamp: new Date().toISOString(),
      });
      setShipment(updated);
      setEventLocation("");
      setEventDescription("");
      setSuccess(`Event added to ${shipment.trackingNumber}.`);
      toast.success(`Event added to ${shipment.trackingNumber}.`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to add event";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-[#e6e1e2] shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-6 border-b border-[#e6e1e2]">
          <div className="p-3 bg-[#211414] text-white rounded-xl shadow-sm">
            <PackageSearch size={22} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#211414] m-0">
              Shipment Tracking
            </h2>
            <p className="text-xs text-[#5c5458] mt-0.5 m-0">
              Look up, create, and update shipment milestones in megtrack-backend
            </p>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-[#d1293b]/10 border border-[#d1293b]/30 text-sm text-[#b81f31] font-medium">
            {error}
          </div>
        )}
        {success && (
          <div className="p-4 rounded-xl bg-[#1e7a4f]/10 border border-[#1e7a4f]/30 text-sm text-[#1e7a4f] font-medium">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={handleLookup}
            className="p-5 rounded-xl bg-[#f5f5f6] border border-[#e6e1e2] space-y-3"
          >
            <div className="text-sm font-bold text-[#211414]">
              Lookup Shipment
            </div>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5c5458]"
                />
                <input
                  required
                  placeholder="Enter tracking number (e.g. MEG-1001)"
                  value={lookupId}
                  onChange={(e) => setLookupId(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#e6e1e2] bg-white text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-[#211414] hover:bg-[#2c1c1d] text-white text-xs font-bold px-4 py-2.5 rounded-lg transition cursor-pointer disabled:opacity-60"
              >
                Find
              </button>
            </div>
          </form>

          <form
            onSubmit={handleCreateShipment}
            className="p-5 rounded-xl bg-[#f5f5f6] border border-[#e6e1e2] space-y-3"
          >
            <div className="text-sm font-bold text-[#211414]">
              Create New Shipment
            </div>
            <div className="flex flex-wrap gap-2">
              <input
                required
                placeholder="Tracking Number"
                value={newTrackingNumber}
                onChange={(e) => setNewTrackingNumber(e.target.value)}
                className="flex-1 min-w-[160px] px-3 py-2.5 rounded-lg border border-[#e6e1e2] bg-white text-sm"
              />
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="px-3 py-2.5 rounded-lg border border-[#e6e1e2] bg-white text-sm"
              >
                <option value="picked_up">Picked Up</option>
                <option value="in_transit">In Transit</option>
                <option value="customs_clearance">Customs Clearance</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
              </select>
              <button
                type="submit"
                disabled={loading}
                className="bg-[#d1293b] hover:bg-[#b81f31] text-white text-xs font-bold px-4 py-2.5 rounded-lg transition flex items-center gap-1 cursor-pointer disabled:opacity-60"
              >
                <Plus size={14} /> Create
              </button>
            </div>
          </form>
        </div>

        {shipment && (
          <div className="p-6 rounded-xl border border-[#e6e1e2] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#e6e1e2]">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#5c5458]">
                  Tracking Number
                </div>
                <div className="text-xl font-bold text-[#211414]">
                  {shipment.trackingNumber}
                </div>
              </div>
              <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-[#d1293b]/10 text-[#d1293b] uppercase tracking-wide">
                {shipment.status}
              </span>
            </div>

            <form
              onSubmit={handleAddEvent}
              className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-[#f5f5f6] p-4 rounded-xl"
            >
              <select
                value={eventStatus}
                onChange={(e) => setEventStatus(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#e6e1e2] bg-white text-sm"
              >
                <option value="picked_up">Picked Up</option>
                <option value="in_transit">In Transit</option>
                <option value="customs_clearance">Customs Clearance</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
              </select>
              <input
                placeholder="Location (e.g. Mumbai Hub)"
                value={eventLocation}
                onChange={(e) => setEventLocation(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#e6e1e2] bg-white text-sm"
              />
              <input
                placeholder="Description"
                value={eventDescription}
                onChange={(e) => setEventDescription(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#e6e1e2] bg-white text-sm"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-[#211414] hover:bg-[#2c1c1d] text-white text-xs font-bold px-4 py-2 rounded-lg transition cursor-pointer disabled:opacity-60"
              >
                Add Milestone
              </button>
            </form>

            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#5c5458]">
                Events ({shipment.events?.length || 0})
              </div>
              {shipment.events && shipment.events.length > 0 ? (
                <div className="space-y-2">
                  {shipment.events.map((ev, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-lg bg-[#f5f5f6] text-sm"
                    >
                      <MapPin
                        size={16}
                        className="text-[#d1293b] mt-0.5 shrink-0"
                      />
                      <div>
                        <div className="font-semibold text-[#211414] capitalize">
                          {ev.status.replaceAll("_", " ")}
                          {ev.location ? ` · ${ev.location}` : ""}
                        </div>
                        {ev.description && (
                          <div className="text-xs text-[#5c5458]">
                            {ev.description}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-[#5c5458]">
                  No milestone events recorded yet.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
