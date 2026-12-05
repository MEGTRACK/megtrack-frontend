"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  User,
  MapPin,
  Package,
  FileText,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import { fetchRateSheet, type RateSheetRate } from "@/lib/api";

const INDIAN_STATES = [
  { value: "DL", label: "Delhi" },
  { value: "PB", label: "Punjab" },
  { value: "HR", label: "Haryana" },
  { value: "RJ", label: "Rajasthan" },
  { value: "GJ", label: "Gujarat" },
  { value: "BOM", label: "Maharashtra (Mumbai)" },
  { value: "UP", label: "Uttar Pradesh" },
  { value: "KA", label: "Karnataka" },
  { value: "TN", label: "Tamil Nadu" },
  { value: "TS", label: "Telangana" },
  { value: "WB", label: "West Bengal" },
  { value: "KL", label: "Kerala" },
  { value: "AP", label: "Andhra Pradesh" },
  { value: "MP", label: "Madhya Pradesh" },
  { value: "OTHER", label: "Other (Rest of India)" },
];

const AU_STATES = [
  "New South Wales",
  "Victoria",
  "Queensland",
  "Western Australia",
  "South Australia",
  "Tasmania",
  "Australian Capital Territory",
  "Northern Territory",
];

// Map Australian states to their respective Zones in the rate sheet
const AU_STATE_TO_ZONE: Record<string, string> = {
  Victoria: "ZONE 1",
  "New South Wales": "ZONE 2",
  Queensland: "ZONE 2",
  "Western Australia": "ZONE 2",
  "South Australia": "ZONE 2",
  Tasmania: "ZONE 2",
  "Australian Capital Territory": "ZONE 2",
  "Northern Territory": "ZONE 2",
};

// States that belong to the "Origin" block in the rate sheet
const ORIGIN_STATES = ["PB", "HR", "RJ", "GJ", "BOM", "UP", "DL"];

export default function BookShipmentPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState<any>(null);

  const [shipper, setShipper] = useState({
    shipperName: "",
    shipperPhone: "",
    shipperEmail: "",
    shipperAddress: "",
    shipperCity: "",
    shipperState: "",
    shipperPincode: "",
  });
  const [receiver, setReceiver] = useState({
    receiverName: "",
    receiverPhone: "",
    receiverEmail: "",
    receiverAddress: "",
    receiverCity: "",
    receiverState: "",
    receiverZipcode: "",
    receiverCountry: "Australia",
  });
  const [boxes, setBoxes] = useState([
    {
      id: 1,
      weightKg: 1,
      lengthCm: 10,
      widthCm: 10,
      heightCm: 10,
      productDescription: "",
      hsnCode: "",
    },
  ]);
  const [contentDescription, setContentDescription] =
    useState("Personal Effects");
  const [rateResult, setRateResult] = useState<any>(null);

  // Rate sheet data
  const [rates, setRates] = useState<RateSheetRate[]>([]);
  const [ratesLoading, setRatesLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const sheet = await fetchRateSheet();
        if (!cancelled && sheet) setRates(sheet.rates);
      } catch (err) {
        console.error("Failed to load rates", err);
      } finally {
        if (!cancelled) setRatesLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const addBox = () =>
    setBoxes([
      ...boxes,
      {
        id: Date.now(),
        weightKg: 1,
        lengthCm: 10,
        widthCm: 10,
        heightCm: 10,
        productDescription: "",
        hsnCode: "",
      },
    ]);
  const removeBox = (id: number) => {
    if (boxes.length > 1) setBoxes(boxes.filter((b) => b.id !== id));
  };
  const updateBox = (id: number, field: string, value: any) =>
    setBoxes(boxes.map((b) => (b.id === id ? { ...b, [field]: value } : b)));

  const totalWeight = boxes.reduce((s, b) => s + Number(b.weightKg || 0), 0);
  const totalVolWt = boxes.reduce(
    (s, b) =>
      s +
      (Number(b.lengthCm || 0) *
        Number(b.widthCm || 0) *
        Number(b.heightCm || 0)) /
        5000,
    0,
  );
  const chargeableWeight = Math.ceil(Math.max(totalWeight, totalVolWt));

  const handleCalculateRate = async () => {
    if (!shipper.shipperState) {
      return setError("Please select the pickup state in India.");
    }
    if (!receiver.receiverState) {
      return setError("Please select the delivery state in Australia.");
    }
    setError("");

    // Ensure rates are loaded
    if (ratesLoading || rates.length === 0) {
      return setError(
        "Rate sheet is currently unavailable. Please try again in a moment.",
      );
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));

      // 1. Determine target group (Origin vs Rest of India)
      const isOrigin = ORIGIN_STATES.includes(shipper.shipperState);
      const targetGroup = isOrigin ? "ORIGIN" : "REST_OF_INDIA";

      // 2. Determine target zone based on Australian state
      const targetZone = AU_STATE_TO_ZONE[receiver.receiverState] || "ZONE 2";

      // 3. Filter available rates for this group and zone
      const availableRates = rates
        .filter((r) => r.zoneGroup === targetGroup)
        .filter((r) => {
          const expectedZoneName =
            targetGroup === "REST_OF_INDIA"
              ? `${targetZone} (REST)`
              : targetZone;
          return r.zoneName === expectedZoneName;
        })
        .sort((a, b) => a.weightFrom - b.weightFrom);

      // 4. Find matching slab for chargeable weight
      const matchedSlab = availableRates.find((r) => {
        if (r.weightTo === null || r.weightTo === undefined)
          return chargeableWeight >= r.weightFrom;
        return (
          chargeableWeight >= r.weightFrom && chargeableWeight <= r.weightTo
        );
      });

      if (!matchedSlab) {
        return setError(
          `No rates available for ${chargeableWeight}kg from ${shipper.shipperState} to ${receiver.receiverState}. Please contact support.`,
        );
      }

      // 5. Calculate final price
      const totalPrice = chargeableWeight * matchedSlab.pricePerKg;

      setRateResult({
        zone: targetZone,
        pricePerKg: matchedSlab.pricePerKg,
        totalPrice: totalPrice,
      });
      setStep(4);
    } catch (err: any) {
      console.error(err);
      setError("Failed to calculate rate. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmBooking = async () => {
    setError("");
    setLoading(true);
    try {
      // 🚀 DUMMY BOOKING CONFIRMATION (You can replace this with a real API call to save the booking)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const dummyBooking = {
        awbNo: `MEG-${Math.floor(Math.random() * 1000000)
          .toString()
          .padStart(6, "0")}`,
        status: "PENDING",
        createdAt: new Date().toISOString(),
      };
      setBookingSuccess(dummyBooking);
      setStep(5);
    } catch (err: any) {
      setError("Failed to confirm booking.");
    } finally {
      setLoading(false);
    }
  };

  const inp =
    "w-full bg-[#f8f9fa] text-[#211414] text-sm font-medium rounded-xl px-4 py-3.5 focus:outline-none border border-[#e6e1e2] placeholder:text-[#8a7f82] focus:border-[#d1293b] focus:ring-2 focus:ring-[#d1293b]/10 hover:border-[#d1c7c9] transition-all duration-200";
  const lbl =
    "block text-xs font-bold text-[#5c5458] uppercase tracking-wider mb-2";

  return (
    <div className="min-h-screen bg-[#f5f5f6] text-[#211414] font-sans flex flex-col antialiased">
      <section className="relative bg-[#211414] overflow-hidden py-10 px-6">
        <div className="max-w-7xl w-full mx-auto flex flex-col relative z-10 gap-3">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-white/50">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-white">Book Shipment</span>
          </div>
          <h1 className="text-[36px] md:text-[44px] font-black text-white leading-tight">
            Book a Shipment (India → Australia)
          </h1>
        </div>
      </section>

      <main className="flex-grow max-w-5xl w-full mx-auto px-6 py-12">
        {step <= 4 && (
          <div className="bg-white rounded-2xl p-6 mb-8 border border-[#e6e1e2] shadow-sm overflow-x-auto">
            <div className="flex items-center justify-between min-w-[500px]">
              {[
                { num: 1, label: "Pickup (India)", icon: MapPin },
                { num: 2, label: "Delivery (Australia)", icon: User },
                { num: 3, label: "Packages", icon: Package },
                { num: 4, label: "Review", icon: FileText },
              ].map((s, idx) => {
                const isDone = step > s.num;
                const isActive = step === s.num;
                return (
                  <div
                    key={s.num}
                    className="flex items-center flex-1 last:flex-none"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
                          isActive
                            ? "bg-[#d1293b] text-white shadow-md ring-4 ring-[#d1293b]/20"
                            : isDone
                              ? "bg-[#1e7a4f] text-white"
                              : "bg-[#f5f5f6] text-[#5c5458]"
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="w-4 h-4" /> : s.num}
                      </div>
                      <div>
                        <div
                          className={`text-[10px] uppercase font-extrabold ${isActive ? "text-[#d1293b]" : "text-[#5c5458]"}`}
                        >
                          Step {s.num}
                        </div>
                        <div
                          className={`text-xs font-bold ${isActive ? "text-[#211414]" : "text-[#5c5458]"}`}
                        >
                          {s.label}
                        </div>
                      </div>
                    </div>
                    {idx < 3 && (
                      <div
                        className={`h-0.5 flex-1 mx-4 rounded-full ${isDone ? "bg-[#1e7a4f]" : "bg-[#e6e1e2]"}`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-600 text-sm font-semibold shadow-sm">
            <AlertCircle className="w-5 h-5 shrink-0" /> {error}
          </div>
        )}

        {step === 1 && (
          <div className="bg-white rounded-3xl p-8 border border-[#e6e1e2] shadow-sm">
            <div className="flex items-center gap-3 pb-6 mb-6 border-b border-[#e6e1e2]">
              <div className="w-10 h-10 rounded-xl bg-[#d1293b]/10 flex items-center justify-center text-[#d1293b]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-black text-[#211414]">
                  Pickup Details (India)
                </h2>
                <p className="text-xs text-[#5c5458]">
                  Where should we pick up the shipment?
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={lbl}>Contact Name *</label>
                <input
                  type="text"
                  value={shipper.shipperName}
                  onChange={(e) =>
                    setShipper({ ...shipper, shipperName: e.target.value })
                  }
                  className={inp}
                  placeholder="e.g. Rahul Sharma"
                />
              </div>
              <div>
                <label className={lbl}>Phone *</label>
                <input
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]+"
                  required
                  value={shipper.shipperPhone}
                  onChange={(e) =>
                    setShipper({
                      ...shipper,
                      shipperPhone: e.target.value.replace(/\D/g, ""),
                    })
                  }
                  className={inp}
                  placeholder="e.g. 9876543210"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={lbl}>Email Address</label>
                <input
                  type="email"
                  value={shipper.shipperEmail}
                  onChange={(e) =>
                    setShipper({ ...shipper, shipperEmail: e.target.value })
                  }
                  className={inp}
                  placeholder="e.g. rahul@example.com"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={lbl}>Address *</label>
                <input
                  type="text"
                  value={shipper.shipperAddress}
                  onChange={(e) =>
                    setShipper({ ...shipper, shipperAddress: e.target.value })
                  }
                  className={inp}
                  placeholder="House / Flat No., Street, Landmark..."
                />
              </div>
              <div>
                <label className={lbl}>City *</label>
                <input
                  type="text"
                  value={shipper.shipperCity}
                  onChange={(e) =>
                    setShipper({ ...shipper, shipperCity: e.target.value })
                  }
                  className={inp}
                  placeholder="e.g. Mumbai"
                />
              </div>
              <div>
                <label className={lbl}>State *</label>
                <select
                  value={shipper.shipperState}
                  onChange={(e) =>
                    setShipper({ ...shipper, shipperState: e.target.value })
                  }
                  className={inp}
                >
                  <option value="">Select State</option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={lbl}>Pincode *</label>
                <input
                  type="text"
                  value={shipper.shipperPincode}
                  onChange={(e) =>
                    setShipper({ ...shipper, shipperPincode: e.target.value })
                  }
                  className={inp}
                  placeholder="e.g. 400001"
                />
              </div>
            </div>
            <div className="flex justify-end pt-6 mt-6 border-t border-[#e6e1e2]">
              <button
                onClick={() => {
                  if (
                    !shipper.shipperName ||
                    !shipper.shipperPhone ||
                    !shipper.shipperState ||
                    !shipper.shipperCity
                  ) {
                    setError("Please fill required pickup fields.");
                    return;
                  }
                  setError("");
                  setStep(2);
                }}
                className="group bg-[#d1293b] hover:bg-[#b81f31] text-white font-bold text-sm py-3.5 px-8 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-md flex items-center gap-2"
              >
                Next: Delivery Details{" "}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white rounded-3xl p-8 border border-[#e6e1e2] shadow-sm">
            <div className="flex items-center gap-3 pb-6 mb-6 border-b border-[#e6e1e2]">
              <div className="w-10 h-10 rounded-xl bg-[#211414] flex items-center justify-center text-white">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-black text-[#211414]">
                  Delivery Details (Australia)
                </h2>
                <p className="text-xs text-[#5c5458]">
                  Who is receiving the shipment?
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={lbl}>Contact Name *</label>
                <input
                  type="text"
                  value={receiver.receiverName}
                  onChange={(e) =>
                    setReceiver({ ...receiver, receiverName: e.target.value })
                  }
                  className={inp}
                  placeholder="e.g. John Doe"
                />
              </div>
              <div>
                <label className={lbl}>Phone *</label>
                <input
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]+"
                  required
                  value={receiver.receiverPhone}
                  onChange={(e) =>
                    setReceiver({
                      ...receiver,
                      receiverPhone: e.target.value.replace(/\D/g, ""),
                    })
                  }
                  className={inp}
                  placeholder="e.g. 0412345678"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={lbl}>Email Address</label>
                <input
                  type="email"
                  value={receiver.receiverEmail}
                  onChange={(e) =>
                    setReceiver({ ...receiver, receiverEmail: e.target.value })
                  }
                  className={inp}
                  placeholder="e.g. john@example.com"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={lbl}>Address *</label>
                <input
                  type="text"
                  value={receiver.receiverAddress}
                  onChange={(e) =>
                    setReceiver({
                      ...receiver,
                      receiverAddress: e.target.value,
                    })
                  }
                  className={inp}
                  placeholder="Street address, Apt, Suite..."
                />
              </div>
              <div>
                <label className={lbl}>City *</label>
                <input
                  type="text"
                  value={receiver.receiverCity}
                  onChange={(e) =>
                    setReceiver({ ...receiver, receiverCity: e.target.value })
                  }
                  className={inp}
                  placeholder="e.g. Sydney"
                />
              </div>
              <div>
                <label className={lbl}>State *</label>
                <select
                  value={receiver.receiverState}
                  onChange={(e) =>
                    setReceiver({ ...receiver, receiverState: e.target.value })
                  }
                  className={inp}
                >
                  <option value="">Select State</option>
                  {AU_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={lbl}>Postal Code *</label>
                <input
                  type="text"
                  value={receiver.receiverZipcode}
                  onChange={(e) =>
                    setReceiver({
                      ...receiver,
                      receiverZipcode: e.target.value,
                    })
                  }
                  className={inp}
                  placeholder="e.g. 2000"
                />
              </div>
            </div>
            <div className="flex justify-between items-center pt-6 mt-6 border-t border-[#e6e1e2]">
              <button
                onClick={() => setStep(1)}
                className="group bg-[#f5f5f6] hover:bg-[#e6e1e2] text-[#211414] font-bold text-sm py-3 px-6 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />{" "}
                Back
              </button>
              <button
                onClick={() => {
                  if (
                    !receiver.receiverName ||
                    !receiver.receiverPhone ||
                    !receiver.receiverCity ||
                    !receiver.receiverZipcode
                  ) {
                    setError("Please fill required delivery fields.");
                    return;
                  }
                  setError("");
                  setStep(3);
                }}
                className="group bg-[#d1293b] hover:bg-[#b81f31] text-white font-bold text-sm py-3.5 px-8 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-md flex items-center gap-2"
              >
                Next: Packages{" "}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-white rounded-3xl p-8 border border-[#e6e1e2] shadow-sm">
            <div className="flex items-center gap-3 pb-6 mb-6 border-b border-[#e6e1e2]">
              <div className="w-10 h-10 rounded-xl bg-[#1e7a4f]/10 flex items-center justify-center text-[#1e7a4f]">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-black text-[#211414]">
                  Package Details
                </h2>
                <p className="text-xs text-[#5c5458]">
                  Enter box dimensions and weight to calculate rates.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {boxes.map((box, idx) => (
                <div
                  key={box.id}
                  className="bg-[#f5f5f6]/50 p-5 rounded-2xl border border-[#e6e1e2]"
                >
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-[#211414] text-sm">
                      Box #{idx + 1}
                    </span>
                    {boxes.length > 1 && (
                      <button
                        onClick={() => removeBox(box.id)}
                        className="text-[#d1293b] hover:bg-red-50 p-2 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <label className="text-[11px] font-bold text-[#5c5458] mb-1 block">
                        Weight (KG)
                      </label>
                      <input
                        type="number"
                        value={box.weightKg}
                        min="0.1"
                        onChange={(e) =>
                          updateBox(box.id, "weightKg", e.target.value)
                        }
                        className={inp}
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-[#5c5458] mb-1 block">
                        Length (CM)
                      </label>
                      <input
                        type="number"
                        value={box.lengthCm}
                        onChange={(e) =>
                          updateBox(box.id, "lengthCm", e.target.value)
                        }
                        className={inp}
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-[#5c5458] mb-1 block">
                        Width (CM)
                      </label>
                      <input
                        type="number"
                        value={box.widthCm}
                        onChange={(e) =>
                          updateBox(box.id, "widthCm", e.target.value)
                        }
                        className={inp}
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-[#5c5458] mb-1 block">
                        Height (CM)
                      </label>
                      <input
                        type="number"
                        value={box.heightCm}
                        onChange={(e) =>
                          updateBox(box.id, "heightCm", e.target.value)
                        }
                        className={inp}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={addBox}
              className="mt-4 text-xs font-bold text-[#d1293b] bg-[#d1293b]/10 hover:bg-[#d1293b]/20 px-4 py-2 rounded-xl transition-all duration-200 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Another Box
            </button>
            <div className="mt-6">
              <label className={lbl}>Content Description (for customs)</label>
              <input
                type="text"
                value={contentDescription}
                onChange={(e) => setContentDescription(e.target.value)}
                className={inp}
                placeholder="e.g. Personal clothes, gifts..."
              />
            </div>
            <div className="flex justify-between items-center pt-6 mt-8 border-t border-[#e6e1e2]">
              <button
                onClick={() => setStep(2)}
                className="group bg-[#f5f5f6] hover:bg-[#e6e1e2] text-[#211414] font-bold text-sm py-3 px-6 rounded-xl transition-all duration-200 flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />{" "}
                Back
              </button>
              <button
                onClick={handleCalculateRate}
                disabled={loading || chargeableWeight <= 0 || ratesLoading}
                className="group bg-[#d1293b] hover:bg-[#b81f31] text-white font-bold text-sm py-3.5 px-8 rounded-xl transition-all duration-200 shadow-md flex items-center gap-2 disabled:opacity-50"
              >
                {loading || ratesLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Calculating...
                  </>
                ) : (
                  <>
                    Calculate Rate{" "}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {step === 4 && rateResult && (
          <div className="bg-white rounded-3xl p-8 border border-[#e6e1e2] shadow-sm">
            <div className="flex items-center gap-3 pb-6 mb-6 border-b border-[#e6e1e2]">
              <div className="w-10 h-10 rounded-xl bg-[#1e7a4f]/10 flex items-center justify-center text-[#1e7a4f]">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-black text-[#211414]">
                  Review & Confirm
                </h2>
                <p className="text-xs text-[#5c5458]">
                  Check your details before confirming the booking.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-[#f5f5f6] p-5 rounded-2xl">
                <h3 className="text-xs font-bold text-[#5c5458] uppercase mb-2">
                  Pickup (India)
                </h3>
                <p className="font-bold text-[#211414]">
                  {shipper.shipperName}
                </p>
                <p className="text-sm text-[#5c5458]">
                  {shipper.shipperAddress}, {shipper.shipperCity},{" "}
                  {shipper.shipperState} {shipper.shipperPincode}
                </p>
                <p className="text-sm text-[#5c5458] mt-1">
                  {shipper.shipperPhone}
                  {shipper.shipperEmail && ` · ${shipper.shipperEmail}`}
                </p>
              </div>
              <div className="bg-[#f5f5f6] p-5 rounded-2xl">
                <h3 className="text-xs font-bold text-[#5c5458] uppercase mb-2">
                  Delivery (Australia)
                </h3>
                <p className="font-bold text-[#211414]">
                  {receiver.receiverName}
                </p>
                <p className="text-sm text-[#5c5458]">
                  {receiver.receiverAddress}, {receiver.receiverCity},{" "}
                  {receiver.receiverState} {receiver.receiverZipcode}
                </p>
                <p className="text-sm text-[#5c5458] mt-1">
                  {receiver.receiverPhone}
                  {receiver.receiverEmail && ` · ${receiver.receiverEmail}`}
                </p>
              </div>
            </div>
            <div className="bg-[#211414] rounded-2xl p-6 text-white mb-8">
              <h3 className="text-sm font-bold text-white/60 uppercase mb-4">
                Rate Breakdown
              </h3>
              <div className="flex justify-between text-sm mb-2">
                <span>Chargeable Weight</span>
                <span className="font-mono">{chargeableWeight} KG</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span>Zone</span>
                <span className="font-mono">{rateResult.zone}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span>Rate per KG</span>
                <span className="font-mono">
                  AUD ${Number(rateResult.pricePerKg).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-xl font-black pt-4 border-t border-white/20 mt-4 text-[#d1293b]">
                <span>Total Amount</span>
                <span>AUD ${Number(rateResult.totalPrice).toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between items-center pt-6 border-t border-[#e6e1e2]">
              <button
                onClick={() => setStep(3)}
                className="group bg-[#f5f5f6] hover:bg-[#e6e1e2] text-[#211414] font-bold text-sm py-3 px-6 rounded-xl transition-all duration-200 flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />{" "}
                Back
              </button>
              <button
                onClick={handleConfirmBooking}
                disabled={loading}
                className="group bg-[#1e7a4f] hover:bg-[#166b46] text-white font-bold text-sm py-3.5 px-8 rounded-xl transition-all duration-200 shadow-md flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                  </>
                ) : (
                  <>
                    Confirm Booking{" "}
                    <CheckCircle2 className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {step === 5 && bookingSuccess && (
          <div className="bg-white rounded-3xl p-12 border border-[#e6e1e2] shadow-sm text-center">
            <div className="w-20 h-20 bg-[#1e7a4f]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-[#1e7a4f]" />
            </div>
            <h2 className="text-3xl font-black text-[#211414] mb-2">
              Booking Confirmed!
            </h2>
            <p className="text-[#5c5458] mb-6">
              Your shipment has been successfully created and is now pending
              pickup.
            </p>
            <div className="bg-[#f5f5f6] inline-block px-8 py-4 rounded-2xl mb-8">
              <p className="text-xs font-bold text-[#5c5458] uppercase mb-1">
                AWB Tracking Number
              </p>
              <p className="text-2xl font-black text-[#d1293b] tracking-wider">
                {bookingSuccess.awbNo}
              </p>
            </div>
            <div className="flex justify-center gap-4">
              <Link
                href="/"
                className="bg-[#211414] hover:bg-[#2c1c1d] text-white font-bold py-3.5 px-8 rounded-xl transition-all duration-200 shadow-md"
              >
                Back to Home
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
