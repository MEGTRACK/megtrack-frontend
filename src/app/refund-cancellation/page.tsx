import { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Megtrack",
  description:
    "When you can cancel a Megtrack booking, which charges are refundable, and how and when refunds are paid.",
  alternates: {
    canonical: "https://megtrack-au.vercel.app/refund-cancellation",
  },
};

export default function RefundPage() {
  return (
    <LegalLayout title="Refund & Cancellation Policy" lastUpdated="1 June 2026">
      <p>
        This policy explains when you can cancel a Megtrack service and how
        refunds work. It applies together with our{" "}
        <Link href="/terms">Terms &amp; Conditions</Link>. Nothing in it limits
        your rights under the Australian Consumer Law (ACL). If a service fails
        to meet a consumer guarantee, you may be entitled to a remedy, such as
        having the service fixed or a refund.
      </p>
      <h2>Cancelling a booking</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>When you cancel</th>
              <th>What you get back</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Before the parcel is collected or dispatched in India</td>
              <td>Full refund of Megtrack charges paid</td>
            </tr>
            <tr>
              <td>After dispatch from India, before arrival in Australia</td>
              <td>
                Megtrack&apos;s Australian service fee, minus costs already
                incurred (for example freight already paid to the carrier)
              </td>
            </tr>
            <tr>
              <td>After arrival, once clearance has started</td>
              <td>
                Work already done is not refundable. Unused delivery charges are
                refunded
              </td>
            </tr>
            <tr>
              <td>After delivery</td>
              <td>
                No cancellation. See &quot;Problems with a delivery&quot; below
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        To cancel, email support@megtrack.com.au or WhatsApp 1300 000 000 with
        your tracking or booking number.
      </p>
      <h2>Charges we cannot refund</h2>
      <p>
        The following are paid to government agencies or third parties on your
        behalf and are <strong>not refundable by Megtrack</strong> once paid,
        even if goods are held, seized or destroyed:
      </p>
      <ul>
        <li>Customs duty and import GST (ABF)</li>
        <li>Biosecurity charges, inspection and treatment fees (DAFF)</li>
        <li>Import Processing Charges</li>
        <li>
          Storage, demurrage or carrier charges caused by incorrect
          declarations, prohibited goods, a wrong address or a late response
          from you
        </li>
      </ul>
      <p>
        If an agency later refunds a charge (for example overpaid duty), we pass
        the refund on to the person who paid it.
      </p>
      <h2>Problems with a delivery</h2>
      <ul>
        <li>
          <strong>Damaged or missing goods:</strong> report within 7 days of
          delivery, with photos and the packaging. See &quot;Claims&quot; in our{" "}
          <Link href="/shipping-policy">Shipping Policy</Link>.
        </li>
        <li>
          <strong>Service not delivered as promised</strong> (for example, we
          did not lodge clearance or failed to deliver): contact us and we will
          redo the service, or refund the Megtrack fee for the part not
          provided.
        </li>
        <li>
          <strong>Delays</strong> caused by government holds, carriers or
          incorrect information are not grounds for a refund, but we will always
          tell you what is happening.
        </li>
      </ul>
      <h2>How refunds are paid</h2>
      <ul>
        <li>Refunds go back to the original payment method.</li>
        <li>
          We confirm approval within <strong>3 business days</strong> of your
          request.
        </li>
        <li>
          Approved refunds are processed within{" "}
          <strong>5–7 business days</strong>. Your bank or card issuer may take
          a few more days to show the money.
        </li>
        <li>
          Refunds are paid in Australian dollars. We are not responsible for
          exchange-rate differences or bank fees on international cards.
        </li>
      </ul>
      <h2>Disputes</h2>
      <p>
        If you are unhappy with a decision, email support@megtrack.com.au and we
        will review it within 10 business days. You can also contact Consumer
        Affairs Victoria (consumer.vic.gov.au).
      </p>
      <p>
        <strong>Contact:</strong> Megtrack Pty Ltd, ABN 12 345 678 901 · Level
        1, 123 Collins Street, Melbourne VIC 3000 · hello@megtrack.com.au · 1300
        000 000
      </p>
    </LegalLayout>
  );
}
