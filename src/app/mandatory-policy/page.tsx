import { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";

export const metadata: Metadata = {
  title: "Customs & Declarations Policy | Megtrack",
  description:
    "Mandatory rules for parcels from India to Australia, covering declarations, ID, prohibited goods, biosecurity items and the A$1,000 rule.",
  alternates: { canonical: "https://megtrack-au.vercel.app/mandatory-policy" },
};

export default function MandatoryPolicyPage() {
  return (
    <LegalLayout
      title="Customs & Declarations Policy (Mandatory Requirements)"
      lastUpdated="1 June 2026"
    >
      <p>
        Every shipment Megtrack handles must meet Australian customs and
        biosecurity law. These requirements are mandatory. If they are not met,
        the shipment may be delayed, held, returned or destroyed, and the costs
        are charged to the sender or receiver.
      </p>
      <h2>1. Accurate declarations</h2>
      <ul>
        <li>
          Declare <strong>every item</strong> with an honest description
          (&quot;2 cotton sarees&quot;, not &quot;gifts&quot;), its quantity and
          its <strong>true value</strong> in INR or AUD.
        </li>
        <li>
          Gifts must also be declared at their real value. Under-declaring is an
          offence and can lead to penalties from Australian Border Force.
        </li>
        <li>
          Declare any food, plant, seed, wood or animal product, however small.
        </li>
      </ul>
      <h2>2. Identity and contact details</h2>
      <ul>
        <li>
          <strong>Sender:</strong> full name, address and phone number in India,
          plus government ID if the courier partner asks for it.
        </li>
        <li>
          <strong>Receiver:</strong> full name, complete Australian address and
          mobile number. For commercial shipments or goods over A$1,000, also
          the receiver&apos;s ABN (for a business) and any documents the customs
          broker needs.
        </li>
        <li>
          We may ask for more documents (invoice, proof of purchase, certificate
          of origin or import permit) before clearing goods.
        </li>
      </ul>
      <h2>3. Goods over A$1,000</h2>
      <p>
        These need a full import declaration lodged with ABF, usually through a
        licensed customs broker. Duty applies (often 0% for Indian-origin goods
        under the Australia–India ECTA, if origin evidence is provided), plus
        10% GST on the value of the taxable importation and government
        processing and biosecurity charges.
      </p>
      <h2>4. Prohibited goods: we will not accept</h2>
      <ul>
        <li>
          Drugs and narcotics, including many prescription medicines without a
          valid prescription
        </li>
        <li>
          Weapons, ammunition, replicas, explosives, fireworks and crackers
        </li>
        <li>Tobacco, cigarettes, bidis, vapes, e-cigarettes and kava</li>
        <li>
          Flammable or dangerous goods: aerosols, lighters, gas, loose
          batteries, and perfumes with high alcohol content
        </li>
        <li>Cash, cheques, gold or silver bars, gems and other valuables</li>
        <li>Counterfeit or pirated goods</li>
        <li>Human remains or ashes</li>
        <li>Pornography and objectionable material</li>
        <li>Anything illegal in India or Australia</li>
      </ul>
      <h2>5. Restricted goods: biosecurity risk, often held or destroyed</h2>
      <p>
        The Department of Agriculture, Fisheries and Forestry (DAFF) inspects
        incoming parcels. These items are commonly{" "}
        <strong>held, treated or destroyed</strong>:
      </p>
      <ul>
        <li>
          Homemade food and dairy sweets (burfi, peda, rasgulla, ras malai)
        </li>
        <li>Meat, egg and dairy products, including ghee and milk powder</li>
        <li>
          Fresh fruit and vegetables, seeds, raw nuts, rice and grains, pulses
          and lentils
        </li>
        <li>
          Whole spices, curry leaves, fresh herbs, dried flowers, and puja items
          containing plant material
        </li>
        <li>
          Wooden items with bark, soil or insects, and straw or cane handicrafts
        </li>
        <li>
          Ayurvedic and herbal medicines (these may also need TGA compliance)
        </li>
      </ul>
      <p>
        Usually fine: commercially packaged, sealed and clearly labelled food
        (check BICON first), clothes, cotton rakhis with beads, artificial
        flowers, books, photos and steel utensils.
      </p>
      <p>
        Restricted items sent without the required permit or treatment are at
        the sender&apos;s and receiver&apos;s risk. Megtrack cannot override a
        government decision.
      </p>
      <h2>6. Charges you may face</h2>
      <ul>
        <li>Duty and GST (goods over A$1,000)</li>
        <li>Biosecurity inspection and treatment fees</li>
        <li>Import Processing Charge and biosecurity charge per declaration</li>
        <li>Storage while goods are held</li>
      </ul>
      <h2>7. Our rights</h2>
      <p>
        Megtrack may refuse, hold or return any shipment that does not meet this
        policy, or have it opened with the authorities. We report prohibited
        goods to the authorities where the law requires it.
      </p>
      <h2>8. Check before you send</h2>
      <p>
        Official sources: ABF (abf.gov.au) · DAFF BICON
        (bicon.agriculture.gov.au) · Australia Post&apos;s prohibited and
        dangerous goods list. Not sure? WhatsApp us a photo{" "}
        <strong>before</strong> you ship.
      </p>
      <p>
        <strong>Acknowledgement:</strong> By booking with Megtrack, the sender
        and receiver confirm they have read this policy and will comply with it.
      </p>
    </LegalLayout>
  );
}
