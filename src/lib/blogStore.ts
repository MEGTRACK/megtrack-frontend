export interface AdminBlogBlock {
  type:
    | "paragraph"
    | "heading"
    | "list"
    | "callout"
    | "image"
    | "slideshow"
    | "table"
    | "divider";
  text?: string;
  items?: string[];
  style?: string;
  src?: string;
  alt?: string;
  caption?: string;
  layout?: string;
  images?: Array<{ src: string; alt?: string; caption?: string }>;
  tableData?: string[][];
}

export interface AdminBlogPost {
  id: string;
  slug: string;
  category: string;
  icon: string;
  tag: string;
  title: string;
  description: string;
  metaTitle?: string;
  metaDescription?: string;
  readTime: string;
  featured?: boolean;
  publishedDate: string;
  bannerImage?: string;
  bannerImageAlt?: string;
  mobileBannerImage?: string;
  mobileBannerImageAlt?: string;
  previewImage?: string;
  previewImageAlt?: string;
  author: {
    name: string;
    avatarInitials: string;
  };
  content: AdminBlogBlock[];
}

export const BLOG_STORAGE_KEY = "megtrackAdminBlogs_v2";

const DEFAULT_BLOGS: AdminBlogPost[] = [
  {
    id: "blog-shipping-from-india-to-australia-guide",
    slug: "shipping-from-india-to-australia-guide",
    category: "guides",
    icon: "🇦🇺",
    tag: "Guides",
    title: "Shipping from India to Australia: The Complete Guide for Importers (2026)",
    description:
      "Air, sea or courier? How shipping from India to Australia works for businesses: costs, duty, GST, biosecurity, documents and timelines, step by step.",
    metaTitle: "Shipping from India to Australia: 2026 Importer’s Guide",
    metaDescription:
      "Air, sea or courier? How shipping from India to Australia works for businesses: costs, duty, GST, biosecurity, documents and timelines, step by step.",
    readTime: "9 min",
    featured: true,
    publishedDate: "January 15, 2026",
    author: { name: "MEGTRACK Team", avatarInitials: "MT" },
    content: [
      {
        type: "callout",
        text: "Quick answer: Shipping from India to Australia works in five stages. Your supplier’s goods are collected in India, export-cleared, and flown or shipped to an Australian port, cleared by ABF and biosecurity, and delivered to your door. Most goods made in India now enter duty free under ECTA with a valid certificate of origin.",
      },
      {
        type: "paragraph",
        text: "This guide is written for Australian businesses that buy from India, such as Indian grocery stores, restaurants, boutiques, wholesalers and online sellers. It also works if you’re sending personal goods.",
        layout: "none",
      },
      { type: "heading", style: "h2", text: "Who is involved in an India–Australia shipment" },
      {
        type: "list",
        style: "bullet",
        items: [
          "Your supplier (the shipper) in India, who packs the goods and issues the commercial invoice.",
          "A pickup and export partner in India, who collects from the supplier and handles export clearance.",
          "The carrier: an airline, courier network or shipping line.",
          "The Australian landing team: your freight forwarder and customs broker, who lodge the import declaration, coordinate biosecurity and deliver the goods.",
          "You, the importer. In Australia the importer is legally responsible for the accuracy of what is declared to customs, even when someone else prepares the documents.",
        ],
      },
      { type: "heading", style: "h2", text: "Courier, air cargo or sea freight from India to Australia?" },
      {
        type: "table",
        tableData: [
          ["Option", "Best for", "Typical shipment", "Trade-off"],
          ["Courier (express)", "Samples, documents, urgent small parcels", "Up to roughly 30–70 kg", "Fastest door to door; highest cost per kg"],
          ["Air cargo", "Regular stock: clothing, jewellery, packaged food, homewares", "Around 45 kg to several hundred kg", "Fast and predictable; charged on weight or volume"],
          ["Sea freight (LCL / FCL)", "Heavy or bulky goods: rice, flour, furniture, equipment", "Pallets to full containers", "Lowest cost per kg; takes weeks"],
        ],
      },
      { type: "heading", style: "h2", text: "How to import from India to Australia, step by step" },
      {
        type: "list",
        style: "numbered",
        items: [
          "Get a written quote with what you’re importing, supplier city, carton sizes and delivery suburb.",
          "Check the goods are allowed in BICON. Food, plant and animal products may need an import permit before arrival.",
          "Prepare the paperwork: commercial invoice, packing list, and an ECTA certificate of origin for 0% duty.",
          "Pickup and export clearance in India.",
          "Flight or voyage to Australia (Sydney, Melbourne, Brisbane, Fremantle).",
          "Customs and biosecurity clearance by ABF and DAFF.",
          "Delivery to your shop, warehouse or customer.",
        ],
      },
      { type: "heading", style: "h2", text: "What does it cost to import from India?" },
      {
        type: "list",
        style: "bullet",
        items: [
          "Freight: charged on the greater of actual weight and volumetric weight.",
          "Customs duty: 0% under ECTA for qualifying Indian-origin goods with a valid certificate of origin.",
          "GST: 10% of the value of the taxable importation (customs value + duty + international transport and insurance).",
          "Import processing charge: AUD 50 (over AUD 1,000 and under AUD 10,000) or AUD 152 (AUD 10,000+).",
          "Biosecurity charge on full import declarations: AUD 48 for air and AUD 71 for sea (from 1 July 2026).",
          "Customs broker / clearance fee, plus local delivery.",
        ],
      },
      {
        type: "table",
        tableData: [
          ["Worked Example Line", "Amount (AUD)"],
          ["Customs value (sarees & suits)", "8,000"],
          ["Duty (0% under ECTA)", "0"],
          ["International freight & insurance", "1,200"],
          ["Value of taxable importation", "9,200"],
          ["GST at 10%", "920"],
          ["Import processing charge (electronic)", "50"],
          ["Biosecurity charge (air)", "48"],
        ],
      },
      { type: "heading", style: "h2", text: "Biosecurity: the step that catches most first-time importers" },
      {
        type: "paragraph",
        text: "Australia’s biosecurity rules are strict. Foods, spices, seeds, dairy-based sweets, wooden items and some packaging can be held, treated, exported or destroyed at the importer’s cost if they don’t meet BICON conditions. Check every product line before you order, not after it lands.",
        layout: "none",
      },
      { type: "heading", style: "h2", text: "Frequently asked questions" },
      {
        type: "list",
        style: "bullet",
        items: [
          "How long does shipping take? Air cargo and courier usually take days door-to-door from major Indian cities; sea freight takes several weeks.",
          "Do I pay import duty? With a valid ECTA certificate of origin for Indian-origin goods, customs duty is 0%. GST and processing charges still apply.",
          "Do I need an ABN to import? Businesses normally import under their ABN; importers without one can register with a Customs Client Identifier (CCID).",
          "Can I ship Indian food to Australia? Many packaged foods can be imported commercially if they meet BICON biosecurity conditions and Australian labelling standards.",
        ],
      },
      { type: "divider" },
      {
        type: "callout",
        text: "MEGTRACK is a Melbourne-based team receiving shipments from India. We arrange pickup across India, coordinate customs and biosecurity clearance, and deliver anywhere in Australia with written line-by-line quotes.",
      },
    ],
  },
  {
    id: "blog-customs-clearance-australia",
    slug: "customs-clearance-australia",
    category: "customs",
    icon: "🛃",
    tag: "Customs",
    title: "Customs Clearance in Australia for Goods from India: Duty, GST and Timelines",
    description:
      "How customs clearance in Australia works for goods from India: how long it takes, the AUD 1,000 threshold, duty, GST, biosecurity and why goods get held.",
    metaTitle: "Customs Clearance Australia for Goods from India (2026)",
    metaDescription:
      "How customs clearance in Australia works for goods from India: how long it takes, the AUD 1,000 threshold, duty, GST, biosecurity and why goods get held.",
    readTime: "8 min",
    featured: false,
    publishedDate: "February 3, 2026",
    author: { name: "MEGTRACK Team", avatarInitials: "MT" },
    content: [
      {
        type: "callout",
        text: "Quick answer: Every shipment from India is cleared by the Australian Border Force (ABF) for customs/duty/GST and DAFF for biosecurity. Goods worth AUD 1,000 or less use a Self-Assessed Clearance (SAC); goods over AUD 1,000 require a Full Import Declaration (FID).",
      },
      { type: "heading", style: "h2", text: "The AUD 1,000 threshold: two ways to clear goods" },
      {
        type: "table",
        tableData: [
          ["", "Self-Assessed Clearance (SAC)", "Full Import Declaration (FID)"],
          ["When", "Goods valued at AUD 1,000 or less (air or sea)", "Goods valued over AUD 1,000"],
          ["Duty and GST at border", "Generally none (except alcohol & tobacco)", "Duty (if any) plus 10% GST"],
          ["Government charges", "SAC biosecurity cost recovery charge", "Import processing charge + biosecurity charge"],
          ["Who lodges", "Usually the carrier or forwarder", "You or your licensed customs broker"],
        ],
      },
      { type: "heading", style: "h2", text: "The clearance timeline, step by step" },
      {
        type: "list",
        style: "numbered",
        items: [
          "Cargo is reported to the ABF before arrival.",
          "The import declaration is lodged using the commercial invoice, packing list and AWB/bill of lading.",
          "Duty, GST and government charges are calculated and paid (or deferred).",
          "Biosecurity assessment: DAFF checks documents against BICON conditions.",
          "Goods are released for delivery once customs and biosecurity are satisfied.",
          "Records are kept for five years from the date of entry.",
        ],
      },
      { type: "heading", style: "h2", text: "Government charges on a full import declaration" },
      {
        type: "table",
        tableData: [
          ["Charge", "Amount (AUD)", "Source"],
          ["Import processing charge (electronic, AUD 1,000–9,999)", "50", "ABF"],
          ["Import processing charge (electronic, AUD 10,000+)", "152", "ABF"],
          ["Biosecurity charge, air (from 1 July 2026)", "48", "ABF Notice 2026-23"],
          ["Biosecurity charge, sea (from 1 July 2026)", "71", "ABF Notice 2026-23"],
        ],
      },
      { type: "heading", style: "h2", text: "Why shipments from India get held, and how to avoid it" },
      {
        type: "list",
        style: "bullet",
        items: [
          "Invoice and packing list don’t match (quantities, descriptions, values).",
          "Missing ECTA certificate of origin, causing duty to apply instead of 0%.",
          "Vague descriptions such as “food items” or “gifts” instead of exact product names and weights.",
          "Untreated timber or straw packaging (use ISPM 15-marked timber).",
          "Food without BICON compliance or Australian-compliant English labels.",
        ],
      },
      { type: "divider" },
      {
        type: "callout",
        text: "MEGTRACK checks your documents before goods leave India and keeps you updated at every clearance milestone.",
      },
    ],
  },
  {
    id: "blog-what-you-cant-send-to-australia",
    slug: "what-you-cant-send-to-australia",
    category: "customs",
    icon: "🚫",
    tag: "Customs",
    title: "What You Can’t Send to Australia from India (and What Needs a Permit)",
    description:
      "Spices, sweets, seeds, medicines, wooden items: what’s banned, restricted or needs a permit when shipping from India to Australia, and how to check first.",
    metaTitle: "What You Can’t Send to Australia from India (2026 List)",
    metaDescription:
      "Spices, sweets, seeds, medicines, wooden items: what’s banned, restricted or needs a permit when shipping from India to Australia, and how to check first.",
    readTime: "8 min",
    featured: false,
    publishedDate: "February 12, 2026",
    author: { name: "MEGTRACK Team", avatarInitials: "MT" },
    content: [
      {
        type: "callout",
        text: "Quick answer: Goods from India fall into three groups—prohibited goods, restricted goods needing a permit, and biosecurity-controlled goods governed by BICON. Clothing, textiles, artificial jewellery and metal homewares are usually straightforward; food, spices, seeds, dairy sweets, medicines and untreated wood must be checked before ordering.",
      },
      { type: "heading", style: "h2", text: "ABF prohibited and restricted categories" },
      {
        type: "table",
        tableData: [
          ["Category", "Examples relevant to India imports"],
          ["Animals and plants", "Products from protected species; some fur and animal parts"],
          ["Asbestos", "Gaskets, heat-resistant boards, older equipment parts containing asbestos"],
          ["Drugs & medicines", "Prescription medicines, many Ayurvedic/therapeutic preparations"],
          ["Engineered stone", "Banned from supply and installation in Australia"],
          ["Firearms & weapons", "Replicas, restricted knives, parts"],
          ["Hazardous goods", "Pesticides, fireworks, explosives, ozone-depleting substances"],
          ["Tobacco", "Tobacco and nicotine products, including gutka"],
        ],
      },
      { type: "heading", style: "h2", text: "Biosecurity: the rules that affect most Indian products" },
      {
        type: "list",
        style: "bullet",
        items: [
          "Milk-based sweets (mithai) such as barfi, rasgulla, peda, gulab jamun and soan papdi",
          "Spices and tea (whole seeds vs ground powders have different BICON rules)",
          "Raw nuts, seeds and herbs",
          "Fresh and dried fruit",
          "Flowers and plant material, including rakhis made with seeds or flowers",
        ],
      },
      { type: "heading", style: "h2", text: "Quick reference for common Indian goods" },
      {
        type: "table",
        tableData: [
          ["Product", "Usual status", "What to do"],
          ["Clothing, sarees, fabrics", "Usually straightforward", "Accurate description and value"],
          ["Artificial jewellery, brassware", "Usually straightforward", "Ensure no wooden or plant parts"],
          ["Packaged snacks, flours", "Allowed with conditions", "Check BICON per product & labels"],
          ["Whole and ground spices", "Conditions apply; higher inspection", "Check BICON; clean sealed commercial packs"],
          ["Milk-based sweets, ghee, dairy", "Strict conditions", "Check BICON before ordering"],
          ["Seeds, raw nuts, fresh produce", "Often restricted / not permitted", "Check BICON; expect permits or refusal"],
          ["Ayurvedic / herbal medicines", "Restricted (therapeutic goods)", "Check TGA/ABF rules before buying"],
          ["Wooden handicrafts, bamboo", "Biosecurity conditions apply", "Ask for treated items; declare clearly"],
        ],
      },
      { type: "divider" },
      {
        type: "callout",
        text: "Send MEGTRACK your product list before paying your supplier and we will flag anything restricted or needing a permit.",
      },
    ],
  },
  {
    id: "blog-commercial-invoice-packing-list-guide",
    slug: "commercial-invoice-packing-list-guide",
    category: "guides",
    icon: "📄",
    tag: "Guides",
    title:
      "Commercial Invoice and Packing List for Australian Customs: A Practical Guide for Goods from India",
    description:
      "What your Indian supplier’s commercial invoice, packing list and ECTA certificate of origin must show to clear Australian customs fast, with field checklists.",
    metaTitle: "Commercial Invoice & Packing List for Australia from India",
    metaDescription:
      "What your Indian supplier’s commercial invoice, packing list and ECTA certificate of origin must show to clear Australian customs fast, with field checklists.",
    readTime: "7 min",
    featured: false,
    publishedDate: "February 20, 2026",
    author: { name: "MEGTRACK Team", avatarInitials: "MT" },
    content: [
      {
        type: "callout",
        text: "Quick answer: To clear goods from India into Australia, you need a commercial invoice, a packing list, and an air waybill or bill of lading—plus an ECTA certificate of origin to claim 0% duty. Most clearance delays happen when documents are vague or don’t match each other.",
      },
      { type: "heading", style: "h2", text: "Commercial invoice: what it must show" },
      {
        type: "table",
        tableData: [
          ["Field", "Example"],
          ["Seller / exporter name, address, GSTIN & IEC", "Sharma Textiles, Surat, Gujarat"],
          ["Buyer / importer name, Australian address & ABN", "Your business name, street address, ABN"],
          ["Invoice number and date", "ST/2026/0412, 10 Dec 2026"],
          ["Terms of sale (Incoterms)", "FOB Delhi / CIF Melbourne"],
          ["Currency", "INR or USD (state clearly)"],
          ["Detailed item description", "“Women’s cotton saree, printed, 5.5 m”, not “garments”"],
          ["Quantity, unit price & line total", "120 pieces @ INR 1,450 per piece"],
          ["Country of origin", "India"],
          ["Carton references & signature", "Cartons 1–12; signed by authorised person"],
        ],
      },
      { type: "heading", style: "h2", text: "Packing list: what it must show" },
      {
        type: "table",
        tableData: [
          ["Field", "Why it matters"],
          ["Related invoice number", "Links the two documents"],
          ["Carton number (1 of 12…)", "Lets officers locate a specific item for inspection"],
          ["Contents & quantities per carton", "Speeds up inspection and receiving"],
          ["Net and gross weight per carton", "Checked against carrier weight"],
          ["Carton dimensions (L × W × H cm)", "Used for volumetric weight and pricing"],
          ["Packaging materials used", "Biosecurity checks timber, bamboo or straw"],
        ],
      },
      { type: "heading", style: "h2", text: "Common mistakes that hold up shipments from India" },
      {
        type: "list",
        style: "bullet",
        items: [
          "Invoice says 100 pieces, packing list says 96.",
          "Generic descriptions such as “gifts”, “samples”, “food items” or “household goods”.",
          "Undervalued invoices or “no commercial value” on goods meant for sale.",
          "Missing or incorrect ECTA certificate of origin.",
          "Wooden pallets without the ISPM 15 mark, or straw cushioning.",
        ],
      },
      { type: "divider" },
      {
        type: "callout",
        text: "MEGTRACK checks your supplier’s invoice, packing list and ECTA certificate before pickup in India—where fixes are fast and cheap.",
      },
    ],
  },
  {
    id: "blog-pack-fragile-items-shipping-to-australia",
    slug: "pack-fragile-items-shipping-to-australia",
    category: "packing",
    icon: "📦",
    tag: "Packing",
    title: "How to Pack Fragile Items for Shipping to Australia: A Biosecurity-Safe Guide",
    description:
      "How to pack fragile items for shipping to Australia: glassware, crockery, brass idols and jars, using packing materials that pass Australian biosecurity.",
    metaTitle: "How to Pack Fragile Items for Shipping to Australia",
    metaDescription:
      "How to pack fragile items for shipping to Australia: glassware, crockery, brass idols and jars, using packing materials that pass Australian biosecurity.",
    readTime: "6 min",
    featured: false,
    publishedDate: "March 1, 2026",
    author: { name: "MEGTRACK Team", avatarInitials: "MT" },
    content: [
      {
        type: "callout",
        text: "Quick answer: Use new double-wall cartons, wrap each item individually, pack box-in-box with at least 5 cm of cushioning on all sides, fill every void, and tape with the H-method. Never use straw, hay, rice husk or used fruit cartons.",
      },
      { type: "heading", style: "h2", text: "The basic method that works for almost everything" },
      {
        type: "list",
        style: "numbered",
        items: [
          "Start with a new, double-wall corrugated carton.",
          "Wrap each item individually in two layers of bubble wrap (bubbles facing in).",
          "Pack box-in-box with at least 5 cm of cushioning on all six sides.",
          "Fill every void with air pillows, foam or crumpled kraft paper.",
          "Keep cartons around 20–25 kg max so they aren’t dropped.",
          "Tape with the H-method along centre and edge seams, top and bottom.",
          "Label clearly with FRAGILE, THIS WAY UP, and carton numbers matching the packing list.",
        ],
      },
      { type: "heading", style: "h2", text: "Product-by-product tips for common Indian goods" },
      {
        type: "table",
        tableData: [
          ["Product", "How to pack it", "Watch out for"],
          ["Glassware, crockery, tea sets", "Wrap individually; stack plates on edge; use dividers", "No glass-to-glass contact"],
          ["Brass & metal idols, utensils", "Paper then bubble wrap; pad protruding hands/crowns", "Split heavy pieces across cartons"],
          ["Marble & natural stone", "Foam on every face; crate for large pieces", "Natural stone is fine; engineered stone is banned"],
          ["Pickles, oils, sauces in glass", "Tape lid; bag each jar; absorbent pad; box-in-box", "BICON food conditions apply"],
          ["Wooden handicrafts", "Wrap well; declare accurately", "Ask for treated wood; biosecurity applies"],
        ],
      },
      { type: "heading", style: "h2", text: "Biosecurity-safe packing materials" },
      {
        type: "list",
        style: "bullet",
        items: [
          "Use: bubble wrap, foam sheets, air pillows, new corrugated board, kraft/tissue paper, plastic pallets or plywood crates.",
          "Avoid: straw, hay, rice husk, peat, coconut coir, dried leaves/flowers, used fruit/vegetable cartons, and untreated solid timber.",
        ],
      },
      { type: "divider" },
      {
        type: "callout",
        text: "MEGTRACK’s partners in India collect from your supplier and verify cartons and paperwork are ready for Australian biosecurity before export.",
      },
    ],
  },
  {
    id: "blog-import-duty-from-india-to-australia",
    slug: "import-duty-from-india-to-australia",
    category: "customs",
    icon: "💰",
    tag: "Customs",
    title: "Import Duty from India to Australia: 0% Under ECTA (2026 Guide)",
    description:
      "Goods from India now enter Australia duty free under ECTA, if you have a certificate of origin. What you still pay: GST, charges, and a worked example.",
    metaTitle: "Import Duty from India to Australia: 0% Under ECTA 2026",
    metaDescription:
      "Goods from India now enter Australia duty free under ECTA, if you have a certificate of origin. What you still pay: GST, charges, and a worked example.",
    readTime: "6 min",
    featured: false,
    publishedDate: "March 10, 2026",
    author: { name: "MEGTRACK Team", avatarInitials: "MT" },
    content: [
      {
        type: "callout",
        text: "Quick answer: Import duty on Indian-origin goods entering Australia is now 0% under ECTA (100% of tariff lines are tariff-free from 1 January 2026), provided you have a valid ECTA certificate of origin. 10% GST and government processing charges still apply on shipments over AUD 1,000.",
      },
      { type: "heading", style: "h2", text: "How to claim 0% duty: four conditions" },
      {
        type: "list",
        style: "numbered",
        items: [
          "The goods must originate in India under ECTA rules of origin (re-exported third-country goods do not qualify).",
          "You need a valid ECTA certificate of origin issued in India (usually via DGFT’s digital platform).",
          "The goods should travel directly between India and Australia.",
          "The preference claim must be lodged on the import declaration by your customs broker.",
        ],
      },
      { type: "heading", style: "h2", text: "Worked example: what a certificate of origin saves" },
      {
        type: "table",
        tableData: [
          ["Line (AUD)", "With ECTA certificate", "Without certificate (5% general rate)"],
          ["Customs value (stainless kitchenware)", "5,000", "5,000"],
          ["Duty", "0", "250"],
          ["Value of taxable importation (+600 freight)", "5,600", "5,850"],
          ["GST at 10%", "560", "585"],
          ["Duty + GST", "560", "835"],
        ],
      },
      {
        type: "paragraph",
        text: "On this single shipment, the ECTA certificate saves AUD 275. While GST is usually claimable back by GST-registered businesses, customs duty is not.",
        layout: "none",
      },
      { type: "divider" },
      {
        type: "callout",
        text: "MEGTRACK checks your supplier’s invoice and ECTA certificate of origin before pickup so your 0% duty claim is ready on arrival.",
      },
    ],
  },
];

export function seedDefaultBlogs(): AdminBlogPost[] {
  return DEFAULT_BLOGS;
}

export function getStoredBlogs(): AdminBlogPost[] {
  if (typeof window === "undefined") {
    return DEFAULT_BLOGS;
  }
  try {
    const raw = localStorage.getItem(BLOG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // fallback to seeded posts
  }
  return DEFAULT_BLOGS;
}

export function saveStoredBlogs(blogs: AdminBlogPost[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(blogs));
  } catch {
    // ignore storage quota errors
  }
}

export function getBlogBySlug(slug: string): AdminBlogPost | undefined {
  return getStoredBlogs().find((b) => b.slug === slug);
}
