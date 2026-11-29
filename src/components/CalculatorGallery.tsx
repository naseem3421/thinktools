"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ZoomIn,
  Play,
  Pause,
  Layers,
  FileSpreadsheet
} from "lucide-react";

export interface CalculatorScreenshot {
  id: string;
  tabNumber: number;
  tabName: string;
  shortLabel: string;
  category: "start" | "measure" | "budget" | "track" | "rates" | "overview";
  categoryLabel: string;
  headline: string;
  subtitle: string;
  imageSrc: string;
  thumbSrc?: string;
  altText: string;
  keyMetric: string;
}

export const CALCULATOR_SCREENSHOTS: CalculatorScreenshot[] = [
  {
    id: "01-start-here",
    tabNumber: 1,
    tabName: "01. Start Here",
    shortLabel: "01. Start Here",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Interactive navigation hub for all 40 tabs",
    subtitle: "Switch between Beginner and Pro mode with live progress ticks",
    imageSrc: "/screenshots/all_sheets/01_Start_Here.png?v=2",
    altText: "Tab 01 Start Here - Interactive navigation hub for all 40 tabs",
    keyMetric: "40 connected tabs, Beginner/Pro mode switcher, status roadmap"
  },
  {
    id: "02-quick-start",
    tabNumber: 2,
    tabName: "02. Quick Start",
    shortLabel: "02. Quick Start",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Answer 6 simple questions to initialize your project",
    subtitle: "Sets up area, budget, city rates, and measurement units in under 2 minutes",
    imageSrc: "/screenshots/all_sheets/02_Quick_Start.png?v=2",
    altText: "Tab 02 Quick Start - Answer 6 simple questions to initialize your project",
    keyMetric: "Feet/Inches or Metres toggle, instant project setup"
  },
  {
    id: "03-quick-estimate",
    tabNumber: 3,
    tabName: "03. Quick Estimate",
    shortLabel: "03. Quick Estimate",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Instant 60-second rough budget & thumb-rule material quantities",
    subtitle: "Calculates cement, steel, sand, and aggregate based on built-up area",
    imageSrc: "/screenshots/all_sheets/03_Quick_Estimate.png?v=2",
    altText: "Tab 03 Quick Estimate - Instant 60-second rough budget & material quantities",
    keyMetric: "Thumb-rule quantities, Basic/Standard/Premium rates"
  },
  {
    id: "04-setup",
    tabNumber: 4,
    tabName: "04. Setup",
    shortLabel: "04. Setup",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Configure project parameters, company info & contingency",
    subtitle: "Custom branding, GST details, and unit conversion settings",
    imageSrc: "/screenshots/all_sheets/04_Setup.png?v=2",
    altText: "Tab 04 Setup - Configure project parameters, company info & contingency",
    keyMetric: "Custom logo & company details, 10% contingency buffer"
  },
  {
    id: "05-room-area",
    tabNumber: 5,
    tabName: "05. Room Area",
    shortLabel: "05. Room Area",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Enter room dimensions once — auto-calculates carpet & built-up area",
    subtitle: "Supports up to 12 rooms with automatic sq ft to sq m conversion",
    imageSrc: "/screenshots/all_sheets/05_Room_Area.png?v=2",
    altText: "Tab 05 Room Area - Enter room dimensions once auto-calculates carpet area",
    keyMetric: "12 custom rooms, automatic carpet & plinth area rollups"
  },
  {
    id: "06-earthwork",
    tabNumber: 6,
    tabName: "06. Earthwork",
    shortLabel: "06. Earthwork",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Excavation volumes for foundations, trenches & soil cart-away",
    subtitle: "Calculates pit dimensions, safety margins, and excavation labor",
    imageSrc: "/screenshots/all_sheets/06_Earthwork.png?v=2",
    altText: "Tab 06 Earthwork - Excavation volumes for foundations and trenches",
    keyMetric: "Trench & footing excavation volume in cu.ft / cu.m"
  },
  {
    id: "07-paint-and-tiles",
    tabNumber: 7,
    tabName: "07. Paint & Tiles",
    shortLabel: "07. Paint & Tiles",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Wall & floor finishes with openings deducted automatically",
    subtitle: "Calculates primer litres, emulsion coats, and exact tile box counts",
    imageSrc: "/screenshots/all_sheets/07_Paint_and_Tiles.png?v=2",
    altText: "Tab 07 Paint & Tiles - Wall & floor finishes with openings deducted automatically",
    keyMetric: "Net wall area, 2 coats primer/paint, tile box rollups"
  },
  {
    id: "08-exterior-and-roof",
    tabNumber: 8,
    tabName: "08. Exterior & Roof",
    shortLabel: "08. Exterior & Roof",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Exterior wall weatherproofing & terrace waterproofing coverage",
    subtitle: "Outside perimeter calculation with parapet walls and weather-coat paint",
    imageSrc: "/screenshots/all_sheets/08_Exterior_and_Roof.png?v=2",
    altText: "Tab 08 Exterior & Roof - Exterior wall weatherproofing & terrace waterproofing",
    keyMetric: "External perimeter, weather-proof coating, terrace waterproofing"
  },
  {
    id: "09-concrete",
    tabNumber: 9,
    tabName: "09. Concrete",
    shortLabel: "09. Concrete",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Footings, plinth beams, columns, lintels & roof slab concrete",
    subtitle: "Nominal mix ratios (M15, M20, M25) with dry volume cement, sand & gravel",
    imageSrc: "/screenshots/all_sheets/09_Concrete.png?v=2",
    altText: "Tab 09 Concrete - Footings, plinth beams, columns, lintels & roof slab concrete",
    keyMetric: "Structural RCC member volumes, wet-to-dry conversion"
  },
  {
    id: "10-bricks-and-blocks",
    tabNumber: 10,
    tabName: "10. Bricks & Blocks",
    shortLabel: "10. Bricks & Blocks",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "External 9-inch & internal 4.5-inch wall masonry quantities",
    subtitle: "Supports red clay bricks, fly-ash bricks, and AAC blocks with breakage buffer",
    imageSrc: "/screenshots/all_sheets/10_Bricks_and_Blocks.png?v=2",
    altText: "Tab 10 Bricks & Blocks - External 9-inch & internal 4.5-inch wall masonry",
    keyMetric: "Brick/block tally, mortar mix, cement & sand requirements"
  },
  {
    id: "11-plaster",
    tabNumber: 11,
    tabName: "11. Plaster",
    shortLabel: "11. Plaster",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Internal, external & ceiling plastering cement-sand takeoff",
    subtitle: "12mm, 15mm, and 20mm thicknesses with automatic area linkages",
    imageSrc: "/screenshots/all_sheets/11_Plaster.png?v=2",
    altText: "Tab 11 Plaster - Internal, external & ceiling plastering cement-sand takeoff",
    keyMetric: "Cement bags, fine sand volume, wastage margin"
  },
  {
    id: "12-steel",
    tabNumber: 12,
    tabName: "12. Steel",
    shortLabel: "12. Steel",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "IS:1786 rebar steel calculation across 8mm to 25mm diameters",
    subtitle: "Calculates total weight in kg and metric tonnes with cutting wastage",
    imageSrc: "/screenshots/all_sheets/12_Steel.png?v=2",
    altText: "Tab 12 Steel - IS:1786 rebar steel calculation across 8mm to 25mm diameters",
    keyMetric: "D²/162 weight formula, total tonnes, cutting buffer"
  },
  {
    id: "13-services",
    tabNumber: 13,
    tabName: "13. Services",
    shortLabel: "13. Services",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Plumbing points & electrical switches/fixtures cost tally",
    subtitle: "Room-by-room count of electrical points, plumbing inlets, and drainage",
    imageSrc: "/screenshots/all_sheets/13_Services.png?v=2",
    altText: "Tab 13 Services - Plumbing points & electrical switches cost tally",
    keyMetric: "Light/power points, sanitary fittings, piping cost"
  },
  {
    id: "14-doors-and-windows",
    tabNumber: 14,
    tabName: "14. Doors & Windows",
    shortLabel: "14. Doors & Windows",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Complete schedule of doors, windows, ventilators & hardware",
    subtitle: "Itemized dimensions, material types (teak, UPVC, aluminium) and unit rates",
    imageSrc: "/screenshots/all_sheets/14_Doors_and_Windows.png?v=2",
    altText: "Tab 14 Doors & Windows - Complete schedule of doors, windows & ventilators",
    keyMetric: "Door/window schedule, hardware fittings, total joinery cost"
  },
  {
    id: "15-additional-works",
    tabNumber: 15,
    tabName: "15. Additional Works",
    shortLabel: "15. Additional Works",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "The critical extras most estimates miss: Sump, septic, boundary & borewell",
    subtitle: "Underground water tank, compound wall, main gate, and rainwater harvesting",
    imageSrc: "/screenshots/all_sheets/15_Additional_Works.png?v=2",
    altText: "Tab 15 Additional Works - Sump, septic, boundary wall, gates & borewell",
    keyMetric: "Compound wall, 8,000L sump, septic tank, borewell cost"
  },
  {
    id: "16-material-compare",
    tabNumber: 16,
    tabName: "16. Material Compare",
    shortLabel: "16. Material Compare",
    category: "budget",
    categoryLabel: "Cost & Budget",
    headline: "Side-by-side trade-off matrix: Red Bricks vs AAC vs Fly-Ash",
    subtitle: "Direct comparison on total cost, execution speed, mortar savings, and weight",
    imageSrc: "/screenshots/all_sheets/16_Material_Compare.png?v=2",
    altText: "Tab 16 Material Compare - Side-by-side trade-off matrix: Red Bricks vs AAC vs Fly-Ash",
    keyMetric: "Cost vs speed trade-offs, structural dead-load comparison"
  },
  {
    id: "17-cost-estimate",
    tabNumber: 17,
    tabName: "17. Cost Estimate",
    shortLabel: "17. Cost Estimate",
    category: "budget",
    categoryLabel: "Cost & Budget",
    headline: "Master cost estimate itemized across 20 lines with contingency",
    subtitle: "Calculates total project cost, cost per sq ft, and 10% contingency buffer",
    imageSrc: "/screenshots/all_sheets/17_Cost_Estimate.png?v=2",
    altText: "Tab 17 Cost Estimate - Master cost estimate itemized across 20 lines with contingency",
    keyMetric: "Subtotal, 10% contingency, GST, total cost per sq ft"
  },
  {
    id: "18-room-costs",
    tabNumber: 18,
    tabName: "18. Room Costs",
    shortLabel: "18. Room Costs",
    category: "budget",
    categoryLabel: "Cost & Budget",
    headline: "Room-by-room finishing cost breakdown & percentage share",
    subtitle: "Automatically rolls up tiles, paint, doors, and electricals per room",
    imageSrc: "/screenshots/all_sheets/18_Room_Costs.png?v=2",
    altText: "Tab 18 Room Costs - Room-by-room finishing cost breakdown & percentage share",
    keyMetric: "Individual room expenditure, finish cost distribution"
  },
  {
    id: "19-stage-budget",
    tabNumber: 19,
    tabName: "19. Stage Budget",
    shortLabel: "19. Stage Budget",
    category: "budget",
    categoryLabel: "Cost & Budget",
    headline: "9-stage milestone budget allocations with variance warnings",
    subtitle: "Compares target percentage share vs calculated cost from foundation to handover",
    imageSrc: "/screenshots/all_sheets/19_Stage_Budget.png?v=2",
    altText: "Tab 19 Stage Budget - 9-stage milestone budget allocations with variance warnings",
    keyMetric: "9 milestone stages, target share vs actual estimate"
  },
  {
    id: "20-what-if",
    tabNumber: 20,
    tabName: "20. What-If",
    shortLabel: "20. What-If",
    category: "budget",
    categoryLabel: "Cost & Budget",
    headline: "Price-rise sensitivity simulator: Test ±5% to ±20% rate fluctuations",
    subtitle: "Instantly see how rising steel, cement, or labour rates impact total budget",
    imageSrc: "/screenshots/all_sheets/20_What_If.png?v=2",
    altText: "Tab 20 What-If - Price-rise sensitivity simulator",
    keyMetric: "Material escalation impact, financial headroom buffer"
  },
  {
    id: "21-cash-flow",
    tabNumber: 21,
    tabName: "21. Cash Flow",
    shortLabel: "21. Cash Flow",
    category: "track",
    categoryLabel: "Buy, Track & Approve",
    headline: "Month-by-month cash outflow forecast based on construction pace",
    subtitle: "Know exactly how much liquid cash you need for the next 30, 60, and 90 days",
    imageSrc: "/screenshots/all_sheets/21_Cash_Flow.png?v=2",
    altText: "Tab 21 Cash Flow - Month-by-month cash outflow forecast",
    keyMetric: "Monthly capital requirement, cash demand projections"
  },
  {
    id: "22-stage-checklist",
    tabNumber: 22,
    tabName: "22. Stage Checklist",
    shortLabel: "22. Stage Checklist",
    category: "track",
    categoryLabel: "Buy, Track & Approve",
    headline: "Mandatory quality & stage-gate sign-off checks before releasing payments",
    subtitle: "Inspect concrete curing, rebar binding, waterproofing, and plumb before paying",
    imageSrc: "/screenshots/all_sheets/22_Stage_Checklist.png?v=2",
    altText: "Tab 22 Stage Checklist - Mandatory quality checks before releasing payments",
    keyMetric: "Quality gate approvals, contractor payment clearance"
  },
  {
    id: "23-order-list",
    tabNumber: 23,
    tabName: "23. Order List",
    shortLabel: "23. Order List",
    category: "track",
    categoryLabel: "Buy, Track & Approve",
    headline: "Consolidated procurement list with stage-wise delivery schedules",
    subtitle: "Exact bags of cement, truckloads of sand, and tonnes of steel with wastage margins",
    imageSrc: "/screenshots/all_sheets/23_Order_List.png?v=2",
    altText: "Tab 23 Order List - Consolidated procurement list with delivery schedules",
    keyMetric: "Procurement quantities with wastage buffers & supplier tags"
  },
  {
    id: "24-task-tracker",
    tabNumber: 24,
    tabName: "24. Task Tracker",
    shortLabel: "24. Task Tracker",
    category: "track",
    categoryLabel: "Buy, Track & Approve",
    headline: "Site execution schedule tracking contractor tasks & target dates",
    subtitle: "Automated red highlight alerts for delayed activities and site bottlenecks",
    imageSrc: "/screenshots/all_sheets/24_Task_Tracker.png?v=2",
    altText: "Tab 24 Task Tracker - Site execution schedule tracking contractor tasks",
    keyMetric: "Critical path activities, overdue alert warnings, owner tracking"
  },
  {
    id: "25-permits",
    tabNumber: 25,
    tabName: "25. Permits",
    shortLabel: "25. Permits",
    category: "track",
    categoryLabel: "Buy, Track & Approve",
    headline: "Municipal plan sanction, electricity meter & water connection ledger",
    subtitle: "Tracks statutory approvals, sanction reference numbers, and government fees",
    imageSrc: "/screenshots/all_sheets/25_Permits.png?v=2",
    altText: "Tab 25 Permits - Municipal plan sanction, electricity meter & water connection",
    keyMetric: "Permit tracking, sanction reference numbers, regulatory fees"
  },
  {
    id: "26-rates",
    tabNumber: 26,
    tabName: "26. Rates",
    shortLabel: "26. Rates",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Central database of 16 key material and labour rates",
    subtitle: "Update once here — all 40 sheets throughout the workbook update dynamically",
    imageSrc: "/screenshots/all_sheets/26_Rates.png?v=2",
    altText: "Tab 26 Rates - Central database of 16 key material and labour rates",
    keyMetric: "Single-point rate master, 90-day rate staleness warning"
  },
  {
    id: "27-rate-sets",
    tabNumber: 27,
    tabName: "27. Rate Sets",
    shortLabel: "27. Rate Sets",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Indicative benchmark rates for 9 major Indian cities",
    subtitle: "Pre-loaded market rates for Bengaluru, Chennai, Hyderabad, Mumbai, Delhi, and more",
    imageSrc: "/screenshots/all_sheets/27_Rate_Sets.png?v=2",
    altText: "Tab 27 Rate Sets - Indicative benchmark rates for 9 major Indian cities",
    keyMetric: "9 metro rate profiles, realistic regional cost baselines"
  },
  {
    id: "28-rate-quotes",
    tabNumber: 28,
    tabName: "28. Rate Quotes",
    shortLabel: "28. Rate Quotes",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Side-by-side comparison ledger evaluating competing supplier quotes",
    subtitle: "Compares base rates, delivery freight, GST, and unloading charges",
    imageSrc: "/screenshots/all_sheets/28_Rate_Quotes.png?v=2",
    altText: "Tab 28 Rate Quotes - Side-by-side comparison evaluating competing supplier quotes",
    keyMetric: "True net delivered cost comparison across suppliers"
  },
  {
    id: "29-assumptions",
    tabNumber: 29,
    tabName: "29. Assumptions",
    shortLabel: "29. Assumptions",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Transparent civil engineering dry-volume ratios & consumption standards",
    subtitle: "Full technical audit trail of concrete mixes, mortar splits, and steel densities",
    imageSrc: "/screenshots/all_sheets/29_Assumptions.png?v=2",
    altText: "Tab 29 Assumptions - Civil engineering dry-volume ratios & standards",
    keyMetric: "IS code standards, dry-to-wet volume coefficients"
  },
  {
    id: "30-terms-and-disclaimer",
    tabNumber: 30,
    tabName: "30. Terms & Disclaimer",
    shortLabel: "30. Terms & Disclaimer",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Scope of use, licensing boundaries, and engineering disclaimers",
    subtitle: "Clear guidelines on preliminary budgeting versus licensed structural drawings",
    imageSrc: "/screenshots/all_sheets/30_Terms_and_Disclaimer.png?v=2",
    altText: "Tab 30 Terms & Disclaimer - Scope of use and licensing terms",
    keyMetric: "Single-user license terms, professional advisory guidelines"
  },
  {
    id: "31-starter-plans",
    tabNumber: 31,
    tabName: "31. Starter Plans",
    shortLabel: "31. Starter Plans",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Pre-engineered starter plans for 2BHK, 3BHK, Villa & Renovation",
    subtitle: "Populates rooms, concrete, steel, bricks, and paint in under 30 seconds",
    imageSrc: "/screenshots/all_sheets/31_Starter_Plans.png?v=2",
    altText: "Tab 31 Starter Plans - Pre-engineered starter plans for 2BHK, 3BHK, Villa & Renovation",
    keyMetric: "4 instant starter models: 2BHK, 3BHK, Duplex Villa, Remodel"
  },
  {
    id: "32-dashboard",
    tabNumber: 32,
    tabName: "32. Dashboard",
    shortLabel: "32. Dashboard",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Executive project dashboard: Live KPIs, cost doughnut & spend charts",
    subtitle: "Complete visual summary of material vs labour costs, headroom gauge, and progress",
    imageSrc: "/screenshots/all_sheets/32_Dashboard.png?v=2",
    altText: "Tab 32 Dashboard - Executive project dashboard with live KPIs and charts",
    keyMetric: "Live spend rollups, cost breakdown chart, balance headroom"
  },
  {
    id: "33-client-report",
    tabNumber: 33,
    tabName: "33. Client Report",
    shortLabel: "33. Client Report",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "One-page A4 executive summary ready for clients, banks or family",
    subtitle: "Displays project scope, cost per sq ft, stage split, and primary material totals",
    imageSrc: "/screenshots/all_sheets/33_Client_Report.png?v=2",
    altText: "Tab 33 Client Report - One-page A4 executive summary ready for clients",
    keyMetric: "Print-ready A4 executive brief with your company header"
  },
  {
    id: "34-bill-check",
    tabNumber: 34,
    tabName: "34. Bill Check",
    shortLabel: "34. Bill Check",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Contractor bill auditing tool: Catch overcharges before releasing money",
    subtitle: "Compares contractor's claimed quantities against calculated norms with 5% tolerance",
    imageSrc: "/screenshots/all_sheets/34_Bill_Check.png?v=2",
    altText: "Tab 34 Bill Check - Contractor bill auditing tool with 5% tolerance",
    keyMetric: "Automated red alert when claims exceed calculated norms by >5%"
  },
  {
    id: "35-projects",
    tabNumber: 35,
    tabName: "35. Projects",
    shortLabel: "35. Projects",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Multi-site portfolio tracker managing up to 5 concurrent construction jobs",
    subtitle: "Track client budgets, ongoing disbursements, and profitability per project",
    imageSrc: "/screenshots/all_sheets/35_Projects.png?v=2",
    altText: "Tab 35 Projects - Multi-site portfolio tracker managing up to 5 concurrent jobs",
    keyMetric: "5-site simultaneous portfolio overview, budget utilization %"
  },
  {
    id: "36-bids",
    tabNumber: 36,
    tabName: "36. Bids",
    shortLabel: "36. Bids",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Contractor tender comparison matrix analyzing 3 competitive bids",
    subtitle: "Evaluates item rates across masonry, RCC, plaster, and finishes side-by-side",
    imageSrc: "/screenshots/all_sheets/36_Bids.png?v=2",
    altText: "Tab 36 Bids - Contractor tender comparison matrix analyzing 3 bids",
    keyMetric: "Identifies lowest bidder per scope, calculates net contractor savings"
  },
  {
    id: "37-payments",
    tabNumber: 37,
    tabName: "37. Payments",
    shortLabel: "37. Payments",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Milestone payment ledger logging disbursements & retention money",
    subtitle: "Records payment dates, mode of transfer, approved variations, and contractor balances",
    imageSrc: "/screenshots/all_sheets/37_Payments.png?v=2",
    altText: "Tab 37 Payments - Milestone payment ledger logging disbursements",
    keyMetric: "Paid-to-date tracking, retention buffer, outstanding balance"
  },
  {
    id: "38-timeline",
    tabNumber: 38,
    tabName: "38. Timeline",
    shortLabel: "38. Timeline",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Construction phase Gantt-style schedule & critical path milestones",
    subtitle: "Monitors planned vs actual dates from excavation to final paint & handover",
    imageSrc: "/screenshots/all_sheets/38_Timeline.png?v=2",
    altText: "Tab 38 Timeline - Construction phase schedule & critical path milestones",
    keyMetric: "Phase durations, critical path tracking, days remaining"
  },
  {
    id: "39-quotation",
    tabNumber: 39,
    tabName: "39. Quotation",
    shortLabel: "39. Quotation",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Professional print-ready Bill of Quantities (BOQ) proposal for clients",
    subtitle: "Complete itemized quotation with payment terms, GST, and 30-day validity",
    imageSrc: "/screenshots/all_sheets/39_Quotation.png?v=2",
    altText: "Tab 39 Quotation - Professional print-ready BOQ proposal for clients",
    keyMetric: "Clean client proposal, terms of payment, printable format"
  },
  {
    id: "40-rate-library",
    tabNumber: 40,
    tabName: "40. Rate Library",
    shortLabel: "40. Rate Library",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Historical price reference archive across past suppliers & cities",
    subtitle: "Quickly look up past quotation rates to negotiate with current suppliers",
    imageSrc: "/screenshots/all_sheets/40_Rate_Library.png?v=2",
    altText: "Tab 40 Rate Library - Historical price reference archive across suppliers",
    keyMetric: "Searchable supplier rate history, city-wise pricing archive"
  }
];

const CATEGORIES = [
  { id: "all", label: "All 40 Sheets" },
  { id: "start", label: "Part 1: Start (1–4)" },
  { id: "measure", label: "Part 2: Quantities (5–15)" },
  { id: "budget", label: "Part 3: Budget (16–20)" },
  { id: "track", label: "Part 4: Track (21–25)" },
  { id: "rates", label: "Part 5: Rates (26–31)" },
  { id: "overview", label: "Part 6: Reports (32–40)" },
] as const;

interface CalculatorGalleryProps {
  onUnlockClick?: () => void;
  className?: string;
  price?: number;
}

export default function CalculatorGallery({ onUnlockClick, className, price = 299 }: CalculatorGalleryProps = {}) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const tabsContainerRef = useRef<HTMLDivElement | null>(null);
  const thumbsContainerRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const isSwipingRef = useRef<boolean>(false);
  const lastTapRef = useRef<number>(0);
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartScaleRef = useRef<number>(1);
  const isPinchingRef = useRef<boolean>(false);

  const isZoomed = zoomScale > 1.05;

  const filteredScreenshots = selectedCategory === "all"
    ? CALCULATOR_SCREENSHOTS
    : CALCULATOR_SCREENSHOTS.filter((s) => s.category === selectedCategory);

  const currentItem = CALCULATOR_SCREENSHOTS[activeIndex] || CALCULATOR_SCREENSHOTS[0];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % CALCULATOR_SCREENSHOTS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + CALCULATOR_SCREENSHOTS.length) % CALCULATOR_SCREENSHOTS.length);
  };

  // Auto-slide every 3.5 seconds
  useEffect(() => {
    if (!isAutoPlay || isHovered || isModalOpen) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CALCULATOR_SCREENSHOTS.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [isAutoPlay, isHovered, isModalOpen]);

  // Keep active tab & thumbnail smoothly visible without moving window scroll
  useEffect(() => {
    const tabsContainer = tabsContainerRef.current;
    if (tabsContainer && tabsContainer.scrollWidth > tabsContainer.clientWidth) {
      const activeBtn = tabsContainer.querySelector<HTMLButtonElement>(`[data-index="${activeIndex}"]`);
      if (activeBtn) {
        tabsContainer.scrollTo({
          left: activeBtn.offsetLeft - tabsContainer.clientWidth / 2 + activeBtn.offsetWidth / 2,
          behavior: "smooth"
        });
      }
    }

    const thumbsContainer = thumbsContainerRef.current;
    if (thumbsContainer && thumbsContainer.scrollWidth > thumbsContainer.clientWidth) {
      const activeThumb = thumbsContainer.querySelector<HTMLButtonElement>(`[data-thumb-index="${activeIndex}"]`);
      if (activeThumb) {
        thumbsContainer.scrollTo({
          left: activeThumb.offsetLeft - thumbsContainer.clientWidth / 2 + activeThumb.offsetWidth / 2,
          behavior: "smooth"
        });
      }
    }
  }, [activeIndex]);

  // Reset lightbox zoom whenever slide changes or modal closes
  useEffect(() => {
    setZoomScale(1);
  }, [activeIndex, isModalOpen]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  // Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    isSwipingRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const deltaX = touchStartXRef.current - e.touches[0].clientX;
    const deltaY = touchStartYRef.current - e.touches[0].clientY;

    if (Math.abs(deltaX) > 20 && Math.abs(deltaX) > Math.abs(deltaY)) {
      isSwipingRef.current = true;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const deltaX = touchStartXRef.current - touchEndX;
    const deltaY = touchStartYRef.current - touchEndY;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 35) {
      if (deltaX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }

    touchStartXRef.current = null;
    touchStartYRef.current = null;

    setTimeout(() => {
      isSwipingRef.current = false;
    }, 100);
  };

  return (
    <div
      id="calculator-gallery"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`w-full max-w-2xl mx-auto rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden relative group transition-all duration-300 hover:border-slate-700 ${className || ""}`}
    >
      {/* Top Window Bar (Mac Chrome style) */}
      <div className="px-3 sm:px-4 py-2 sm:py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <div className="flex gap-1 sm:gap-1.5 shrink-0">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-500 inline-block" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-500 inline-block" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-500 inline-block" />
          </div>
          <span className="text-amber-400 font-mono font-bold ml-1 sm:ml-2 text-[10px] sm:text-[11px] flex items-center gap-1 sm:gap-1.5 shrink-0">
            <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
            {currentItem.tabName}
          </span>
          <span className="text-slate-500 hidden md:inline text-[11px] truncate max-w-[200px]">
            · {currentItem.headline}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Auto-Slide Toggle Button */}
          <button
            type="button"
            onClick={() => setIsAutoPlay((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-1.5 min-[360px]:px-2 py-1 rounded text-[10px] sm:text-[11px] font-medium border transition-colors cursor-pointer shrink-0 ${
              isAutoPlay
                ? "bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20"
                : "bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200 hover:bg-slate-700"
            }`}
            title={isAutoPlay ? "Pause Auto-Slide" : "Resume Auto-Slide"}
          >
            {isAutoPlay ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-slate-400" />}
            <span className="text-[9px] min-[360px]:text-[10px] sm:text-[11px]">{isAutoPlay ? "Auto-play" : "Paused"}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-1 sm:gap-1.5 px-1.5 min-[360px]:px-2 py-1 sm:px-2.5 sm:py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] sm:text-[11px] font-medium border border-slate-700 transition-colors cursor-pointer shrink-0"
          >
            <Maximize2 className="w-3 h-3 text-amber-400" />
            <span className="hidden min-[360px]:inline">Full Screen</span>
            <span className="min-[360px]:hidden">Expand</span>
          </button>
        </div>
      </div>

      {/* Category Quick-Jump Chips */}
      <div className="bg-slate-950 px-2 sm:px-3 py-1.5 border-b border-slate-800/80 flex items-center gap-1 overflow-x-auto scrollbar-none text-[10px]">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setSelectedCategory(cat.id);
              if (cat.id !== "all") {
                const firstMatch = CALCULATOR_SCREENSHOTS.findIndex((s) => s.category === cat.id);
                if (firstMatch !== -1) setActiveIndex(firstMatch);
              }
            }}
            className={`px-2 py-0.5 rounded-full font-medium transition-colors shrink-0 cursor-pointer ${
              selectedCategory === cat.id
                ? "bg-amber-400/20 text-amber-300 border border-amber-400/40"
                : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Tab Selector Pills (Touch-scrollable with overscroll-x-contain across all 40 tabs) */}
      <div
        ref={tabsContainerRef}
        className="bg-slate-900/60 border-b border-slate-800 px-2 sm:px-2.5 py-1.5 sm:py-2 flex items-center gap-1 sm:gap-1.5 overflow-x-auto text-xs font-medium scrollbar-none touch-pan-x overscroll-x-contain"
      >
        {CALCULATOR_SCREENSHOTS.map((item, idx) => (
          <button
            key={item.id}
            data-index={idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg text-[10px] sm:text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1 ${
              activeIndex === idx
                ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/25 scale-[1.02]"
                : "bg-slate-800/90 hover:bg-slate-700/80 text-slate-300 border border-slate-700/60"
            }`}
          >
            <span>{item.shortLabel}</span>
          </button>
        ))}
      </div>

      {/* Screenshot Display Area with Touch Swipe & Prev/Next Controls */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative aspect-[16/10] bg-slate-950 flex items-center justify-center overflow-hidden touch-pan-y select-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={currentItem.id}
          src={currentItem.imageSrc}
          alt={currentItem.altText}
          width={1280}
          height={800}
          draggable={false}
          fetchPriority="auto"
          decoding="async"
          onClick={() => {
            if (!isSwipingRef.current) {
              setIsModalOpen(true);
            }
          }}
          className="w-full h-full object-contain cursor-zoom-in transition-opacity duration-200"
        />

        {/* Prev Button */}
        <button
          type="button"
          onClick={handlePrev}
          className="absolute left-2 sm:left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900/85 hover:bg-amber-500 hover:text-slate-950 text-white border border-slate-700 flex items-center justify-center shadow-lg transition-all cursor-pointer backdrop-blur-xs"
          title="Previous Screenshot"
        >
          <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={handleNext}
          className="absolute right-2 sm:right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900/85 hover:bg-amber-500 hover:text-slate-950 text-white border border-slate-700 flex items-center justify-center shadow-lg transition-all cursor-pointer backdrop-blur-xs"
          title="Next Screenshot"
        >
          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>

        {/* Click to zoom pill */}
        <div
          onClick={() => setIsModalOpen(true)}
          className="absolute bottom-2 sm:bottom-2.5 right-2 sm:right-2.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-slate-950/85 backdrop-blur-md border border-slate-700 text-white text-[10px] sm:text-[11px] font-semibold opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 cursor-pointer shadow-lg"
        >
          <ZoomIn className="w-3 h-3 text-amber-400" />
          <span>Zoom</span>
        </div>
      </div>

      {/* Bottom Caption Bar */}
      <div className="px-3 sm:px-3.5 py-2 sm:py-2.5 bg-slate-900/90 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 text-xs">
        <div className="min-w-0">
          <span className="text-white font-bold text-xs leading-snug block sm:inline">{currentItem.headline}</span>
          <span className="text-slate-400 ml-2 hidden sm:inline text-[11px]">{currentItem.subtitle}</span>
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 min-w-0">
          <span className="text-emerald-400 font-mono text-[10px] sm:text-[11px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 whitespace-normal break-words leading-snug">
            {currentItem.keyMetric}
          </span>
          <span className="text-[10px] sm:text-[11px] text-amber-400 font-mono font-bold shrink-0">
            {activeIndex + 1} / {CALCULATOR_SCREENSHOTS.length}
          </span>
        </div>
      </div>

      {/* Mini-Thumbnail Strip (Smooth swipeable row on mobile & desktop across all 40 tabs) */}
      <div
        ref={thumbsContainerRef}
        className="p-1.5 sm:p-2 bg-slate-950 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto scrollbar-none touch-pan-x"
      >
        {CALCULATOR_SCREENSHOTS.map((item, idx) => (
          <button
            key={item.id}
            data-thumb-index={idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`relative rounded-md overflow-hidden border transition-all cursor-pointer aspect-[16/10] bg-slate-900 w-16 sm:w-20 shrink-0 ${
              activeIndex === idx
                ? "border-amber-400 ring-2 ring-amber-400/40 scale-[1.05]"
                : "border-slate-800 opacity-60 hover:opacity-100 hover:border-slate-600"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.thumbSrc || item.imageSrc}
              alt={item.altText}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute bottom-0 inset-x-0 bg-slate-950/90 text-[8px] font-mono text-center text-amber-300 py-0.5 truncate px-0.5">
              Tab {item.tabNumber < 10 ? `0${item.tabNumber}` : item.tabNumber}
            </span>
          </button>
        ))}
      </div>

      {/* FULL-SCREEN HIGH-RESOLUTION LIGHTBOX MODAL */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-3xl max-w-6xl w-full h-[86vh] sm:h-[88vh] overflow-hidden flex flex-col shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-3.5 sm:px-5 py-2.5 sm:py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <span className="text-[10px] sm:text-xs font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 sm:px-2.5 py-0.5 rounded shrink-0">
                  Tab {currentItem.tabNumber < 10 ? `0${currentItem.tabNumber}` : currentItem.tabNumber} · {currentItem.tabName}
                </span>
                <h3 className="text-xs sm:text-base font-bold text-white truncate">
                  {currentItem.headline}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {onUnlockClick && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false);
                      onUnlockClick();
                    }}
                    className="px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all cursor-pointer hidden sm:inline-flex items-center gap-1.5"
                  >
                    <span>Download All 40 Tabs (₹{price})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handlePrev}
                  className="p-1 sm:p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
                  title="Previous Screenshot (Left Arrow)"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="p-1 sm:p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
                  title="Next Screenshot (Right Arrow)"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 sm:p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors ml-1 sm:ml-2 cursor-pointer"
                  title="Close Lightbox (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Image Body - Cropped High-Res View with Pinch to Zoom & Double Tap */}
            <div className="relative flex-1 overflow-hidden bg-slate-950 flex flex-col">
              <div
                onTouchStart={(e) => {
                  if (e.touches.length === 2) {
                    const dx = e.touches[0].clientX - e.touches[1].clientX;
                    const dy = e.touches[0].clientY - e.touches[1].clientY;
                    pinchStartDistRef.current = Math.hypot(dx, dy);
                    pinchStartScaleRef.current = zoomScale;
                    isPinchingRef.current = true;
                  } else if (e.touches.length === 1) {
                    isPinchingRef.current = false;
                    handleTouchStart(e);
                  }
                }}
                onTouchMove={(e) => {
                  if (e.touches.length === 2 && pinchStartDistRef.current) {
                    const dx = e.touches[0].clientX - e.touches[1].clientX;
                    const dy = e.touches[0].clientY - e.touches[1].clientY;
                    const dist = Math.hypot(dx, dy);
                    const nextScale = Math.min(2.6, Math.max(1, pinchStartScaleRef.current * (dist / pinchStartDistRef.current)));
                    setZoomScale(nextScale);
                  } else if (e.touches.length === 1 && !isPinchingRef.current) {
                    handleTouchMove(e);
                  }
                }}
                onTouchEnd={(e) => {
                  if (isPinchingRef.current) {
                    if (e.touches.length < 2) {
                      pinchStartDistRef.current = null;
                      setTimeout(() => {
                        isPinchingRef.current = false;
                      }, 120);
                    }
                    return;
                  }

                  if (!isZoomed) {
                    handleTouchEnd(e);
                  } else {
                    touchStartXRef.current = null;
                    touchStartYRef.current = null;
                  }

                  if (!isSwipingRef.current) {
                    const now = Date.now();
                    if (now - lastTapRef.current < 320) {
                      setZoomScale((prev) => (prev > 1.05 ? 1 : 2));
                      lastTapRef.current = 0;
                    } else {
                      lastTapRef.current = now;
                    }
                  }
                }}
                onDoubleClick={() => setZoomScale((prev) => (prev > 1.05 ? 1 : 2))}
                className={`flex-1 overflow-auto p-1.5 sm:p-4 flex select-none ${
                  isZoomed
                    ? "items-start justify-start touch-pan-x touch-pan-y cursor-zoom-out"
                    : "items-center justify-center touch-pan-y cursor-zoom-in"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={`${currentItem.id}-${isZoomed ? "zoomed" : "fit"}`}
                  src={currentItem.imageSrc}
                  alt={currentItem.altText}
                  draggable={false}
                  decoding="sync"
                  style={{
                    imageRendering: "-webkit-optimize-contrast",
                    ...(isZoomed
                      ? { width: `${Math.round(zoomScale * 100)}%`, maxWidth: "none", height: "auto" }
                      : {}),
                  }}
                  className={
                    isZoomed
                      ? "rounded-lg border border-slate-800 shadow-2xl"
                      : "max-w-full max-h-full object-contain rounded-lg sm:rounded-xl border border-slate-800 shadow-2xl"
                  }
                />
              </div>

              {/* Pinch or Double Tap to Zoom Pill Indicator */}
              <button
                type="button"
                onClick={() => setZoomScale((prev) => (prev > 1.05 ? 1 : 2))}
                className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-4 px-2.5 py-1 rounded-full bg-slate-900/90 hover:bg-slate-800 backdrop-blur-md border border-amber-400/50 text-amber-300 text-[10px] sm:text-xs font-bold flex items-center gap-1.5 shadow-lg cursor-pointer z-10"
              >
                <ZoomIn className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>
                  {isZoomed
                    ? `Tap to Reset (${Math.round(zoomScale * 100)}%)`
                    : "Pinch or Double Tap to Zoom"}
                </span>
              </button>
            </div>

            {/* Modal Footer Description */}
            <div className="px-3.5 sm:px-5 py-2.5 sm:py-3 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 text-xs">
              <div className="truncate">
                <span className="text-white font-bold">{currentItem.headline}</span>
                <span className="text-slate-400 ml-2 hidden sm:inline">{currentItem.subtitle}</span>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <span className="text-emerald-400 font-mono text-[10px] sm:text-[11px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {currentItem.keyMetric}
                </span>
                <span className="text-[10px] sm:text-[11px] text-amber-400 font-mono font-semibold">
                  Sheet {activeIndex + 1} of {CALCULATOR_SCREENSHOTS.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
