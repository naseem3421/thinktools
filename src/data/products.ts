export interface SheetItem {
  number: number;
  name: string;
  category: string;
  part: string;
  description: string;
  userEnters: string;
  userGets: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  badgeTitle: string;
  subtitle: string;
  packageStats: {
    workbooksCount: number;
    tabsCount: number;
    pdfGuidesCount: number;
    bonusesCount: number;
    combinedGuidePages: number;
    versionDate: string;
  };
  workbooksIncluded: {
    filename: string;
    title: string;
    useCase: string;
    description: string;
  }[];
  category: "construction" | "nutrition" | "business" | "productivity";
  categoryLabel: string;
  price: number;
  originalPrice: number;
  currency: string;
  currencySymbol: string;
  badge?: string;
  unitsSupported: string[];
  compatibility: string[];
  summary: string;
  targetAudience: {
    title: string;
    situation: string;
    primaryUse: string;
    description: string;
  }[];
  buyerJourney: {
    step: number;
    name: string;
    action: string;
    tabs: string;
    docs: string;
  }[];
  workbookSheets: SheetItem[];
  implementationKit: {
    title: string;
    type: "plan" | "worksheet" | "checklist" | "exercise";
    description: string;
    pagesOrCount?: string;
  }[];
  toolsIncluded: {
    title: string;
    type: "template" | "script" | "tracker" | "cheat_sheet";
    description: string;
  }[];
  includedBonuses: {
    number: number;
    title: string;
    fearSolved: string;
    description: string;
    format: string;
    pages: number;
  }[];
  requirements: string[];
  disclaimer: string;
  whatItDoesNotDo: string[];
  listingTags: string[];
  orderBump: {
    id: string;
    title: string;
    description: string;
    price: number;
    originalPrice: number;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  folderStructure?: {
    folder: string;
    path: string;
    files: string[];
    format: string;
    mainUse: string;
  }[];
  mainGuideModules?: {
    moduleNumber: number;
    title: string;
    purpose: string;
    time: string;
    output: string;
  }[];
  buyerRecommendedOrder?: {
    stepNumber: number;
    action: string;
    details: string;
    fileOrGuide: string;
  }[];
  workbookLinkingFlow?: {
    from: string;
    to: string;
    description: string;
  }[];
  benchmarkFigures?: {
    measure: string;
    exampleValue: string;
    context: string;
  }[];
  realSituations?: {
    id: string;
    situation: string;
    category: "cost" | "contractor" | "materials" | "bills" | "stages";
    whereToGo: string;
    tabs: string[];
    docs: string[];
    reason: string;
  }[];
  exercisesDetailed?: {
    exerciseNumber: number;
    title: string;
    skillPracticed: string;
    answerGiven: string;
  }[];
  glossary?: {
    term: string;
    meaning: string;
  }[];
  sellerChecklist?: {
    id: number;
    item: string;
    status: "Pending" | "Completed";
    notes: string;
  }[];
}

export const PRODUCTS: Record<string, Product> = {
  "construction-calculator-pro": {
    id: "prod_const_india_01",
    slug: "construction-calculator-pro",
    title: "CONSTRUCTION CALCULATOR PRO – INDIA",
    badgeTitle: "Excel Construction Quantity, Cost & Project Control Engine",
    subtitle: "Plan, price and pay for your house build or flat renovation across India with precision.",
    packageStats: {
      workbooksCount: 3,
      tabsCount: 40,
      pdfGuidesCount: 13,
      bonusesCount: 7,
      combinedGuidePages: 43,
      versionDate: "27 November 2026 Package"
    },
    workbooksIncluded: [
      {
        filename: "Construction_Calculator_Pro_INDIA_v2.xlsx",
        title: "Blank Project Calculator Engine",
        useCase: "For your own project",
        description: "Rates start blank so costs reflect your real local prices. Enter rooms, dimensions, and local supplier rates to generate your automated estimate, purchase order list, and bill-checking ledger."
      },
      {
        filename: "Construction_Calculator_Pro_EXAMPLE_filled.xlsx",
        title: "Complete 1,500 sq ft 3-BHK House Build (Chennai)",
        useCase: "Learn from Example",
        description: "A 30 × 50 ft, 1,500 sq ft 3-bedroom independent house fully filled with sample calculations, placeholder rates, contractor bids, sample bills, stage payments, and task trackers."
      },
      {
        filename: "Construction_Calculator_Pro_EXAMPLE_renovation.xlsx",
        title: "1,000 sq ft Apartment Flat Renovation",
        useCase: "For kitchen, bathroom & room upgrades",
        description: "A complete non-structural renovation model covering kitchen, bathroom, and bedroom upgrades in a 1,000 sq ft flat with room areas, paint, tiles, electrical points, and fixtures."
      }
    ],
    category: "construction",
    categoryLabel: "Construction & Engineering",
    price: 299,
    originalPrice: 999,
    currency: "INR",
    currencySymbol: "₹",
    badge: "53 Connected Sheets · 5-Min Demo · 2 Finished Examples · 13 PDF Guides · 7 Bonuses",
    unitsSupported: [
      "Feet & Inches (Indian Construction Practice)",
      "Metres & Millimetres (Metric Units)"
    ],
    compatibility: [
      "Microsoft Excel 2016 or later (Windows & Mac)",
      "Engineered specifically for native Microsoft Excel calculation and formatting",
      "Dual Units: Toggle Feet/Inches or Metres with automatic conversions",
      "Instant Digital Download • One-Time Payment"
    ],
    summary:
      "Construction Calculator Pro is one Excel workbook (53 tabs) that takes your room sizes and local rates and gives you a full cost estimate, a material buying list, a stage-wise budget, a payment and cash-flow plan, a schedule, and a client-ready report. Includes 4 starter plans (2BHK, 3BHK, Villa, Renovation) for an instant estimate, beginner/pro mode, yellow input cells with locked green formula cells, and an Additional Works tab for sump, septic, compound wall, and gates.",
    targetAudience: [
      {
        title: "Homeowner Building a House",
        situation: "Hiring a turnkey or item-rate contractor and wants to verify the true cost, track cash flow, and avoid overpaying.",
        primaryUse: "Quick Start, Starter Plans, Cost Estimate, Additional Works, Bill Check, Payments, Snag List",
        description: "Verify material requirements before signing contracts and cross-check contractor claims so you never pay ahead of work."
      },
      {
        title: "Owner-Builder / Direct Site Manager",
        situation: "Managing labour piece-rates and procuring cement, steel, sand, and bricks directly.",
        primaryUse: "Calculators, Additional Works, Order List, Cash Flow, Material Quality Checks, Task Tracker",
        description: "Know exactly how much cement and steel to order with wastage margins, when to place orders, and how to verify truck deliveries on site."
      },
      {
        title: "Home Renovator",
        situation: "Kitchen, bathroom, tiling, or room remodel with no structural RCC changes.",
        primaryUse: "Renovation Starter Plan, Renovation Example (.xlsx), Room Area, Paint & Tiles, Services",
        description: "Calculate wall tile boxes, waterproofing litres, plastering bags, and electrical point costs for flats and apartments without paying for structural calculators."
      },
      {
        title: "Small Civil Contractor & Engineer",
        situation: "Pricing construction jobs for clients and managing up to 5 concurrent sites.",
        primaryUse: "Calculators, What-If, Material Compare, Client Report & Quotation (A4), Projects Tracker, Bids",
        description: "Generate professional client BOQ proposals and one-page A4 Client Reports with your business name, logo box, and GST number in minutes."
      }
    ],
    buyerJourney: [
      {
        step: 1,
        name: "Start",
        action: "Answer six simple questions; pick Beginner/Pro mode, starter plan, and choose Feet or Metres",
        tabs: "Start Here (1), Quick Start (2), Setup (3), Starter Plans (4)",
        docs: "Start Here PDF (2 pages), Main Guide Module 1"
      },
      {
        step: 2,
        name: "Measure",
        action: "Pre-fill or customize rooms, walls, openings, concrete, steel, additional works, and services",
        tabs: "Room Area to Services & Additional Works (tabs 5 to 18)",
        docs: "Modules 2 & 3, Worksheets A to C, Site Cheat Sheet"
      },
      {
        step: 3,
        name: "Price",
        action: "Pick 9-city sample rates or enter local supplier quotes with 90-day staleness warning",
        tabs: "Rates, Rate Sets, Rate Quotes, Rate Library",
        docs: "Module 4, Worksheet D, Template 1, Script 1, Brand Sheet"
      },
      {
        step: 4,
        name: "Check & Simulate",
        action: "Review estimate, 9-stage budget, Cash Flow forecast, What-If simulation, and Material Compare",
        tabs: "Cost Estimate, Stage Budget, Cash Flow, What-If, Material Compare, Dashboard",
        docs: "Module 5, Action Plan Week 3"
      },
      {
        step: 5,
        name: "Control & Report",
        action: "Generate Order List, Client Report, Quotation, audit contractor bills, and record payments",
        tabs: "Order List, Client Report, Quotation, Bill Check, Payments",
        docs: "Modules 6–8, Checklists, 7 Bonuses, Snag List"
      }
    ],
    workbookSheets: [
      {
            "number": 1,
            "name": "Home",
            "category": "Guided Start",
            "part": "Part 1 · Guided Start",
            "description": "Main project hub displaying Estimated Total, Headroom vs. Target budget, and quick links to every section.",
            "userEnters": "Nothing (auto-reads project totals and target budget)",
            "userGets": "Instant project overview and one-click navigation across all 53 tabs"
      },
      {
            "number": 2,
            "name": "Start Here",
            "category": "Guided Start",
            "part": "Part 1 · Guided Start",
            "description": "Interactive map of all 53 tabs in colour-coded groups, live status ticks, and Beginner / Pro mode switcher.",
            "userEnters": "Pick Beginner Mode (shows how-to panels) or Pro Mode (clean screen)",
            "userGets": "Live progress roadmap, colour-coded tab index, and active tab checklist"
      },
      {
            "number": 3,
            "name": "Quick Start",
            "category": "Guided Start",
            "part": "Part 1 · Guided Start",
            "description": "Answer six simple questions to initialize the entire project and view live cost and quantity totals in minutes.",
            "userEnters": "Project name, client, built-up area, budget, city, and units (Feet or Metres)",
            "userGets": "Whole workbook populated with instant starting estimate and recommended tab order"
      },
      {
            "number": 4,
            "name": "Quick Estimate",
            "category": "Guided Start",
            "part": "Part 1 · Guided Start",
            "description": "One-minute rough budget and material list (cement, steel, bricks, sand) based on built-up area thumb rules.",
            "userEnters": "Built-up area (sq ft or sq m) and finish level (Basic, Standard, Premium)",
            "userGets": "Instant thumb-rule material quantities and rough budget comparison range"
      },
      {
            "number": 5,
            "name": "Mini BOQ",
            "category": "Guided Start",
            "part": "Part 1 · Guided Start",
            "description": "Compact 1-page Bill of Quantities summarizing major construction stages and thumb-rule quantities for fast checks.",
            "userEnters": "Built-up area, number of floors, and finish tier",
            "userGets": "Quick stage-wise Mini BOQ summary before full room-by-room measurement"
      },
      {
            "number": 6,
            "name": "Setup",
            "category": "Guided Start",
            "part": "Part 1 · Guided Start",
            "description": "Project parameters, unit conversion engine, contingency %, and company details for client reports.",
            "userEnters": "Company name, phone, GST number, contingency % (10% default)",
            "userGets": "Business details populate Client Report and Quotation automatically"
      },
      {
            "number": 7,
            "name": "Rates",
            "category": "Rates & Setup",
            "part": "Part 2 · Rates & Setup",
            "description": "Central material and labour price list (cement, steel, sand, bricks, tiles, wages) with 90-day staleness warning.",
            "userEnters": "Local city rates or choose pre-filled sample city rates",
            "userGets": "Single rate change updates all 53 sheets, BOQ, and Cash Flow automatically"
      },
      {
            "number": 8,
            "name": "Rate Sets",
            "category": "Rates & Setup",
            "part": "Part 2 · Rates & Setup",
            "description": "Pre-built city rate presets (Chennai, Bengaluru, Mumbai, Delhi, Hyderabad, Pune, etc.) for instant loading.",
            "userEnters": "Select active city preset or custom tier",
            "userGets": "Populates realistic local baseline rates across the workbook"
      },
      {
            "number": 9,
            "name": "Rate Library",
            "category": "Rates & Setup",
            "part": "Part 2 · Rates & Setup",
            "description": "Historical database of material and labour quotes across different suppliers and cities for future reference.",
            "userEnters": "Material item, unit, city, supplier name, quoted rate, and date",
            "userGets": "Searchable reference library of past quotes for future projects"
      },
      {
            "number": 10,
            "name": "Rate Quotes",
            "category": "Rates & Setup",
            "part": "Part 2 · Rates & Setup",
            "description": "Side-by-side supplier quote log to compare dealer rates for cement, steel, blocks, and aggregates.",
            "userEnters": "Supplier quotes, GST %, delivery charges, and credit terms",
            "userGets": "Highlights lowest landed supplier rate per material"
      },
      {
            "number": 11,
            "name": "Room Area",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Calculates carpet area, built-up area, and room-by-room dimensions for up to 12 rooms.",
            "userEnters": "Room name, length, width, count (pre-filled from starter plan)",
            "userGets": "Carpet area per room (sq ft & sq m), total floor area, and room proportions"
      },
      {
            "number": 12,
            "name": "Earthwork",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Excavation volumes for foundation footings, trenches, anti-termite area, and surplus soil cart-away.",
            "userEnters": "Length, width, depth, count of pits/trenches, and safety allowance",
            "userGets": "Total volume to dig (cu.ft / cu.m) and excavation labour cost"
      },
      {
            "number": 13,
            "name": "Foundation & Plinth",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Detailed substructure takeoff for PCC bed, isolated footings, plinth beams, and backfilling.",
            "userEnters": "Footing sizes, PCC thickness, plinth beam dimensions, and mix grade",
            "userGets": "Substructure concrete, steel, formwork, and backfilling quantities"
      },
      {
            "number": 14,
            "name": "Concrete",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Footings, plinth beams, columns, lintels, and roof slabs concrete volume with nominal mix ratios (M15, M20, M25).",
            "userEnters": "Member dimensions and mix ratio from drawings (M15, M20, or M25)",
            "userGets": "Wet & dry concrete volume, cement bags, sand, aggregate, and concrete cost"
      },
      {
            "number": 15,
            "name": "Formwork",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Shuttering and centering area calculations for footings, columns, beams, and slabs.",
            "userEnters": "Concrete member dimensions and shuttering rate per sq ft",
            "userGets": "Total formwork area (sq ft / sq m) and shuttering labour/hire cost"
      },
      {
            "number": 16,
            "name": "Steel",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Rebar weight breakdown by bar diameter (8mm, 10mm, 12mm, 16mm, 20mm) and binding wire.",
            "userEnters": "Bar lengths, counts per member (or kg/sq.ft thumb rule), and scrap %",
            "userGets": "Total steel tonnage (MT / kg), binding wire kg, and steel cost"
      },
      {
            "number": 17,
            "name": "Bricks & Blocks",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "External 9-inch and internal 4.5-inch wall masonry quantities; supports red bricks and AAC blocks with breakage margins.",
            "userEnters": "Wall length, height, thickness, and standard brick or AAC block sizes",
            "userGets": "Total brick / AAC block count, mortar cement bags, and masonry labour"
      },
      {
            "number": 18,
            "name": "Plaster",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Internal wall, ceiling, and external plastering volume using net areas linked automatically from walls and openings.",
            "userEnters": "Plaster thickness (12mm/15mm/20mm), cement-sand ratio, and wastage %",
            "userGets": "Cement bags, sand volume, material cost, and plastering labour"
      },
      {
            "number": 19,
            "name": "Doors & Windows",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Schedule of main doors, bedroom frames, UPVC/aluminium windows, ventilators, and hardware.",
            "userEnters": "Opening sizes, counts, frame wood/UPVC type, and hardware allowance",
            "userGets": "Total joinery cost, opening deduction areas, and shutter/frame count"
      },
      {
            "number": 20,
            "name": "Services",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Plumbing piping runs, sanitary fixtures, electrical conduits, switches, DB boxes, and wiring points.",
            "userEnters": "Number of bathrooms, kitchen points, rooms, and fixture quality level",
            "userGets": "Plumbing & electrical material + labour cost breakdown"
      },
      {
            "number": 21,
            "name": "Paint & Tiles",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Net interior wall areas with doors/windows deducted; calculates primer, putty, paint litres, and tile boxes.",
            "userEnters": "Wall heights, openings per room, tile sizes, and paint coverage",
            "userGets": "Net wall area, primer & paint litres, tile box counts, and finishing costs"
      },
      {
            "number": 22,
            "name": "Finishes & Fittings",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Granite countertops, staircase railings, bathroom accessories, mirrors, and hardware fittings.",
            "userEnters": "Countertop length, railing running feet, and fitting counts",
            "userGets": "Itemized finishing & hardware budget rolled into project cost"
      },
      {
            "number": 23,
            "name": "Exterior & Roof",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Outside building perimeter, exterior weather-proof paint coverage, and flat terrace waterproofing area.",
            "userEnters": "Outside wall length, height, openings, and flat roof dimensions",
            "userGets": "Exterior paint litres, painting labour, and terrace waterproofing cost"
      },
      {
            "number": 24,
            "name": "More Work Items",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Custom scope worksheet for miscellaneous civil, fabrication, false ceiling, and elevation items.",
            "userEnters": "Item description, unit, quantity, and unit rate",
            "userGets": "Custom work totals linked automatically into BOQ and Cost Estimate"
      },
      {
            "number": 25,
            "name": "Additional Works",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Calculates underground sump, septic tank, compound wall, main gate, rainwater pit, and borewell.",
            "userEnters": "Tick items needed and enter sump litres, compound wall length, and gate budget",
            "userGets": "Full cost of site extras often left out of contractor per-sq-ft quotes"
      },
      {
            "number": 26,
            "name": "Site Services Extras",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Temporary site shed, water/power connection, scaffolding, debris cartage, and EB/water deposit allowances.",
            "userEnters": "Estimated connection fees, temporary power/water, and site cleanup allowances",
            "userGets": "Prevents overlooked site setup and utility charges from surprising your budget"
      },
      {
            "number": 27,
            "name": "Material Compare",
            "category": "Measure & Quantify",
            "part": "Part 3 · Measure & Quantify",
            "description": "Side-by-side comparison of Red Bricks vs AAC Blocks, River Sand vs M-Sand, and tile/finish alternatives.",
            "userEnters": "Local rates for alternative materials and wall/floor areas",
            "userGets": "Clear cost and quantity difference between material choices"
      },
      {
            "number": 28,
            "name": "Cost Estimate",
            "category": "Budget & Costing",
            "part": "Part 4 · Budget & Costing",
            "description": "Master summary combining structural, masonry, finishing, services, and extra works into one total.",
            "userEnters": "Nothing (auto-summarizes all measurement tabs) plus optional contingency %",
            "userGets": "Complete cost per sq ft, material vs labour split, and grand total"
      },
      {
            "number": 29,
            "name": "My Extra Works",
            "category": "Budget & Costing",
            "part": "Part 4 · Budget & Costing",
            "description": "Log and verify mid-construction scope changes, owner upgrades, and contractor variation claims.",
            "userEnters": "Change description, agreed rate, quantity, and approval status",
            "userGets": "Running variation total separate from your base contract"
      },
      {
            "number": 30,
            "name": "Project Costs",
            "category": "Budget & Costing",
            "part": "Part 4 · Budget & Costing",
            "description": "Roll-up ledger of planned budget vs committed contracts, material bills, and unallocated reserve.",
            "userEnters": "Committed amounts and approved variations",
            "userGets": "Real-time committed vs remaining budget visibility"
      },
      {
            "number": 31,
            "name": "Room Costs",
            "category": "Budget & Costing",
            "part": "Part 4 · Budget & Costing",
            "description": "Allocates flooring, painting, electrical, plumbing, and finishing costs room-by-room.",
            "userEnters": "Nothing (auto-reads from Room Area, Paint & Tiles, and Services)",
            "userGets": "Per-room cost breakdown for kitchen, bedrooms, living room, and baths"
      },
      {
            "number": 32,
            "name": "Stage Budget",
            "category": "Budget & Costing",
            "part": "Part 4 · Budget & Costing",
            "description": "Breaks the total budget into Foundation, Plinth, Superstructure, Brick/Plaster, and Finishing stages.",
            "userEnters": "Nothing (auto-grouped) or adjust stage % allocations",
            "userGets": "Stage-by-stage target spend for milestone planning"
      },
      {
            "number": 33,
            "name": "What If",
            "category": "Budget & Costing",
            "part": "Part 4 · Budget & Costing",
            "description": "Interactive scenario simulator showing cost impact of finish upgrades or steel/cement rate swings.",
            "userEnters": "Test +/- % price changes or finish tier switches",
            "userGets": "Instant best-case, base-case, and high-case budget totals"
      },
      {
            "number": 34,
            "name": "Cash Flow",
            "category": "Budget & Costing",
            "part": "Part 4 · Budget & Costing",
            "description": "Month-by-month fund requirement forecast aligned with your construction timeline.",
            "userEnters": "Construction duration in months and milestone percentages",
            "userGets": "Monthly cash-needed chart to plan bank loan tranches or savings"
      },
      {
            "number": 35,
            "name": "Order List",
            "category": "Site Tracking",
            "part": "Part 5 · Site Tracking",
            "description": "Consolidates total cement, steel, sand, bricks, and tiles into a single procurement schedule.",
            "userEnters": "Minimum reorder buffers and vendor lead times",
            "userGets": "Consolidated material quantities and when to order each lot"
      },
      {
            "number": 36,
            "name": "Material Received",
            "category": "Site Tracking",
            "part": "Part 5 · Site Tracking",
            "description": "Site delivery log tracking ordered vs received vs pending material quantities and challan numbers.",
            "userEnters": "Challan date, supplier, material item, quantity received, and invoice amount",
            "userGets": "Live stock received vs BOQ requirement to catch shortages early"
      },
      {
            "number": 37,
            "name": "Stage Checklist",
            "category": "Site Tracking",
            "part": "Part 5 · Site Tracking",
            "description": "Plain-English quality checks before concrete pours, masonry, waterproofing, and plastering.",
            "userEnters": "Mark checks OK / Needs Fixing / Pending at each stage",
            "userGets": "Structured site inspection record before releasing stage payments"
      },
      {
            "number": 38,
            "name": "Task Tracker",
            "category": "Site Tracking",
            "part": "Part 5 · Site Tracking",
            "description": "Action item tracker for owner decisions, material approvals, and contractor follow-ups.",
            "userEnters": "Task name, owner, due date, and status",
            "userGets": "Filtered open-task list so critical site decisions aren't delayed"
      },
      {
            "number": 39,
            "name": "Timeline",
            "category": "Site Tracking",
            "part": "Part 5 · Site Tracking",
            "description": "Construction phase schedule monitoring planned start/end dates and actual milestone progress.",
            "userEnters": "Phase dates and completion percentage",
            "userGets": "Phase duration, progress status, and days remaining before handover"
      },
      {
            "number": 40,
            "name": "Permits",
            "category": "Site Tracking",
            "part": "Part 5 · Site Tracking",
            "description": "Checklist for municipal plan approval, soil test, EB meter, water/sewerage, and completion papers.",
            "userEnters": "Application dates, fees paid, and approval status",
            "userGets": "Complete compliance status tracker across authorities"
      },
      {
            "number": 41,
            "name": "Payments",
            "category": "Site Tracking",
            "part": "Part 5 · Site Tracking",
            "description": "Milestone payment tracker logging disbursements, contractor running balances, and retention money.",
            "userEnters": "Payment amount, date, milestone, and payment mode",
            "userGets": "Total paid to date, outstanding contractor balance, and remaining funds"
      },
      {
            "number": 42,
            "name": "Projects",
            "category": "Site Tracking",
            "part": "Part 5 · Site Tracking",
            "description": "Multi-site summary index for contractors or owners tracking more than one plot or phase.",
            "userEnters": "Project name, client, location, status, and contract value",
            "userGets": "Portfolio-level view of active and completed jobs"
      },
      {
            "number": 43,
            "name": "Bids",
            "category": "Site Tracking",
            "part": "Part 5 · Site Tracking",
            "description": "Contractor quotation comparison matrix analyzing up to 3 competitive bids side-by-side.",
            "userEnters": "Line-item quotations and exclusions from up to 3 contractors",
            "userGets": "Normalizes scope differences and highlights the lowest fair bidder"
      },
      {
            "number": 44,
            "name": "Bill Check",
            "category": "Site Tracking",
            "part": "Part 5 · Site Tracking",
            "description": "Verifies contractor Running Account (RA) bills against measured site quantities and agreed rates.",
            "userEnters": "Billed quantity, billed rate, and measured quantity",
            "userGets": "Flags overbilling, rate mismatches, and duplicate extra claims"
      },
      {
            "number": 45,
            "name": "Contacts & Vendors",
            "category": "Site Tracking",
            "part": "Part 5 · Site Tracking",
            "description": "Central directory of contractors, masons, material suppliers, engineers, and site contacts.",
            "userEnters": "Vendor/contractor name, trade, phone number, and GST/notes",
            "userGets": "Organized project contact list ready for daily site coordination"
      },
      {
            "number": 46,
            "name": "BOQ Summary",
            "category": "Reports & Summary",
            "part": "Part 6 · Reports & Summary",
            "description": "Clean section-by-section Bill of Quantities abstract rolling up quantities, rates, and totals.",
            "userEnters": "Nothing (auto-reads all measurement and costing tabs)",
            "userGets": "Structured BOQ Summary ready for tendering or bank submission"
      },
      {
            "number": 47,
            "name": "Contractor Quote",
            "category": "Reports & Summary",
            "part": "Part 6 · Reports & Summary",
            "description": "Contractor-facing quotation builder with scope inclusions, exclusions, terms, and payment stages.",
            "userEnters": "Client name, margin %, validity days, and standard terms",
            "userGets": "Client-ready itemised quotation formatted under your company name"
      },
      {
            "number": 48,
            "name": "Quotation",
            "category": "Reports & Summary",
            "part": "Part 6 · Reports & Summary",
            "description": "Clean, print-ready Bill of Quantities (BOQ) with business name, contact, GST number, and logo box.",
            "userEnters": "Business details entered once on Setup",
            "userGets": "Professional quotation ready to print or save as PDF for clients"
      },
      {
            "number": 49,
            "name": "Client Report",
            "category": "Reports & Summary",
            "part": "Part 6 · Reports & Summary",
            "description": "Executive 1-page homeowner/client summary showing total budget, key quantities, and stage milestones.",
            "userEnters": "Nothing (auto-generated from project tabs)",
            "userGets": "Clean printable PDF summary for family review or bank loan files"
      },
      {
            "number": 50,
            "name": "Dashboard",
            "category": "Reports & Summary",
            "part": "Part 6 · Reports & Summary",
            "description": "Visual KPI dashboard with cost breakdown charts, material vs labour split, and stage progress.",
            "userEnters": "Nothing (live-linked to all 53 sheets)",
            "userGets": "At-a-glance project health and budget charts"
      },
      {
            "number": 51,
            "name": "Assumptions",
            "category": "Reports & Summary",
            "part": "Part 6 · Reports & Summary",
            "description": "Transparent reference sheet listing concrete mix factors, wastage %, steel ratios, and thumb rules used.",
            "userEnters": "Optionally adjust default engineering factors or wastage %",
            "userGets": "Full clarity on every calculation assumption inside the workbook"
      },
      {
            "number": 52,
            "name": "Terms & Disclaimer",
            "category": "Reports & Summary",
            "part": "Part 6 · Reports & Summary",
            "description": "Standard quotation terms, payment schedule conditions, and structural engineer consultation note.",
            "userEnters": "Customize quotation terms and validity period if needed",
            "userGets": "Ready-to-print terms block for client proposals"
      },
      {
            "number": 53,
            "name": "Starter Plans",
            "category": "Reports & Summary",
            "part": "Part 6 · Reports & Summary",
            "description": "Pre-filled 2BHK, 3BHK, Duplex Villa, and Renovation templates to load a working estimate in seconds.",
            "userEnters": "Pick one of the 4 starter plans and enter your built-up area",
            "userGets": "Instant realistic quantities and budget without starting from blank"
      }
    ],
    implementationKit: [
      {
        title: "Action Plan: Four Weeks to a Signed Estimate",
        type: "plan",
        description: "Week-by-week execution plan breaking down target setting (Week 1), measuring (Week 2), pricing (Week 3), and stage budgeting with contractor terms (Week 4)."
      },
      {
        title: "Worksheet A: Room Measurement Log",
        type: "worksheet",
        description: "Printable dual-reading capture sheet (taking two independent measurements before typing into the workbook)."
      },
      {
        title: "Worksheet B: Outside Walls & Roof Area",
        type: "worksheet",
        description: "Printable worksheet for recording building perimeter, heights, deductions, and flat terrace dimensions on site."
      },
      {
        title: "Worksheet C: Paint Calculation by Hand",
        type: "worksheet",
        description: "Worked step-by-step verification sheet to understand wall deductions and primer coverage before buying paint."
      },
      {
        title: "Worksheet D: Quote Comparison Ledger",
        type: "worksheet",
        description: "Standardized table comparing two suppliers on identical unit definitions and on-site delivery terms."
      },
      {
        title: "Worksheet E: Contractor Bill Check Log",
        type: "worksheet",
        description: "Site sheet to record contractor invoice claims against your calculated quantities before releasing payment."
      },
      {
        title: "Worksheet F: Payment Balance & Forecast",
        type: "worksheet",
        description: "Calculation form to work out revised budget forecasts after change orders and verify the true balance to pay."
      },
      {
        title: "Pre-Build & Sanction Checklist",
        type: "checklist",
        description: "Essential prerequisites before starting: written budget, units chosen, rates entered, assumptions reviewed, approvals checked, and written contract signed."
      },
      {
        title: "9-Stage Quality Verification Checklist",
        type: "checklist",
        description: "Stage-by-stage inspections from foundation, structure, masonry, roof waterproofing ponding tests, through flooring and painting."
      },
      {
        title: "Pre-Payment Milestone Checklist",
        type: "checklist",
        description: "5-point verification protocol before making any payment: stage checks done, quantities audited, change orders in writing, payment logged, receipt kept."
      },
      {
        title: "Pre-Handover & Completion Checklist",
        type: "checklist",
        description: "Final walkthrough inspection, completion certificates, warranties collection, and retention release protocol."
      },
      {
        title: "5 Practical Hands-on Exercises (with Answers)",
        type: "exercise",
        description: "Practice measuring rooms, calculating paint, comparing delivery quotes (e.g. how ₹5 delivery changes the cheaper supplier), and spotting a 13.6% overclaim on a contractor bill."
      }
    ],
    toolsIncluded: [
      {
        title: "Template 1: Formal Rate Request Message",
        type: "template",
        description: "Structured request message asking suppliers to quote on identical items, units, and site delivery terms."
      },
      {
        title: "Template 2: Binding Change Order Form",
        type: "template",
        description: "Standard written form to approve extra work or deductions, signed by both homeowner and contractor before work starts."
      },
      {
        title: "Template 3: Stage Payment Verification Record",
        type: "template",
        description: "Payment sign-off sheet documenting that all technical checks were completed prior to releasing milestone funds."
      },
      {
        title: "Template 4: Municipal Approval Fee Record",
        type: "template",
        description: "Ledger recording each statutory clearance, sanction reference, application date, and official fee."
      },
      {
        title: "5 Negotiation Scripts (WhatsApp / Phone / Email)",
        type: "script",
        description: "Word-for-word polite scripts for asking identical quote scopes, requesting measurement sheets behind bills, freezing change orders in writing, holding payments until stage checks are complete, and asking about upcoming stages."
      },
      {
        title: "The 1-Page Jobsite Cheat Sheet",
        type: "cheat_sheet",
        description: "Single-page reference sheet with unit conversions, core quantity formulas, money formulas, and a 5-point verification checklist to keep printed on site."
      }
    ],
    includedBonuses: [
      {
        number: 1,
        title: "Contractor Quote & Bill Check Guide",
        fearSolved: "Removes fear: 'Is this contractor bill fair or am I being overcharged?'",
        description: "How to use the Bill Check tab, common causes of inflated claims, and exact questions to ask when claims exceed the 5% tolerance threshold.",
        format: "PDF Document",
        pages: 1
      },
      {
        number: 2,
        title: "Payment Schedule & Anti-Advance Guide",
        fearSolved: "Removes fear: 'Am I paying too much money ahead of the actual work done?'",
        description: "What to agree before paying, warning signs of contractor front-loading, and pre-payment technical checklists.",
        format: "PDF Document",
        pages: 1
      },
      {
        number: 3,
        title: "Change Order Control Protocol",
        fearSolved: "Removes fear: 'Extra surprise costs will suddenly appear on the final bill'",
        description: "The golden rule of variations, the change order form, how to price changes fairly, and how to update the revised budget forecast.",
        format: "PDF Document",
        pages: 1
      },
      {
        number: 4,
        title: "Specification & Brand Sheet",
        fearSolved: "Removes fear: 'Contractors are quoting different materials and cheap substitutes'",
        description: "5-page room-by-room brand, grade, and size specifications table (cement grade, rebar brand, tile specs, pipe classes). Send the exact same sheet to all contractors so the only variable is price.",
        format: "PDF Document",
        pages: 5
      },
      {
        number: 5,
        title: "Jobsite Material Quality Checks on Site",
        fearSolved: "Removes fear: 'Am I getting substandard cement, rebar, or unwashed sand?'",
        description: "Practical delivery checks: silt jar test for sand, cement bag manufacturing week check, steel bar ISI markings, brick efflorescence check, and material receipt delivery log.",
        format: "PDF Document",
        pages: 5
      },
      {
        number: 6,
        title: "Contractor Hiring & Scoring Kit",
        fearSolved: "Removes fear: 'How do I choose an honest contractor without getting scammed?'",
        description: "Shortlisting 4–6 builders, first-call interview questions, mandatory past site visits, previous client reference questions, and an objective numerical scoring sheet.",
        format: "PDF Document",
        pages: 3
      },
      {
        number: 7,
        title: "Snag List & Final Handover Inspection",
        fearSolved: "Removes fear: 'I will discover leaks and defects after I have already paid in full'",
        description: "Room-by-room inspection walkthrough, tools to bring on site, documents to collect before final settlement, and formal defect sign-off protocol with financial retention.",
        format: "PDF Document",
        pages: 5
      }
    ],
    requirements: [
      "Microsoft Excel Required (Office 365, Excel 2016, 2019, 2021, or 2024 on Windows & Mac).",
      "Requires Microsoft Excel for complete cross-sheet formula calculation and formatting.",
      "Dual units: Supports both Feet/Inches and Metres."
    ],
    disclaimer:
      "Important Notice: Construction Calculator Pro provides preliminary planning estimates only. It is not structural design and does not replace a licensed structural engineer, architect, quantity surveyor, or lawyer. Structural specifications, mix grades, and rebar details must always be confirmed with approved drawings. Initial rates start blank in the master file; example rates in filled files are strictly illustrative placeholders.",
    whatItDoesNotDo: [
      "It is not structural design and does not replace an engineer, architect, quantity surveyor or lawyer.",
      "Quantity thumb rules (e.g. 1.54 dry volume, 500 bricks per m³, 100 sq ft per litre) are practical guidelines documented on the Assumptions tab.",
      "It does not auto-calculate custom kitchen modular cabinetry, sanitaryware fittings, doors and windows, pitched roofs, scaffolding, or transport — buyers add these directly on the Cost Estimate tab.",
      "Master rates start blank; buyers enter current local supplier rates.",
      "Bill Check compares quantities only, not rates or billing percentages."
    ],
    listingTags: [
      "construction calculator",
      "house construction estimate India",
      "Excel construction template",
      "building material calculator",
      "cement sand aggregate calculator",
      "brick calculator",
      "steel rebar weight calculator",
      "tile calculator",
      "painting calculator",
      "contractor bill check",
      "change order template",
      "snag list handover checklist",
      "renovation calculator flat apartment",
      "BOQ template India"
    ],
    orderBump: {
      id: "bump_labor_log",
      title: "Contractor Site Progress & Labor Billing Suite",
      description: "Get the printable Site Inspection Checklist + Daily Work Progress Log (DPR) + Subcontractor Agreement Template.",
      price: 149,
      originalPrice: 799
    },
    faqs: [
      {
        question: "What is included in the package?",
        answer: "You receive 53 connected Excel sheets across master templates and finished examples (Blank Project Engine with 4 Starter Plans, New House 30x50 Example, and Flat Renovation Example), plus 13 PDF implementation guides, worksheets, checklists, negotiation scripts, and 7 specialized bonus kits."
      },
      {
        question: "Can I use this for flat, apartment, or room renovations?",
        answer: "Yes! The package includes a dedicated starter plan and finished workbook: 'Construction_Calculator_Pro_EXAMPLE_renovation.xlsx'. It is built specifically for non-structural upgrades (kitchen remodel, bathroom tiling, bedroom flooring, wall painting, and electrical work) without overwhelming you with foundation and RCC sheets."
      },
      {
        question: "Does this workbook support both Feet and Metres?",
        answer: "Yes! In Quick Start / Setup, you can toggle between Feet and Metres on a single cell. Length, area, concrete volume, and brick count formulas automatically adapt to your chosen measurement unit."
      },
      {
        question: "Can I enter my local city rates for cement, steel and sand?",
        answer: "Yes! Sheet #7 is the 'Rates' tab. You can select pre-filled sample rates for 9 major Indian cities to get started, or overwrite with your own supplier quotes. All 53 sheets, cost estimate, cash flow, and client reports update in real time. It even includes a 90-day rate staleness warning."
      },
      {
        question: "How does the 'Bill Check' tab help review contractor claims?",
        answer: "When a contractor submits an invoice claiming material quantities (e.g. cement and steel), you type their numbers into the Bill Check tab. The file calculates the difference against calculated estimates and highlights any variation over 5% so you can review the measurement sheets before paying."
      },
      {
        question: "How does the digital delivery work?",
        answer: "This is an instant digital product. Immediately after completing checkout, you will receive on-screen download links for all 53 Excel sheets and all 13 PDF guides, along with an automated email backup confirmation."
      },
      {
        question: "Are there any recurring monthly charges?",
        answer: "Zero subscriptions. You pay a single one-time fee of ₹499. You can save, duplicate, and reuse the workbooks across your projects with permanent offline access."
      }
    ],
    folderStructure: [
      {
        folder: "Root",
        path: "/",
        files: ["README.pdf", "Construction_Calculator_Pro_Guide_COMBINED.pdf"],
        format: "PDF (43 Pages Combined)",
        mainUse: "Package index, find anything fast; read all 8 modules & tools in one continuous file"
      },
      {
        folder: "1 Core",
        path: "1_Core/",
        files: ["01_Main_Guide.pdf"],
        format: "PDF Guide (8 Modules)",
        mainUse: "Learn the methodology step by step, following the exact tab order"
      },
      {
        folder: "2 Quick Start",
        path: "2_Quick_Start/",
        files: ["00_Start_Here.pdf"],
        format: "PDF (2 Pages)",
        mainUse: "Get to a first calculated material result in your first 20 minutes"
      },
      {
        folder: "3 Implementation",
        path: "3_Implementation/",
        files: [
          "02_Action_Plan.pdf",
          "03_Worksheets.pdf",
          "04_Checklists.pdf",
          "05_Exercises.pdf"
        ],
        format: "PDF Worksheets & Kits",
        mainUse: "Do the work in the right sequence, print site forms, and practise with answer keys"
      },
      {
        folder: "4 Tools",
        path: "4_Tools/",
        files: [
          "06_Templates.pdf",
          "07_Scripts.pdf",
          "08_Trackers.pdf",
          "09_Cheat_Sheet.pdf"
        ],
        format: "PDF Forms & Scripts",
        mainUse: "Ready-made message scripts, change order forms, and 1-page site cheat sheet"
      },
      {
        folder: "5 Bonuses",
        path: "5_Bonuses/",
        files: [
          "Bonus_1_Contractor_Bill_Check.pdf",
          "Bonus_2_Payment_Schedule.pdf",
          "Bonus_3_Change_Order_Control.pdf",
          "Bonus_Specification_and_Brand_Sheet.pdf",
          "Bonus_Material_Quality_Checks.pdf",
          "Bonus_Contractor_Hiring_Kit.pdf",
          "Bonus_Snag_List_and_Handover.pdf"
        ],
        format: "7 Specialized PDFs",
        mainUse: "Directly solves the 7 biggest fears: bills, payments, changes, quotes, quality, hiring & handover"
      },
      {
        folder: "6 Workbook",
        path: "6_Workbook/",
        files: [
          "Construction_Calculator_Pro_INDIA_v2.xlsx",
          "Construction_Calculator_Pro_EXAMPLE_filled.xlsx",
          "Construction_Calculator_Pro_EXAMPLE_renovation.xlsx"
        ],
        format: "Excel Workbooks (.xlsx)",
        mainUse: "Master blank engine, 1,500 sq ft Chennai house filled example, and 1,000 sq ft flat renovation example"
      }
    ],
    mainGuideModules: [
      {
        moduleNumber: 1,
        title: "Set Up Your Project",
        purpose: "Establish units (Feet or Metres), built-up area, budget target, 10% contingency, and GST parameters",
        time: "10–15 min",
        output: "Master project settings that feed every calculator tab automatically"
      },
      {
        moduleNumber: 2,
        title: "Measure Once",
        purpose: "Measure rooms, walls, openings, external building perimeter, and flat roof dimensions",
        time: "30–60 min + measuring",
        output: "A single measured list where each room and dimension is entered once"
      },
      {
        moduleNumber: 3,
        title: "Calculate Quantities",
        purpose: "Understand how concrete, bricks, steel, paint, tiles, plaster, and roof areas are derived with wastage factors",
        time: "45–60 min",
        output: "Exact engineering quantities for each material with built-in wastage allowances"
      },
      {
        moduleNumber: 4,
        title: "Set Your Rates",
        purpose: "Collect verified local market quotes and enter dated supplier rates across 16 core categories",
        time: "1–2 hours over a few days",
        output: "A customized rate base that converts all physical quantities into real project costs"
      },
      {
        moduleNumber: 5,
        title: "Budget by Stage",
        purpose: "Establish milestone allocation targets across the 9 construction stages and test budget headroom",
        time: "30–45 min",
        output: "Stage target budgets and automated variance fit check"
      },
      {
        moduleNumber: 6,
        title: "Order Materials",
        purpose: "Translate calculated engineering quantities into actionable supplier purchase orders with lead times",
        time: "30–45 min",
        output: "Purchase list with exact buffer quantities and required order-by dates"
      },
      {
        moduleNumber: 7,
        title: "Track Payments, Approvals & Changes",
        purpose: "Maintain tight financial governance across stage payments, statutory fees, and signed variation orders",
        time: "30 min setup, 5 min/payment",
        output: "A transparent log of all money spent, approved changes, and balance still to pay"
      },
      {
        moduleNumber: 8,
        title: "Check a Quote or Bill",
        purpose: "Audit contractor invoices and claimed quantities against your calculations with a 5% tolerance flag",
        time: "30 min per bill",
        output: "A flagged quantity audit report with specific questions to ask before paying"
      }
    ],
    buyerRecommendedOrder: [
      {
        stepNumber: 1,
        action: "Inspect the Finished Example",
        details: "Open the new-build example file (30x50 House Example) to see how a completed project looks with all 53 tabs linked.",
        fileOrGuide: "Construction_Calculator_Pro_EXAMPLE_filled.xlsx"
      },
      {
        stepNumber: 2,
        action: "Read Start Here",
        details: "Read the 2-page quick onboarding document to understand the yellow/green cell color rules and 5-step path.",
        fileOrGuide: "00_Start_Here.pdf (2 Pages)"
      },
      {
        stepNumber: 3,
        action: "Fill Out Quick Start in Master File",
        details: "Open the blank calculator and complete Quick Start (Project name, area, budget, city, Feet or Metres) in 20 minutes.",
        fileOrGuide: "Construction_Calculator_Pro_INDIA_v2.xlsx"
      },
      {
        stepNumber: 4,
        action: "Follow the 4-Week Action Plan",
        details: "Work through the weekly milestones, reading each Main Guide module as the plan points to it.",
        fileOrGuide: "02_Action_Plan.pdf & 01_Main_Guide.pdf"
      },
      {
        stepNumber: 5,
        action: "Use Worksheets When Measuring",
        details: "Print Worksheets A to C on site to record dual readings and check formulas before typing them into Excel.",
        fileOrGuide: "03_Worksheets.pdf (Worksheets A–F)"
      },
      {
        stepNumber: 6,
        action: "Deploy Tools & Bonuses in Real Situations",
        details: "Pull out the specific bonus or template whenever a contractor quote arrives, material is delivered, or a bill is claimed.",
        fileOrGuide: "Folder 4 (Tools) & Folder 5 (Bonuses)"
      }
    ],
    workbookLinkingFlow: [
      {
        from: "Quick Start",
        to: "Setup & General Info",
        description: "Populates project units, contingency %, city, and built-up area"
      },
      {
        from: "Setup & General Info",
        to: "Every Calculator Sheet",
        description: "Applies unit conversions (Feet/Metres), default contingency, and GST parameters across all sheets"
      },
      {
        from: "Room Area",
        to: "Paint & Tiles & Plaster",
        description: "Transfers room lengths and widths for automatic wall, ceiling, and dado surface calculations"
      },
      {
        from: "Paint & Tiles",
        to: "Bricks & Blocks & Room Costs",
        description: "Deducts door and window opening areas from masonry walls; feeds room-by-room finishing shares"
      },
      {
        from: "Calculators (Rooms, Concrete, Masonry, Steel, Services, Doors & Windows, Additional Works)",
        to: "Cost Estimate",
        description: "Feeds all material quantities and specialized costs into the master summary estimate"
      },
      {
        from: "Cost Estimate",
        to: "Stage Budget, Cash Flow, Dashboard, Payments, Client Report, Quotation",
        description: "Drives executive charts, client BOQ proposals, stage allocations, cash-flow projection, and running financial forecast"
      },
      {
        from: "Calculators",
        to: "Order List & Bill Check",
        description: "Creates procurement quantities with wastage buffers and populates baseline 'Our Calculation' on Bill Check"
      },
      {
        from: "Rate Quotes & Rate Library",
        to: "Master Rates",
        description: "Compares supplier bids to choose best rates, then feeds every monetary formula across the workbook"
      }
    ],
    benchmarkFigures: [
      {
        measure: "Built-up Area / Carpet Area",
        exampleValue: "1,500 sq ft / 1,034 sq ft",
        context: "New-build independent 3-bedroom G+1 residential house in Chennai"
      },
      {
        measure: "Concrete Volume & Cement",
        exampleValue: "1,149 cu ft (32.5 m³) · 203 Cement Bags",
        context: "Nominal RCC mix including footings, plinth, columns, beams, and roof slabs"
      },
      {
        measure: "Masonry Bricks (or AAC)",
        exampleValue: "22,302 Red Clay Bricks (or 1,859 AAC Blocks)",
        context: "Calculated across 9-inch load-bearing/outer walls and 4.5-inch partition walls"
      },
      {
        measure: "Steel Reinforcement (TMT)",
        exampleValue: "3.43 Metric Tonnes",
        context: "Standard IS:1786 bar schedule across 8mm, 10mm, 12mm, 16mm, and 20mm rebar"
      },
      {
        measure: "Finishes: Paint & Vitrified Tiles",
        exampleValue: "80 Litres Interior, 34 Litres Exterior · 294 Tiles (600×600 mm)",
        context: "Net wall area after door/window deductions plus full floor tiling"
      },
      {
        measure: "Total Cost Estimate",
        exampleValue: "₹17,08,134 (₹1,139 per sq ft)",
        context: "Complete civil and finishing estimate including 10% contingency allowance"
      },
      {
        measure: "Renovation Example Total",
        exampleValue: "₹86,262 (against ₹4,00,000 target budget)",
        context: "1,000 sq ft flat non-structural remodel (kitchen, bath, retiling & painting)"
      }
    ],
    realSituations: [
      {
        id: "sit-1",
        situation: "How much will my house cost to build in my city?",
        category: "cost",
        whereToGo: "Quick Start → Calculators → Master Rates → Cost Estimate",
        tabs: ["Quick Start", "Room Area", "Master Rates", "Cost Estimate"],
        docs: ["00_Start_Here.pdf", "01_Main_Guide.pdf (Modules 1–4)"],
        reason: "Enter basic room dimensions (or pick a 30-second starter plan), select 9-city rates or plug in your local supplier prices, and immediately see your total cost and rate per sq ft."
      },
      {
        id: "sit-2",
        situation: "Which contractor should I choose without getting scammed?",
        category: "contractor",
        whereToGo: "Specification Sheet → Contractor Hiring Kit → Contractor Bids Sheet",
        tabs: ["Contractor Bids", "Quotation"],
        docs: ["Bonus_Specification_and_Brand_Sheet.pdf", "Bonus_Contractor_Hiring_Kit.pdf"],
        reason: "Send every contractor the exact same 5-page brand and spec sheet so only price varies, then score their references and past sites."
      },
      {
        id: "sit-3",
        situation: "Is this material supplier really cheaper, or are delivery fees hidden?",
        category: "materials",
        whereToGo: "Rate Quotes Sheet → Worksheet D → Negotiation Script 1",
        tabs: ["Rate Quotes", "Rate Library"],
        docs: ["03_Worksheets.pdf (Worksheet D)", "07_Scripts.pdf (Script 1)"],
        reason: "Compare two suppliers on identical unit definitions and on-site delivery terms to reveal hidden freight charges."
      },
      {
        id: "sit-4",
        situation: "How much cement, sand and TMT steel do I order, and when?",
        category: "materials",
        whereToGo: "Concrete & Steel Sheets → Order List",
        tabs: ["Concrete", "Steel", "Order List"],
        docs: ["01_Main_Guide.pdf (Module 6)", "09_Cheat_Sheet.pdf"],
        reason: "Calculates exact required quantities with buffer wastage percentages and calculates the precise order-by dates before the stage starts."
      },
      {
        id: "sit-5",
        situation: "The truck has arrived on site. Is the material high quality or substandard?",
        category: "materials",
        whereToGo: "Material Quality Checks Bonus → Order List & Task Tracker",
        tabs: ["Order List", "Task Tracker"],
        docs: ["Bonus_Material_Quality_Checks.pdf"],
        reason: "Run immediate field tests: sand silt jar test, cement bag manufacture week, steel ISI embossing, and brick water immersion tests."
      },
      {
        id: "sit-6",
        situation: "The contractor's bill looks unusually high. How do I challenge it politely?",
        category: "bills",
        whereToGo: "Bill Check Sheet → Bonus 1 → Script 2 → Worksheet E",
        tabs: ["Bill Check", "Cost Estimate"],
        docs: ["Bonus_1_Contractor_Bill_Check.pdf", "07_Scripts.pdf (Script 2)", "03_Worksheets.pdf (Worksheet E)"],
        reason: "Enter the claimed quantities. The tab flags any variation over 5%. Script 2 gives you the polite, non-confrontational words to request measurement sheets."
      },
      {
        id: "sit-7",
        situation: "The contractor demands extra money on the final bill for changes.",
        category: "bills",
        whereToGo: "Change Order Template → Bonus 3 → Script 3 → Payments Sheet",
        tabs: ["Payments"],
        docs: ["06_Templates.pdf (Template 2)", "Bonus_3_Change_Order_Control.pdf", "07_Scripts.pdf (Script 3)"],
        reason: "Enforce the golden rule: no variation work starts without a signed, pre-priced change order, which automatically updates the revised budget forecast."
      },
      {
        id: "sit-8",
        situation: "Should I release the next stage payment or hold it back?",
        category: "stages",
        whereToGo: "Pre-Payment Checklist → Payments Balance → Script 4",
        tabs: ["Payments"],
        docs: ["04_Checklists.pdf", "03_Worksheets.pdf (Worksheet F)", "07_Scripts.pdf (Script 4)"],
        reason: "Complete the 5-point technical check before writing a cheque, and send Script 4 to explain why funds are held until inspections pass."
      },
      {
        id: "sit-9",
        situation: "Am I over budget on any construction stage?",
        category: "cost",
        whereToGo: "Stage Budget Sheet → Executive Dashboard → Cash Flow",
        tabs: ["Stage Budget", "Dashboard", "Cash Flow", "Cost Estimate"],
        docs: ["01_Main_Guide.pdf (Module 5)"],
        reason: "Compare target stage shares against real costs with automated Over/Within budget visual alerts and month-by-month cash-flow forecast."
      },
      {
        id: "sit-10",
        situation: "Which municipal approvals and additional works do I need, and how much will they cost?",
        category: "stages",
        whereToGo: "Additional Works / Extras → Cost Estimate",
        tabs: ["Additional Works", "Cost Estimate"],
        docs: ["06_Templates.pdf (Template 4)"],
        reason: "Calculates sumps, septic tanks, compound walls, gates, borewell, rainwater pit, and municipal approvals, automatically feeding totals into your Cost Estimate."
      },
      {
        id: "sit-11",
        situation: "The house is finished. Can I pay the contractor in full?",
        category: "stages",
        whereToGo: "Snag List & Handover Check Bonus → Payments",
        tabs: ["Payments"],
        docs: ["Bonus_Snag_List_and_Handover.pdf", "04_Checklists.pdf"],
        reason: "Walk the house room-by-room with tools, document defects, and retain the agreed retention balance until all punch-list items are certified."
      },
      {
        id: "sit-12",
        situation: "I'm a contractor pricing a client job and running several sites.",
        category: "contractor",
        whereToGo: "Calculators → Cost Estimate → Client Report → Quotation → Rate Library",
        tabs: ["Cost Estimate", "Client Report", "Quotation", "Rate Library"],
        docs: ["06_Templates.pdf", "08_Trackers.pdf"],
        reason: "Generate a print-ready client BOQ quotation with your company logo & GST, monitor cash flow, and preserve supplier rates for future jobs."
      }
    ],
    exercisesDetailed: [
      {
        exerciseNumber: 1,
        title: "Measure a Room Twice",
        skillPracticed: "Accurate physical dimension verification before data entry",
        answerGiven: "Self-check protocol (ensures width & length variance is within 0.5 inches)"
      },
      {
        exerciseNumber: 2,
        title: "Paint One Room by Hand",
        skillPracticed: "Understanding net wall deductions (subtracting doors & windows) and primer/emulsion coverage",
        answerGiven: "403 sq ft net wall area, requiring exactly 9 litres of paint"
      },
      {
        exerciseNumber: 3,
        title: "Compare Two Supplier Quotes",
        skillPracticed: "Factoring in on-site delivery and unloading charges against raw ex-factory prices",
        answerGiven: "Supplier B is cheaper by ₹5 per bag once site delivery freight is included"
      },
      {
        exerciseNumber: 4,
        title: "Find the Gap in a Contractor Bill",
        skillPracticed: "Auditing claimed quantities against theoretical norms using the 5% tolerance threshold",
        answerGiven: "Contractor claimed 13.6% over tolerance; measurement sheet must be demanded before paying"
      },
      {
        exerciseNumber: 5,
        title: "Balance a Stage Payment",
        skillPracticed: "Calculating revised forecast after change orders and verifying true remaining balance",
        answerGiven: "Exact remaining balance to pay is verified at ₹7,50,000"
      }
    ],
    glossary: [
      {
        term: "AAC Block",
        meaning: "Autoclaved Aerated Concrete block; lightweight, thermally efficient alternative to traditional red clay bricks."
      },
      {
        term: "Aggregate (Jelly)",
        meaning: "Crushed blue metal stone used in concrete mix (standard 20mm for slabs and beams, 40mm for PCC foundation bedding)."
      },
      {
        term: "Allowance (Provisional Sum)",
        meaning: "A fixed provisional budget in a contract for an item not yet finalized (e.g. tile selection), adjusted later by a signed change order."
      },
      {
        term: "Built-up Area",
        meaning: "Total constructed floor area including external and internal wall thicknesses, balconies, and utility ducts."
      },
      {
        term: "Change Order",
        meaning: "A written, priced, and mutually signed authorization for any variation, addition, or deduction from original agreed work."
      },
      {
        term: "Contingency",
        meaning: "An emergency budget reserve for unforeseen site conditions, price escalations, or scope changes (default 10% in this workbook)."
      },
      {
        term: "Cost per sq ft",
        meaning: "Total construction expenditure divided by total built-up area; standard comparative yardstick across Indian cities."
      },
      {
        term: "Dry Volume Factor",
        meaning: "Multiplier converting dry material loose volumes into compacted wet concrete/mortar (1.54 for concrete, 1.27 for plaster)."
      },
      {
        term: "GST",
        meaning: "Goods and Services Tax on construction materials and works contracts; 0% editable placeholder in workbook until confirmed."
      },
      {
        term: "Headroom",
        meaning: "Target sanctioned budget minus total estimated cost; a positive number represents safety buffer, negative means over budget."
      },
      {
        term: "M-Sand",
        meaning: "Manufactured Sand; crushed hard granite stone produced to IS:383 grading zones as an eco-friendly replacement for river sand."
      },
      {
        term: "Order-by Date",
        meaning: "Calculated calendar date by which purchase orders must be placed so materials arrive on site prior to stage commencement."
      },
      {
        term: "Ponding Test",
        meaning: "Water retention test where flat terrace or bathroom sunken slabs are flooded with 50mm water for 48–72 hours to verify waterproofing integrity."
      },
      {
        term: "Retention",
        meaning: "A percentage of each stage payment (typically 5%) held back by the owner until the defects liability period or handover is complete."
      },
      {
        term: "Revised Forecast",
        meaning: "Original estimated project total plus/minus all approved signed change orders; represents the true final cash commitment."
      },
      {
        term: "Silt Test (Jar Test)",
        meaning: "Field sediment test where sand is shaken in a salt-water jar to check that fine silt content does not exceed 8% by volume."
      },
      {
        term: "Snag",
        meaning: "A defect, paint blemish, hairline crack, or hollow tile identified during final walkthrough that the contractor must rectify prior to full payment."
      },
      {
        term: "Stage",
        meaning: "One of 9 sequential construction phases used to group costs and gate cash-flow (site prep, foundation, plinth, RCC, masonry, plaster, flooring, painting, approvals)."
      },
      {
        term: "Tolerance Margin",
        meaning: "The permissible variance percentage between calculated engineering quantities and contractor billed quantities (5% default in this package)."
      },
      {
        term: "TMT Steel",
        meaning: "Thermo-Mechanically Treated high-strength steel reinforcement rebar (Fe 500, Fe 500D, or Fe 550) used in all RCC structural framing."
      },
      {
        term: "Wastage Allowance",
        meaning: "Extra material percentage ordered to accommodate cutting waste, transit breakage, and site spillage (e.g. 3–5% for steel, 5–8% for tiles)."
      }
    ],
    sellerChecklist: [
      {
        id: 1,
        item: "Open all 40 sheets across templates in Microsoft Excel and run the Excel Test Script (including negative-amount check)",
        status: "Pending",
        notes: "Verifies macro-free formula integrity and conditional formatting across Excel versions"
      },
      {
        id: 2,
        item: "Engineer or Quantity Surveyor signs off the factors on the Assumptions tab",
        status: "Pending",
        notes: "Confirms dry volume (1.54), brick consumption, and IS 456 compliance"
      },
      {
        id: 3,
        item: "Complete Terms & Disclaimer tab: seller, support, refund, license, update policy; confirm GST",
        status: "Pending",
        notes: "Legal safeguards and customer support contact details"
      },
      {
        id: 4,
        item: "Lawyer and local-practice review of the bonus guides; remove DRAFT labels only after review",
        status: "Pending",
        notes: "Validates change order terms, payment retention, and contractor contract clauses"
      },
      {
        id: 5,
        item: "Engineer review of Material Quality Checks and Snag List tolerances",
        status: "Pending",
        notes: "Ensures site testing methods match CPWD and IS civil specifications"
      },
      {
        id: 6,
        item: "Record the walkthrough video using the 40-page slide deck speaker notes",
        status: "Pending",
        notes: "High-converting video asset for YouTube, sales page, and post-purchase onboarding"
      },
      {
        id: 7,
        item: "Buyer user test with 8–10 homeowners: time to first estimate, drop-off points",
        status: "Pending",
        notes: "Optimizes onboarding so buyers never experience confusion or request refunds"
      },
      {
        id: 8,
        item: "Re-check Main Guide Module 1 against the blank workbook",
        status: "Pending",
        notes: "Ensures documentation exactly mirrors sheet inputs and cell references"
      }
    ]
  }
};

PRODUCTS["construction-calculator-pro-diwali"] = {
  ...PRODUCTS["construction-calculator-pro"],
  id: "prod_const_india_diwali_299",
  slug: "construction-calculator-pro-diwali",
  title: "CONSTRUCTION CALCULATOR PRO – DIWALI SPECIAL",
  badgeTitle: "Diwali Special Offer • Limited-Time Festive Deal",
  price: 299,
  originalPrice: 999,
  badge: "🪔 Diwali Special Deal (₹299)",
};

PRODUCTS["construction-pro-499"] = {
  ...PRODUCTS["construction-calculator-pro"],
  id: "prod_const_india_pro_499",
  slug: "construction-pro-499",
  title: "Construction Calculator Pro (Direct WhatsApp Guidance)",
  badgeTitle: "53-Sheet Excel + Direct WhatsApp Guidance",
  price: 499,
  originalPrice: 499,
  badge: "10+ Years Experience · WhatsApp Support",
};

export interface AddonProduct {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  price: number;
  originalPrice: number;
  features: string[];
  fileFormat: string;
  badge?: string;
  videoSrc?: string;
  targetAudience?: "homeowner" | "contractor" | "all";
}

export type AudienceRole = "homeowner" | "contractor";

export const HOMEOWNER_ADDON_IDS = [
  "house-budget-expense-tracker",
  "stage-payment-planner",
  "stage-quality-checklist"
];

export const CONTRACTOR_ADDON_IDS = [
  "site-expense-profit-tracker",
  "labour-attendance-weekly-wage-sheet",
  "payment-collection-tracker"
];

export interface ReelVideo {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  priceTag: string;
  duration?: string;
  addonId?: string;
  isMainProduct?: boolean;
}

export const REEL_VIDEOS: Record<string, ReelVideo> = {
  "main-calculator": {
    id: "main-calculator",
    src: "/videos/main-calculator-reel.mp4",
    title: "Construction Calculator Pro",
    subtitle: "5-Min Complete Excel Walkthrough Demo",
    priceTag: "₹299",
    duration: "5m",
    isMainProduct: true
  },
  "site-expense-profit-tracker": {
    id: "site-expense-profit-tracker",
    src: "/videos/site-expense-tracker-reel.mp4",
    title: "Site Expense & Profit Tracker",
    subtitle: "Real-time Expense, Cash Advance & Profit Tracker",
    priceTag: "₹99",
    duration: "60s",
    addonId: "site-expense-profit-tracker"
  },
  "labour-attendance-weekly-wage-sheet": {
    id: "labour-attendance-weekly-wage-sheet",
    src: "/videos/labour-attendance-sheet-reel.mp4",
    title: "Labour Attendance & Wage Sheet",
    subtitle: "Daily Attendance, Weekly Pay & Overtime Calculator",
    priceTag: "₹99",
    duration: "60s",
    addonId: "labour-attendance-weekly-wage-sheet"
  },
  "payment-collection-tracker": {
    id: "payment-collection-tracker",
    src: "/videos/payment-collection-tracker-reel.mp4",
    title: "Payment Collection Tracker",
    subtitle: "Track Invoices, Aging Debts & WhatsApp Follow-ups",
    priceTag: "₹99",
    duration: "60s",
    addonId: "payment-collection-tracker"
  },
  "house-budget-expense-tracker": {
    id: "house-budget-expense-tracker",
    src: "/videos/house-budget-expense-tracker-reel.mp4",
    title: "House Budget & Expense Tracker",
    subtitle: "Stage-wise House Budget, 500-Entry Expense Log & Finishing Estimator",
    priceTag: "₹99",
    duration: "60s",
    addonId: "house-budget-expense-tracker"
  },
  "stage-payment-planner": {
    id: "stage-payment-planner",
    src: "/videos/stage-payment-planner-reel.mp4",
    title: "Stage-wise Payment Planner",
    subtitle: "10-Milestone Disbursement Schedule & Written Extra Work Ledger",
    priceTag: "₹99",
    duration: "60s",
    addonId: "stage-payment-planner"
  },
  "stage-quality-checklist": {
    id: "stage-quality-checklist",
    src: "/videos/stage-quality-checklist-reel.mp4",
    title: "Stage-wise Quality Checklist",
    subtitle: "70 Plain-English Quality Checks Across 11 Construction Stages",
    priceTag: "₹99",
    duration: "60s",
    addonId: "stage-quality-checklist"
  }
};

export const BUNDLE_PRICE = 499;
export const BUNDLE_ORIGINAL_PRICE = 1896; // 999 + (3 * 299) = 1896
export const BUNDLE_INDIVIDUAL_TOTAL = 596; // 299 + (3 * 99) = 596
export const BUNDLE_DISCOUNT = 97; // 596 - 499 = 97

export function calculateOrderSummary(basePrice: number, addonIds: string[]): {
  addonsSubtotal: number;
  rawTotal: number;
  bundleDiscount: number;
  grandTotal: number;
  isBundleApplied: boolean;
} {
  const allAddonKeys = Object.keys(ADDON_PRODUCTS);
  const validIds = addonIds.filter((id) => Boolean(ADDON_PRODUCTS[id]));
  const addonsSubtotal = validIds.reduce(
    (sum, id) => sum + (ADDON_PRODUCTS[id]?.price || 0),
    0
  );
  const rawTotal = basePrice + addonsSubtotal;
  const isBundleApplied = validIds.length >= 3;
  const bundleDiscount = isBundleApplied ? BUNDLE_DISCOUNT : 0;
  const grandTotal = rawTotal - bundleDiscount;

  return {
    addonsSubtotal,
    rawTotal,
    bundleDiscount,
    grandTotal,
    isBundleApplied
  };
}

export const ADDON_PRODUCTS: Record<string, AddonProduct> = {
  // CONTRACTOR TOOLS
  "site-expense-profit-tracker": {
    id: "site-expense-profit-tracker",
    slug: "site-expense-profit-tracker",
    title: "Site Expense & Profit Tracker",
    shortTitle: "Site Expense Tracker",
    description: "Track construction site expenses and budgets, monitor client payments and supervisor advances, and view actual and projected site profit.",
    price: 99,
    originalPrice: 299,
    badge: "Contractor Add-on",
    targetAudience: "contractor",
    videoSrc: "/videos/site-expense-tracker-reel.mp4",
    features: [
      "Track construction site expenses and budgets.",
      "Monitor client payments and supervisor advances.",
      "View actual and projected site profit."
    ],
    fileFormat: ".zip / .xlsx (Microsoft Excel)"
  },
  "labour-attendance-weekly-wage-sheet": {
    id: "labour-attendance-weekly-wage-sheet",
    slug: "labour-attendance-weekly-wage-sheet",
    title: "Labour Attendance & Weekly Wage Sheet",
    shortTitle: "Labour & Wage Sheet",
    description: "Record daily labour attendance, calculate weekly wages, overtime and advance deductions, and generate printable wage sheets.",
    price: 99,
    originalPrice: 299,
    badge: "Contractor Add-on",
    targetAudience: "contractor",
    videoSrc: "/videos/labour-attendance-sheet-reel.mp4",
    features: [
      "Record daily labour attendance.",
      "Calculate weekly wages, overtime and advance deductions.",
      "Generate printable wage sheets."
    ],
    fileFormat: ".zip / .xlsx (Microsoft Excel)"
  },
  "payment-collection-tracker": {
    id: "payment-collection-tracker",
    slug: "payment-collection-tracker",
    title: "Payment Collection Tracker",
    shortTitle: "Payment Tracker",
    description: "Track outstanding invoices and overdue payments, prioritise payment follow-ups, and prepare WhatsApp payment reminders.",
    price: 99,
    originalPrice: 299,
    badge: "Contractor Add-on",
    targetAudience: "contractor",
    videoSrc: "/videos/payment-collection-tracker-reel.mp4",
    features: [
      "Track outstanding invoices and overdue payments.",
      "Prioritise payment follow-ups.",
      "Prepare WhatsApp payment reminders."
    ],
    fileFormat: ".zip / .xlsx (Microsoft Excel)"
  },

  // HOMEOWNER TOOLS
  "house-budget-expense-tracker": {
    id: "house-budget-expense-tracker",
    slug: "house-budget-expense-tracker",
    title: "House Budget & Expense Tracker",
    shortTitle: "House Budget Tracker",
    description: "Plan your house budget, log every payment, and see where your money stands stage by stage with finishing choices and 24 hidden costs checklist.",
    price: 99,
    originalPrice: 299,
    badge: "Homeowner Add-on",
    targetAudience: "homeowner",
    features: [
      "Budget vs Actual for 22 categories across 6 construction stages.",
      "500-entry Expense Log that auto-updates spent and remaining amounts.",
      "Finishing Choices estimator (tiles, paint, wood) + 24 Hidden Costs checklist."
    ],
    fileFormat: ".zip / .xlsx (Microsoft Excel)"
  },
  "stage-payment-planner": {
    id: "stage-payment-planner",
    slug: "stage-payment-planner",
    title: "Stage-wise Payment Planner",
    shortTitle: "Stage Payment Planner",
    description: "Pay your contractor only for finished and verified work. Features a 10-milestone disbursement schedule and written extra work ledger.",
    price: 99,
    originalPrice: 299,
    badge: "Homeowner Add-on",
    targetAudience: "homeowner",
    features: [
      "10 milestone stages with customizable % splits and completion criteria.",
      "Visual 'Work Checked vs Money Paid' safety bar so advance money never runs ahead.",
      "Extra Work approval ledger to stop unpriced verbal variation disputes."
    ],
    fileFormat: ".zip / .xlsx (Microsoft Excel)"
  },
  "stage-quality-checklist": {
    id: "stage-quality-checklist",
    slug: "stage-quality-checklist",
    title: "Stage-wise Quality Checklist",
    shortTitle: "Stage Quality Checklist",
    description: "Know what to check at every stage of your house, in plain language, before concrete is poured or pipes are covered by plaster.",
    price: 99,
    originalPrice: 299,
    badge: "Homeowner Add-on",
    targetAudience: "homeowner",
    features: [
      "70 plain-English inspection checks across 11 construction stages.",
      "'What to look for' guidance + 'Who can help' (Self, Engineer, Electrician, Plumber).",
      "Status dashboard (OK / Needs fixing / Pending) with photo reference log."
    ],
    fileFormat: ".zip / .xlsx (Microsoft Excel)"
  }
};

export interface OrderPricingBreakdown {
  basePrice: number;
  addonUnitPrice: number;
  addonsSubtotal: number;
  bundle3Discount: number;
  bundle6Discount: number;
  bundleDiscount: number;
  isBundleApplied: boolean;
  isCompleteBundle: boolean;
  totalPriceInRupees: number;
  totalAmountPaise: number;
  bundle3Total: number;
  bundle6Total: number;
}

/**
 * Single authoritative pricing calculator shared across CheckoutModal,
 * create-order, verify-payment, razorpay-webhook, and download verification.
 */
export function calculateOrderPricing(
  productSlug: string,
  addonIds: string[]
): OrderPricingBreakdown {
  const isPro499 = productSlug === "construction-pro-499";
  const productObj = PRODUCTS[productSlug] || PRODUCTS["construction-calculator-pro"];
  const basePrice = productObj.price;
  const validIds = Array.from(new Set(addonIds)).filter((id) => Boolean(ADDON_PRODUCTS[id]));

  const addonUnitPrice = isPro499 ? 199 : 99;
  const bundle3Discount = isPro499 ? 197 : 97;
  const bundle6Discount = isPro499 ? 494 : 194;

  const addonsSubtotal = isPro499
    ? validIds.length * 199
    : validIds.reduce((sum, id) => sum + ADDON_PRODUCTS[id].price, 0);

  const isCompleteBundle = validIds.length >= 6;
  const isBundleApplied = validIds.length >= 3;
  const bundleDiscount = isCompleteBundle
    ? bundle6Discount
    : isBundleApplied
    ? bundle3Discount
    : 0;

  const totalPriceInRupees = basePrice + addonsSubtotal - bundleDiscount;
  return {
    basePrice,
    addonUnitPrice,
    addonsSubtotal,
    bundle3Discount,
    bundle6Discount,
    bundleDiscount,
    isBundleApplied,
    isCompleteBundle,
    totalPriceInRupees,
    totalAmountPaise: Math.round(totalPriceInRupees * 100),
    bundle3Total: basePrice + addonUnitPrice * 3 - bundle3Discount,
    bundle6Total: basePrice + addonUnitPrice * 6 - bundle6Discount,
  };
}

