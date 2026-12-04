import { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions | Megtrack",
  description:
    "The terms that apply to Megtrack's customs clearance and delivery services for parcels sent from India to Australia.",
  alternates: { canonical: "https://megtrack-au.vercel.app/terms" },
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions" lastUpdated="1 June 2026">
      <p>
        These terms apply when you use the Megtrack website, request a quote or
        use our services. &quot;Megtrack&quot;, &quot;we&quot; and
        &quot;us&quot; mean Megtrack Pty Ltd, ABN 12 345 678 901.
        &quot;You&quot; means the sender, the receiver, or the courier partner
        who books or pays for a service. By booking, paying or handing over
        goods, you accept these terms.
      </p>
      <h2>1. Our role</h2>
      <p>
        1.1 Megtrack arranges the Australian side of shipments from India:
        receiving at the port or airport, customs and biosecurity clearance
        (directly or through a licensed customs broker), and delivery within
        Australia. We may use subcontractors, such as carriers, brokers and
        warehouses.
      </p>
      <p>
        1.2 We act as your agent in dealing with carriers and government
        agencies. We are not the manufacturer, seller or owner of the goods.
      </p>
      <p>
        1.3 We do not guarantee that any government agency (ABF, DAFF or others)
        will release your goods, or when.
      </p>
      <h2>2. Quotes and charges</h2>
      <p>
        2.1 Quotes are based on the information you give us: contents, value,
        weight and dimensions. If that information is wrong or changes, the
        price can change.
      </p>
      <p>
        2.2 Chargeable weight is the greater of actual weight and volumetric
        weight (length × width × height in cm ÷ 5000).
      </p>
      <p>
        2.3 Quotes do not include{" "}
        <strong>
          duty, GST, biosecurity charges, inspection, treatment, storage or
          other government or third-party charges
        </strong>
        , unless the quote says so in writing. These are passed on at cost.
      </p>
      <p>
        2.4 All prices are in Australian dollars and include GST where it
        applies.
      </p>
      <h2>3. Your responsibilities</h2>
      <p>You must:</p>
      <ul>
        <li>
          describe contents and values truthfully and completely, and provide
          invoices or other documents we ask for;
        </li>
        <li>
          not send prohibited goods, or restricted goods without the required
          permits (see our{" "}
          <Link href="/mandatory-policy">
            Customs &amp; Declarations Policy
          </Link>
          );
        </li>
        <li>pack goods so they can withstand normal handling;</li>
        <li>
          give a correct and complete Australian delivery address and a
          reachable phone number;
        </li>
        <li>pay all charges on time.</li>
      </ul>
      <p>
        False or misleading declarations are offences under Australian law. You
        are responsible for any penalties, fines, seizure, destruction or extra
        costs caused by incorrect information or prohibited goods.
      </p>
      <h2>4. Inspection, holds and our right to refuse</h2>
      <p>
        4.1 ABF, DAFF or a carrier may open, inspect, X-ray, treat, re-export or
        destroy goods. These costs are yours, and we are not liable for any
        resulting delay or loss.
      </p>
      <p>
        4.2 We may refuse, hold or return any shipment we reasonably believe is
        unsafe, illegal, wrongly declared or unpaid.
      </p>
      <h2>5. Payment</h2>
      <p>
        5.1 Charges are payable before release using the payment methods shown
        on our website.
      </p>
      <p>
        5.2 We may hold goods until all amounts owing on them are paid. If
        charges remain unpaid for 60 days after written notice, we may sell or
        dispose of the goods to recover our costs, as the law allows.
      </p>
      <h2>6. Delivery times</h2>
      <p>
        Transit and clearance times are estimates, not guarantees. Delays can
        happen because of airlines, shipping lines, customs, biosecurity,
        weather, public holidays or incorrect information.
      </p>
      <h2>7. Liability and claims</h2>
      <p>
        7.1 <strong>Australian Consumer Law.</strong> Our services come with
        guarantees that cannot be excluded under the Australian Consumer Law.
        Nothing in these terms limits your rights under it.
      </p>
      <p>
        7.2 To the extent the law allows, our liability for loss of or damage to
        goods in our care is limited to the lesser of the declared value or
        A$500, unless you bought extra cover.
      </p>
      <p>
        7.3 We are not liable for loss caused by incorrect declarations, poor
        packing, government action, the nature of the goods (for example
        perishables), or events outside our reasonable control.
      </p>
      <p>
        7.4 Report visible damage when you receive the goods, and make any claim
        in writing within 7 days of delivery (or 14 days of the expected
        delivery date for missing items). Keep the packaging and take photos.
      </p>
      <p>
        7.5 To the extent the law allows, we are not liable for indirect or
        consequential loss, such as lost profit or missed events.
      </p>
      <h2>8. Insurance</h2>
      <p>We recommend transit insurance for valuable items.</p>
      <h2>9. Website use</h2>
      <p>
        Information on our website, including duty and GST estimates, is general
        guidance only and is not customs or legal advice. Rules change, so
        confirm with us before you ship.
      </p>
      <h2>10. Privacy</h2>
      <p>
        We handle personal information according to our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
      <h2>11. Governing law</h2>
      <p>
        These terms are governed by the laws of Victoria, Australia, and
        disputes go to the courts of Victoria. Please contact us first. We aim
        to resolve complaints within 10 business days.
      </p>
      <h2>12. Changes</h2>
      <p>
        We may update these terms. The version on our website when you book
        applies to that booking.
      </p>
      <p>
        <strong>Contact:</strong> Megtrack Pty Ltd · Level 1, 123 Collins
        Street, Melbourne VIC 3000 · hello@megtrack.com.au · 1300 000 000
      </p>
    </LegalLayout>
  );
}
