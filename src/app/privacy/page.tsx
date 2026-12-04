import { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | Megtrack",
  description:
    "How Megtrack collects, uses and protects personal information when clearing and delivering parcels from India to Australia.",
  alternates: { canonical: "https://megtrack-au.vercel.app/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="1 June 2026">
      <p>
        Megtrack Pty Ltd (ABN 12 345 678 901), trading as Megtrack
        (&quot;Megtrack&quot;, &quot;we&quot;, &quot;us&quot;), handles the
        Australian arrival, customs clearance and delivery of parcels sent from
        India. We respect your privacy and handle personal information under the{" "}
        <em>Privacy Act 1988</em> (Cth) and the Australian Privacy Principles
        (APPs).
      </p>
      <h2>Who this policy covers</h2>
      <p>
        Senders in India, receivers in Australia, people who ask for a quote or
        contact us, courier and logistics partners, and visitors to our website.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Contact details:</strong> name, phone, email, WhatsApp number,
          pickup and delivery addresses.
        </li>
        <li>
          <strong>Shipment details:</strong> contents, quantities, declared
          values, weights and dimensions, invoices, photos of goods, tracking
          numbers and delivery history.
        </li>
        <li>
          <strong>Customs and compliance details:</strong> information required
          by Australian Border Force (ABF), the Department of Agriculture,
          Fisheries and Forestry (DAFF) or a licensed customs broker. This can
          include ID documents, ABN, import declaration details, origin evidence
          and import permits.
        </li>
        <li>
          <strong>Payment details:</strong> amounts paid, invoices and
          transaction references. Card details are entered directly with our
          payment provider. We do not see or store full card numbers.
        </li>
        <li>
          <strong>Website and advertising data:</strong> IP address, device and
          browser, pages visited, cookies and pixel data (for example Meta Pixel
          and Google Analytics), and how you found us.
        </li>
        <li>
          <strong>Communications:</strong> emails, WhatsApp messages, call notes
          and form submissions.
        </li>
      </ul>
      <p>
        We only collect sensitive information (for example health information)
        if you give it to us and it is needed, such as for medicines that
        require a permit.
      </p>
      <h2>How we collect it</h2>
      <p>
        From you directly (forms, WhatsApp, email, phone), from the sender or
        receiver of a shipment, from our partner couriers in India, from
        carriers and government agencies during clearance, and automatically
        through our website.
      </p>
      <h2>Why we use it</h2>
      <ul>
        <li>To quote, receive, clear, store and deliver your shipment.</li>
        <li>
          To lodge customs and biosecurity declarations and respond to holds and
          inspections.
        </li>
        <li>
          To calculate and collect duty, GST, biosecurity and service charges.
        </li>
        <li>To send tracking updates and answer your questions.</li>
        <li>
          To meet legal obligations (customs, biosecurity, tax,
          anti-money-laundering and record keeping).
        </li>
        <li>
          To improve our website and services, and to market our services (see
          Marketing below).
        </li>
        <li>To prevent fraud and the import of prohibited goods.</li>
      </ul>
      <h2>Who we share it with</h2>
      <ul>
        <li>
          <strong>Couriers and logistics partners in India</strong> that collect
          and dispatch your parcel.
        </li>
        <li>
          <strong>Australian carriers and last-mile delivery partners.</strong>
        </li>
        <li>
          <strong>Licensed customs brokers</strong> acting for you.
        </li>
        <li>
          <strong>Government agencies</strong>, including ABF, DAFF and the ATO,
          and others where the law requires it.
        </li>
        <li>
          <strong>Service providers:</strong> payment processing, website
          hosting, email and CRM, WhatsApp Business, and analytics and
          advertising (Meta, Google).
        </li>
        <li>
          <strong>Professional advisers and insurers</strong>, where needed.
        </li>
      </ul>
      <p>We do not sell your personal information.</p>
      <h2>Overseas disclosure</h2>
      <p>
        Shipments start in India, so we share sender, receiver and shipment
        details with partners in <strong>India</strong>. Some of our service
        providers store data in other countries, including{" "}
        <strong>the United States</strong>. We take reasonable steps to make
        sure overseas recipients handle your information in line with the APPs.
      </p>
      <h2>Marketing</h2>
      <p>
        We may send updates or offers by email, SMS or WhatsApp if you have
        agreed to receive them or would reasonably expect them. Every message
        identifies Megtrack and includes an easy way to unsubscribe. We act on
        unsubscribe requests within 5 working days, as required by the{" "}
        <em>Spam Act 2003</em>. We may also use website and pixel data to show
        you our ads on Meta and Google. You can opt out of personalised ads in
        your Meta and Google ad settings.
      </p>
      <h2>Cookies</h2>
      <p>
        Our website uses essential cookies and, with your consent, analytics and
        advertising cookies. You can block cookies in your browser, but some
        features (such as quote forms) may not work properly.
      </p>
      <h2>Security and retention</h2>
      <p>
        We protect information with access controls, encrypted connections and
        reputable service providers. We keep shipment and customs records for as
        long as the law requires (generally 5 years for customs and tax
        records), then delete them or remove identifying details. If a data
        breach is likely to cause serious harm, we will notify you and the
        Office of the Australian Information Commissioner (OAIC) under the
        Notifiable Data Breaches scheme.
      </p>
      <h2>Access, correction and complaints</h2>
      <p>
        You can ask to see or correct the personal information we hold about you
        by emailing{" "}
        <a href="mailto:privacy@megtrack.com.au">privacy@megtrack.com.au</a>. We
        reply within 30 days. If you have a complaint, contact us first and we
        will respond within 30 days. If you are not satisfied, you can contact
        the OAIC at www.oaic.gov.au or on 1300 363 992.
      </p>
      <h2>Contact</h2>
      <p>
        Privacy Officer, Megtrack Pty Ltd
        <br />
        Level 1, 123 Collins Street, Melbourne VIC 3000
        <br />
        <a href="mailto:hello@megtrack.com.au">hello@megtrack.com.au</a> · 1300
        000 000
      </p>
      <p>
        We may update this policy from time to time. The latest version is
        always on this page.
      </p>
    </LegalLayout>
  );
}
