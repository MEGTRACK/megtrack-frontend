import { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";

export const metadata: Metadata = {
  title: "Shipping Policy | Megtrack",
  description:
    "Delivery areas, estimated timelines, weight rules, duties, biosecurity, tracking and claims for parcels from India to Australia.",
  alternates: { canonical: "https://megtrack-au.vercel.app/shipping-policy" },
};

export default function ShippingPolicyPage() {
  return (
    <LegalLayout title="Shipping Policy" lastUpdated="1 June 2026">
      <h2>What we do</h2>
      <p>
        Megtrack is the Australian landing team for parcels sent from India. Our
        partner couriers in India collect and dispatch your parcel. When it
        lands, Megtrack receives it, clears it through Australian customs and
        biosecurity, and delivers it to the receiver&apos;s door.
      </p>
      <h2>Where we deliver</h2>
      <p>
        All Australian states and territories. Delivery to metro Melbourne,
        Sydney, Brisbane, Perth and Adelaide is standard. Regional and remote
        areas may take longer and cost more. We cannot deliver to PO boxes or
        parcel lockers.
      </p>
      <h2>Estimated timelines</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Air</th>
              <th>Sea</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>India pickup to departure</td>
              <td>1–3 business days</td>
              <td>3–7 business days</td>
            </tr>
            <tr>
              <td>Transit to Australia</td>
              <td>2–5 business days</td>
              <td>18–30 days</td>
            </tr>
            <tr>
              <td>Customs and biosecurity clearance</td>
              <td>1–3 business days</td>
              <td>2–5 business days</td>
            </tr>
            <tr>
              <td>Delivery within Australia</td>
              <td>1–5 business days</td>
              <td>1–5 business days</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        These are estimates, not guarantees. Inspections, holds, public holidays
        (in India and Australia), weather and missing documents can add time.
      </p>
      <h2>Weight and size</h2>
      <p>
        We charge on the greater of actual weight or volumetric weight:{" "}
        <strong>length × width × height (cm) ÷ 5000</strong>. Maximum per
        parcel: 30 kg and 120 cm on any side. Larger shipments are quoted
        separately.
      </p>
      <h2>Packing</h2>
      <p>
        Use a strong box, wrap fragile items, keep food in its original sealed
        retail packaging, and put a contents list inside. Poorly packed parcels
        may be repacked at a cost, or refused.
      </p>
      <h2>Duties, taxes and the A$1,000 rule</h2>
      <p>
        For most goods worth <strong>A$1,000 or less</strong>, no duty or GST is
        collected at the border. Goods worth more than A$1,000 need a full
        import declaration, and duty, 10% GST and government charges apply. Duty
        is often 0% for Indian-origin goods under the Australia–India ECTA, if
        origin evidence is provided.{" "}
        <strong>
          The receiver pays these charges unless agreed otherwise.
        </strong>{" "}
        We will tell you the amount before delivery. Estimates on our website
        are guidance only.
      </p>
      <h2>Biosecurity</h2>
      <p>
        Any parcel can be screened by DAFF. Food, seeds, plant material, animal
        products and some festive items (for example dairy sweets) may be held,
        treated at your cost, or destroyed. Check our{" "}
        <Link href="/mandatory-policy">Customs &amp; Declarations Policy</Link>{" "}
        before sending.
      </p>
      <h2>Tracking</h2>
      <p>
        You will get a tracking number and updates by WhatsApp, SMS, or email at
        each key milestone: dispatched, arrived, cleared, out for delivery and
        delivered.
      </p>
      <h2>Delivery</h2>
      <ul>
        <li>
          Our delivery partner makes 2 delivery attempts. If nobody is home, the
          parcel may go to a nearby pickup point.
        </li>
        <li>
          Address changes after dispatch may cost extra and are not always
          possible.
        </li>
        <li>
          Parcels are left unattended only with the receiver&apos;s permission,
          and are then at the receiver&apos;s risk.
        </li>
      </ul>
      <h2>Undeliverable or abandoned parcels</h2>
      <p>
        If we cannot deliver the parcel or reach the receiver, we hold it for 14
        days. Storage of A$10 per day applies after 7 days. After 60 days and
        written notice, unclaimed goods may be returned at the sender&apos;s
        cost or disposed of, as allowed under our{" "}
        <Link href="/terms">Terms &amp; Conditions</Link>.
      </p>
      <h2>Lost or damaged parcels (claims)</h2>
      <ol>
        <li>
          Report it within <strong>7 days</strong> of delivery, or within 14
          days of the expected delivery date for a missing parcel.
        </li>
        <li>
          Send photos of the outer box, the packaging and the damaged items,
          plus proof of value (an invoice or receipt).
        </li>
        <li>
          We investigate with the carrier and reply within 10 business days.
        </li>
        <li>
          Compensation follows our{" "}
          <Link href="/terms">Terms &amp; Conditions</Link> (liability limits
          and any cover you bought) and your rights under the Australian
          Consumer Law.
        </li>
      </ol>
      <p>
        <strong>Questions?</strong> hello@megtrack.com.au · WhatsApp 1300 000
        000 · Mon-Fri, 9am-5pm AEST
      </p>
    </LegalLayout>
  );
}
