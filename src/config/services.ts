export type ServiceAudience = "homeowner" | "contractor" | "both";

export type PenMarkType = "none" | "tick" | "circle" | "underline" | "highlight";

export interface SampleRow {
  item: string;
  value: string;
  mark: PenMarkType;
  /** Exact substring in item or value to wrap with circle/underline/highlight when applicable */
  markTarget?: string;
  note?: string;
}

export interface ConstructionService {
  key:
    | "boq"
    | "quote-check"
    | "compare"
    | "materials"
    | "extra-bill"
    | "interior"
    | "vastu"
    | "elevation"
    | "contractor-quote";
  slug: string;
  name: string;
  audience: ServiceAudience;
  audienceTag: string;
  pageTitle: string;
  metaDescription: string;
  shortLine: string;
  price: number | string | null;
  delivery: string | null;
  whyPeopleAsk: string;
  whatYouGet: string[];
  whatYouSend: string[];
  goodToKnow: string[];
  sampleTitle: string;
  sampleRows: SampleRow[];
  sampleCaption: string;
  hasElevationSketch?: boolean;
  relatedSlugs: [string, string];
}

/**
 * Single source of truth for Construction Pro Services prices, delivery times, and contact details.
 * - whatsappNumber: digits with country code (e.g. "918838742062"). Leave "" to fall back to email.
 * - price: number -> "₹2,999", string -> shown as written, null -> "Ask for price"
 * - delivery: string -> shown as written, null -> "Delivery time confirmed after we see your files"
 */
export const SERVICE_CONFIG = {
  whatsappNumber: "918838742062",
  email: "support@thinktools.in",
  generalContactMessage: "Hi, I have drawings/quotes to check. Which service do I need?",
} as const;

export const CONSTRUCTION_SERVICES: ConstructionService[] = [
  {
    key: "boq",
    slug: "boq-cost-estimate",
    name: "BOQ & cost estimate from your drawings",
    audience: "homeowner",
    audienceTag: "For homeowners",
    pageTitle: "BOQ & cost estimate from your drawings | Thinktools",
    metaDescription:
      "Get an item-wise BOQ and cost estimate for your house from your floor plan: quantities, current market rates and totals in Excel and PDF.",
    shortLine:
      "An item-wise bill of quantities and cost for your house, worked out from your plan.",
    price: 2999,
    delivery: "2–3 working days after payment",
    whyPeopleAsk:
      "Most contractors quote one rate per square foot. You can't see what that rate covers, so items left out come back later as extra bills. A BOQ lists every item, so you know what your house needs before you ask for quotes.",
    whatYouGet: [
      "Item-wise BOQ from excavation to painting",
      "Quantity, unit, rate and amount for every item",
      "Current market rates (Chennai by default, or tell us your city)",
      "Total cost with a floor-wise split",
      "An Excel file you can edit, plus a PDF to share",
    ],
    whatYouSend: [
      "Floor plan (PDF, image or DWG)",
      "Elevation or section drawing, if you have one",
      "The finish level you want: basic, standard or premium",
    ],
    goodToKnow: [
      "This is an estimate from your drawings, not a contractor's quote. Final prices depend on your contractor and site.",
      "Where a drawing doesn't show something, we write down the assumption we used so you can check it.",
    ],
    sampleTitle: "BOQ, sample page",
    sampleRows: [
      { item: "Earthwork excavation for footings", value: "38 cum", mark: "none" },
      {
        item: "PCC 1:4:8 below footings",
        value: "4.2 cum",
        mark: "underline",
        markTarget: "PCC 1:4:8",
        note: "Thickness taken as 100 mm",
      },
      {
        item: "RCC M20 for footings, columns, beams and slabs",
        value: "52 cum",
        mark: "none",
      },
      { item: "Solid block masonry, 6 inch", value: "96 cum", mark: "none" },
      {
        item: "Vitrified tile flooring, 600 x 600",
        value: "1,320 sq ft",
        mark: "none",
        note: "Tile rate can be changed in Excel",
      },
    ],
    sampleCaption:
      "Sample layout. The quantities and rates in your file come from your own drawings.",
    relatedSlugs: ["material-list", "contractor-quote-check"],
  },
  {
    key: "quote-check",
    slug: "contractor-quote-check",
    name: "Contractor quote check",
    audience: "homeowner",
    audienceTag: "For homeowners",
    pageTitle: "Contractor quote check | Thinktools",
    metaDescription:
      "Send your contractor's quotation and get a written report on missing items, vague specs and rates to question before you sign.",
    shortLine:
      "We go through your contractor's quotation line by line and tell you what's missing or unclear.",
    price: 1499,
    delivery: "Within 24–48 hours after payment",
    whyPeopleAsk:
      "A low quote can leave out items like the compound wall, sump or EB connection, or say 'standard brand' without naming one. These gaps often turn into extra charges halfway through the build.",
    whatYouGet: [
      "A written report on your quotation",
      "Items that are missing or left out of scope",
      "Vague specs that need a brand, grade or size",
      "Rates that look high or low for the market",
      "Questions to ask your contractor before you sign",
    ],
    whatYouSend: [
      "Your contractor's quotation (PDF or photos)",
      "Your floor plan or built-up area",
    ],
    goodToKnow: [
      "We check the quote, not the contractor. We don't rate or recommend contractors.",
      "The report helps you ask the right questions. The decision stays with you.",
    ],
    sampleTitle: "Quote check report, sample",
    sampleRows: [
      {
        item: "Steel: 'standard brand'",
        value: "",
        mark: "circle",
        markTarget: "'standard brand'",
        note: "Brand and grade not named. Ask for Fe500D and the brand.",
      },
      {
        item: "Electrical: 'as per requirement'",
        value: "",
        mark: "circle",
        markTarget: "'as per requirement'",
        note: "Number of points not given",
      },
      {
        item: "Compound wall",
        value: "Not in quote",
        mark: "none",
        note: "Ask if it's included",
      },
      { item: "Sump and septic tank", value: "Not in quote", mark: "none" },
      {
        item: "Rate: ₹1,640 per sq ft",
        value: "",
        mark: "underline",
        markTarget: "₹1,640 per sq ft",
        note: "Built-up area or carpet area?",
      },
    ],
    sampleCaption:
      "Sample layout. Your report is written for your own quotation.",
    relatedSlugs: ["compare-contractor-quotes", "boq-cost-estimate"],
  },
  {
    key: "compare",
    slug: "compare-contractor-quotes",
    name: "Compare 2–3 contractor quotes",
    audience: "homeowner",
    audienceTag: "For homeowners",
    pageTitle: "Compare 2–3 contractor quotes | Thinktools",
    metaDescription:
      "Compare 2–3 house construction quotes on one common scope: what each contractor left out, spec differences and a plain summary.",
    shortLine:
      "Put up to three quotations on one common scope so you can compare them fairly.",
    price: 2499,
    delivery: "2 working days after payment",
    whyPeopleAsk:
      "One contractor includes the compound wall, another leaves it out. One quotes on built-up area, another on carpet area. The totals look comparable, but they aren't quoting for the same work.",
    whatYouGet: [
      "One side-by-side table of all your quotes",
      "Each quote brought to the same scope",
      "What each contractor has left out",
      "Brand and spec differences, item by item",
      "A plain summary of how the quotes compare once the scope is equal",
    ],
    whatYouSend: [
      "2 or 3 quotations (PDF or photos)",
      "Your floor plan or built-up area",
    ],
    goodToKnow: [
      "All quotes should be for the same plan. Quotes for different drawings can't be compared fairly.",
      "We compare scope and specs. Choosing the contractor is your call.",
    ],
    sampleTitle: "Quote comparison, sample",
    sampleRows: [
      {
        item: "Compound wall",
        value: "A ✓   B ✗   C ✓",
        mark: "circle",
        markTarget: "Compound wall",
        note: "B leaves it out",
      },
      {
        item: "Sump, 6,000 litres",
        value: "A ✓   B ✓   C ✗",
        mark: "none",
        note: "C excludes the sump",
      },
      { item: "Steel brand named", value: "A ✓   B ✗   C ✓", mark: "none" },
      {
        item: "Area used for the rate",
        value: "A built-up   B built-up   C carpet",
        mark: "none",
        note: "C quotes on carpet area",
      },
    ],
    sampleCaption:
      "Sample layout. Your table covers every item in your quotes.",
    relatedSlugs: ["contractor-quote-check", "boq-cost-estimate"],
  },
  {
    key: "materials",
    slug: "material-list",
    name: "Stage-wise material list",
    audience: "both",
    audienceTag: "For homeowners and contractors",
    pageTitle: "Stage-wise material list | Thinktools",
    metaDescription:
      "Stage-wise cement, steel, sand, aggregate and block quantities for your house, with when to order each lot, in an Excel file.",
    shortLine:
      "How much cement, steel, sand and blocks you need at each stage, and when to order them.",
    price: 1999,
    delivery: "2–3 working days after payment",
    whyPeopleAsk:
      "On a labour-only contract you buy the materials yourself. Without a list for each stage, it's easy to over-order, run short in the middle of a concrete pour, or lose track of what has been used.",
    whatYouGet: [
      "Quantities for each stage: foundation, columns, slabs, walls, plastering, flooring",
      "Cement bags, steel by diameter, M-sand, aggregate, blocks or bricks",
      "Tiles, paint and other finishing quantities",
      "When to order each lot",
      "An Excel file to tick off deliveries as they arrive",
    ],
    whatYouSend: [
      "Floor plan",
      "Structural drawing, if you have one",
      "Number of floors and slab type",
    ],
    goodToKnow: [
      "Without a structural drawing, steel quantities are an estimate. We mark them clearly.",
      "We show the wastage allowance we used, so you can adjust it for your site.",
    ],
    sampleTitle: "Material list, foundation stage, sample",
    sampleRows: [
      { item: "Cement, OPC 53 grade", value: "210 bags", mark: "none" },
      {
        item: "Steel, 8 mm",
        value: "0.9 t",
        mark: "underline",
        markTarget: "Steel, 8 mm",
        note: "Estimate: no structural drawing",
      },
      { item: "Steel, 12 mm", value: "1.4 t", mark: "none" },
      { item: "M-sand", value: "14 units", mark: "none" },
      {
        item: "20 mm aggregate",
        value: "11 units",
        mark: "none",
        note: "Order 2 days before the pour",
      },
    ],
    sampleCaption:
      "Sample layout. Your list follows your own plan and stages.",
    relatedSlugs: ["boq-cost-estimate", "itemised-quotation-for-contractors"],
  },
  {
    key: "extra-bill",
    slug: "extra-work-bill-check",
    name: "Extra-work bill check",
    audience: "homeowner",
    audienceTag: "For homeowners",
    pageTitle: "Extra-work bill check | Thinktools",
    metaDescription:
      "Check your contractor's extra-work bill against your agreed BOQ: items already in scope, rate differences and questions to raise.",
    shortLine:
      "Check your contractor's extra-work bill against what you already agreed to pay for.",
    price: 1499,
    delivery: "Within 24–48 hours after payment",
    whyPeopleAsk:
      "Halfway through the build, a bill for 'extra work' arrives. Some of those items may already be in your agreed scope, and some rates may differ from what was agreed.",
    whatYouGet: [
      "Each extra item checked against your agreement or BOQ",
      "Items that were already in the agreed scope",
      "Rates that differ from the agreed or market rate",
      "Questions to raise with your contractor",
    ],
    whatYouSend: [
      "Your agreement, or the BOQ or quote you agreed on",
      "The contractor's extra-work bill",
      "Photos of the work, if you have them",
    ],
    goodToKnow: [
      "We need your original agreed scope to check against. Without it, we can only compare rates with the market.",
      "We don't contact your contractor or take sides in a dispute.",
    ],
    sampleTitle: "Extra-work bill check, sample",
    sampleRows: [
      {
        item: "Sunshade concrete",
        value: "₹38,000",
        mark: "circle",
        markTarget: "Sunshade concrete",
        note: "Already in agreed BOQ, item 14",
      },
      {
        item: "Extra plastering, 640 sq ft",
        value: "₹22,400",
        mark: "none",
        note: "Billed at ₹35 per sq ft, agreed rate ₹30",
      },
      {
        item: "Overhead tank stand",
        value: "₹18,500",
        mark: "tick",
        note: "Not in agreed scope, a real extra",
      },
      {
        item: "Site cleaning",
        value: "₹6,000",
        mark: "none",
        note: "Covered under general conditions?",
      },
    ],
    sampleCaption:
      "Sample layout. Your report checks every line of your own bill.",
    relatedSlugs: ["contractor-quote-check", "boq-cost-estimate"],
  },
  {
    key: "interior",
    slug: "interior-kitchen-quote-check",
    name: "Interior & modular kitchen quote check",
    audience: "homeowner",
    audienceTag: "For homeowners",
    pageTitle: "Interior & modular kitchen quote check | Thinktools",
    metaDescription:
      "Check your interior or modular kitchen quote: board grade, hardware brands, exclusions and rates per running foot or sq ft.",
    shortLine:
      "We check your interior or kitchen quote for materials, hardware and what's left out.",
    price: 1499,
    delivery: "Within 24–48 hours after payment",
    whyPeopleAsk:
      "Two interior quotes at different rates per square foot may not cover the same work. Board grade, hardware brand and civil, plumbing or electrical changes are often unclear or left out.",
    whatYouGet: [
      "A line-by-line check of your quote",
      "Board, laminate and shutter material, and whether each is named",
      "Hardware and accessory brands",
      "Exclusions such as civil, plumbing or electrical changes",
      "A rate check per running foot or square foot",
    ],
    whatYouSend: [
      "Your interior or kitchen quotation",
      "Kitchen layout or photos of the space",
    ],
    goodToKnow: [
      "We review the quote, not the design style.",
      "We point out what to ask. We don't recommend vendors.",
    ],
    sampleTitle: "Kitchen quote check, sample",
    sampleRows: [
      {
        item: "Carcass: 'plywood'",
        value: "",
        mark: "circle",
        markTarget: "'plywood'",
        note: "Grade not named. BWP or MR?",
      },
      {
        item: "Shutters: laminate finish",
        value: "",
        mark: "none",
        note: "Brand and thickness?",
      },
      {
        item: "Hinges and drawer channels",
        value: "",
        mark: "none",
        note: "Brand not named",
      },
      { item: "Loft units", value: "Not listed", mark: "none", note: "Included?" },
      { item: "Plumbing and electrical changes", value: "Excluded", mark: "none" },
    ],
    sampleCaption:
      "Sample layout. Your report is written for your own quote.",
    relatedSlugs: ["contractor-quote-check", "extra-work-bill-check"],
  },
  {
    key: "vastu",
    slug: "vastu-check",
    name: "Vastu check of your house plan",
    audience: "homeowner",
    audienceTag: "For homeowners",
    pageTitle: "Vastu check of your house plan | Thinktools",
    metaDescription:
      "Room-by-room Vastu review of your house plan: entrance, kitchen, pooja room, bedrooms, sump and tanks, with simple layout changes.",
    shortLine:
      "A room-by-room Vastu review of your plan, with simple layout changes where needed.",
    price: 1499,
    delivery: "Within 24–48 hours after payment",
    whyPeopleAsk:
      "Many families want their plan checked for Vastu. Changes are easiest before the plan is approved and construction starts.",
    whatYouGet: [
      "A direction-wise review of the entrance, kitchen, pooja room, bedrooms, toilets and staircase",
      "Placement check for the sump, overhead tank and septic tank",
      "Simple layout changes where a room doesn't follow Vastu",
      "Your plan marked up with notes",
    ],
    whatYouSend: [
      "Floor plan with the north direction marked",
      "Plot facing: east, west, north or south",
    ],
    goodToKnow: [
      "We follow traditional Vastu guidelines and make no claims about outcomes.",
      "Confirm any layout change with your engineer or architect before construction.",
    ],
    sampleTitle: "Vastu review, sample",
    sampleRows: [
      { item: "Main entrance: north-east", value: "", mark: "tick" },
      { item: "Kitchen: south-east", value: "", mark: "tick" },
      {
        item: "Pooja room: south-west",
        value: "",
        mark: "circle",
        markTarget: "south-west",
        note: "North-east is preferred",
      },
      {
        item: "Sump: south-west",
        value: "",
        mark: "circle",
        markTarget: "south-west",
        note: "Move toward the north-east if possible",
      },
      { item: "Staircase: south", value: "", mark: "tick" },
    ],
    sampleCaption:
      "Sample layout. Your review covers every room in your plan.",
    relatedSlugs: ["3d-elevation-concepts", "boq-cost-estimate"],
  },
  {
    key: "elevation",
    slug: "3d-elevation-concepts",
    name: "3D front elevation concepts",
    audience: "homeowner",
    audienceTag: "For homeowners",
    pageTitle: "3D front elevation concepts | Thinktools",
    metaDescription:
      "2–3 colour 3D front elevation concepts for your house, based on your plan, with colour and material notes for each concept.",
    shortLine:
      "See how the front of your house could look, with 2–3 colour design concepts.",
    price: 2999,
    delivery: "3–5 working days after payment",
    whyPeopleAsk:
      "It's hard to picture the finished house from a 2D plan. The front design often gets decided late, or copied from a photo that doesn't fit your plan.",
    whatYouGet: [
      "2–3 front elevation concepts in colour",
      "Colour and material notes for each concept",
      "Doors, windows and floor heights kept to your plan",
    ],
    whatYouSend: [
      "Floor plan and elevation drawing, or a photo of the site",
      "Plot facing",
      "Photos of fronts you like, if you have any",
    ],
    goodToKnow: [
      "These are concept images to help you decide, not construction drawings.",
      "Your engineer or architect prepares the final working drawings.",
    ],
    sampleTitle: "Elevation concepts, sample brief",
    hasElevationSketch: true,
    sampleRows: [
      {
        item: "Concept A: flat roof, grey cladding, wooden slats",
        value: "",
        mark: "none",
      },
      {
        item: "Concept B: sloped roof over the staircase, white and sand tones",
        value: "",
        mark: "none",
      },
      {
        item: "Concept C: Chettinad-style arches, red oxide accents",
        value: "",
        mark: "none",
      },
    ],
    sampleCaption:
      "Your concepts come as colour images of your own house front.",
    relatedSlugs: ["vastu-check", "boq-cost-estimate"],
  },
  {
    key: "contractor-quote",
    slug: "itemised-quotation-for-contractors",
    name: "Client-ready itemised quotation",
    audience: "contractor",
    audienceTag: "For contractors",
    pageTitle: "Client-ready itemised quotation | Thinktools",
    metaDescription:
      "For contractors: turn your client's drawings into an itemised quotation with BOQ, specs, exclusions and payment stages under your name.",
    shortLine:
      "Turn your client's drawings into a detailed, itemised quotation under your company name.",
    price: 2499,
    delivery: "2–3 working days after payment",
    whyPeopleAsk:
      "Clients trust an itemised quote more than a single rate per square foot. Preparing one means hours of measuring drawings and typing it all up.",
    whatYouGet: [
      "An itemised quotation with BOQ quantities",
      "Specs and brands for each item",
      "A clear list of what's included and excluded",
      "A stage-wise payment schedule",
      "Your logo, terms and validity period",
      "An editable Excel file and a PDF to send your client",
    ],
    whatYouSend: [
      "Your client's drawings",
      "Your rates, or the finish level to price at",
      "Your logo and standard terms",
    ],
    goodToKnow: [
      "We use your rates where you give them. Otherwise we price at current market rates and say so in the file.",
      "You stay responsible for the final price you quote to your client.",
    ],
    sampleTitle: "Itemised quotation, sample page",
    sampleRows: [
      {
        item: "Item 3: RCC M20 for columns and beams",
        value: "21 cum",
        mark: "none",
        note: "Your rate applied",
      },
      {
        item: "Item 4: Steel Fe500D, brand as approved by client",
        value: "2.6 t",
        mark: "none",
      },
      {
        item: "Exclusions: compound wall, borewell, EB deposit",
        value: "",
        mark: "underline",
        markTarget: "Exclusions",
      },
      { item: "Stage 3 payment: first floor roof slab", value: "15%", mark: "none" },
      { item: "Quote valid for 30 days", value: "", mark: "none" },
    ],
    sampleCaption:
      "Sample layout. Your quotation carries your name, rates and terms.",
    relatedSlugs: ["material-list", "boq-cost-estimate"],
  },
];

export function formatServicePrice(price: number | string | null): string {
  if (typeof price === "number") {
    return `₹${price.toLocaleString("en-IN")}`;
  }
  if (typeof price === "string" && price.trim()) {
    return price;
  }
  return "Ask for price";
}

export function formatServiceDelivery(delivery: string | null): string {
  if (typeof delivery === "string" && delivery.trim()) {
    return delivery;
  }
  return "Delivery time confirmed after we see your files";
}

export function getServiceBySlug(slug: string): ConstructionService | undefined {
  return CONSTRUCTION_SERVICES.find((s) => s.slug === slug);
}

export function buildServiceRequestLink(serviceName?: string): {
  href: string;
  mode: "whatsapp" | "email";
  helperText: string;
} {
  const message = serviceName
    ? `Hi, I'd like the "${serviceName}" service. I'm sending my files.`
    : SERVICE_CONFIG.generalContactMessage;
  const cleanNumber = SERVICE_CONFIG.whatsappNumber.replace(/\D/g, "");

  if (cleanNumber) {
    return {
      href: `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`,
      mode: "whatsapp",
      helperText: "Opens WhatsApp",
    };
  }

  const subject = serviceName
    ? `Request: ${serviceName}`
    : "Request: Construction Pro Services";
  return {
    href: `mailto:${SERVICE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    mode: "email",
    helperText: "Opens your email app",
  };
}
