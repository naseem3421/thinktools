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
    id: "01-home",
    tabNumber: 1,
    tabName: "01. Home (Part 1)",
    shortLabel: "01. Home (1/2)",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Main project hub with live Estimated Total & budget headroom (Part 1)",
    subtitle: "One-click navigation across all 44 connected tabs",
    imageSrc: "/screenshots/all_sheets/01_Home.png?v=5",
    altText: "Tab 01 Home Part 1 - Main project hub with live Estimated Total & budget headroom",
    keyMetric: "Estimated Total KPI, Headroom vs. Target, section shortcuts"
  },
  {
    id: "01-home-part-2",
    tabNumber: 1,
    tabName: "01. Home (Part 2)",
    shortLabel: "01. Home (2/2)",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Main project hub bottom section: Tracking, Reports & Tools (Part 2)",
    subtitle: "Direct shortcuts to Dashboard, Client Report, Quotation & Site Trackers",
    imageSrc: "/screenshots/all_sheets/01_Home_Part_2.png?v=5",
    altText: "Tab 01 Home Part 2 - Tracking, Reports & Tools shortcuts",
    keyMetric: "Quick links to Bill Check, Timeline, Quotation & Rate Library"
  },
  {
    id: "02-start-here",
    tabNumber: 2,
    tabName: "02. Start Here (Part 1)",
    shortLabel: "02. Start Here (1/2)",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Interactive navigation hub for all 44 tabs (Top Section)",
    subtitle: "Switch between Beginner and Pro mode with live progress ticks",
    imageSrc: "/screenshots/all_sheets/02_Start_Here.png?v=5",
    altText: "Tab 02 Start Here Part 1 - Interactive navigation hub for all 44 tabs",
    keyMetric: "44 connected tabs, Beginner/Pro mode switcher, status roadmap"
  },
  {
    id: "02-start-here-part-2",
    tabNumber: 2,
    tabName: "02. Start Here (Part 2)",
    shortLabel: "02. Start Here (2/2)",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Interactive navigation hub for all 44 tabs (Bottom Section)",
    subtitle: "Complete tab directory, color-coded groups & quick instructions",
    imageSrc: "/screenshots/all_sheets/02_Start_Here_Part_2.png?v=5",
    altText: "Tab 02 Start Here Part 2 - Complete tab directory and instructions",
    keyMetric: "Full tab index, color-coded workflow guide"
  },
  {
    id: "03-quick-start",
    tabNumber: 3,
    tabName: "03. Quick Start (Part 1)",
    shortLabel: "03. Quick Start (1/2)",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Answer 6 simple questions to initialize your project (Part 1)",
    subtitle: "Sets up area, budget, city rates, and measurement units in under 2 minutes",
    imageSrc: "/screenshots/all_sheets/03_Quick_Start.png?v=5",
    altText: "Tab 03 Quick Start Part 1 - Answer 6 simple questions to initialize your project",
    keyMetric: "Feet/Inches or Metres toggle, instant project setup"
  },
  {
    id: "03-quick-start-part-2",
    tabNumber: 3,
    tabName: "03. Quick Start (Part 2)",
    shortLabel: "03. Quick Start (2/2)",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Quick Start bottom section: Recommended next steps (Part 2)",
    subtitle: "Guided tab sequence after entering your project details",
    imageSrc: "/screenshots/all_sheets/03_Quick_Start_Part_2.png?v=5",
    altText: "Tab 03 Quick Start Part 2 - Recommended next steps",
    keyMetric: "Instant starting estimate & guided tab sequence"
  },
  {
    id: "04-quick-estimate",
    tabNumber: 4,
    tabName: "04. Quick Estimate (Part 1)",
    shortLabel: "04. Quick Estimate (1/2)",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Instant 60-second rough budget & thumb-rule material quantities (Part 1)",
    subtitle: "Calculates cement, steel, sand, and aggregate based on built-up area",
    imageSrc: "/screenshots/all_sheets/04_Quick_Estimate.png?v=5",
    altText: "Tab 04 Quick Estimate Part 1 - Instant 60-second rough budget & thumb-rule material quantities",
    keyMetric: "Thumb-rule quantities, Basic/Standard/Premium rates"
  },
  {
    id: "04-quick-estimate-part-2",
    tabNumber: 4,
    tabName: "04. Quick Estimate (Part 2)",
    shortLabel: "04. Quick Estimate (2/2)",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Quick Estimate bottom section: Cost comparison & notes (Part 2)",
    subtitle: "Rough vs. detailed BOQ comparison and finish-level notes",
    imageSrc: "/screenshots/all_sheets/04_Quick_Estimate_Part_2.png?v=5",
    altText: "Tab 04 Quick Estimate Part 2 - Cost comparison & notes",
    keyMetric: "Basic, Standard & Premium finish range comparison"
  },
  {
    id: "05-setup",
    tabNumber: 5,
    tabName: "05. Setup",
    shortLabel: "05. Setup",
    category: "start",
    categoryLabel: "Guided Start",
    headline: "Configure project parameters, company info & contingency",
    subtitle: "Custom branding, GST details, and unit conversion settings",
    imageSrc: "/screenshots/all_sheets/05_Setup.png?v=4",
    altText: "Tab 05 Setup - Configure project parameters, company info & contingency",
    keyMetric: "Custom logo & company details, 10% contingency buffer"
  },
  {
    id: "06-room-area",
    tabNumber: 6,
    tabName: "06. Room Area",
    shortLabel: "06. Room Area",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Enter room dimensions once — auto-calculates carpet & built-up area",
    subtitle: "Supports up to 12 rooms with automatic sq ft to sq m conversion",
    imageSrc: "/screenshots/all_sheets/06_Room_Area.png?v=4",
    altText: "Tab 06 Room Area - Enter room dimensions once — auto-calculates carpet & built-up area",
    keyMetric: "12 custom rooms, automatic carpet & plinth area rollups"
  },
  {
    id: "07-earthwork",
    tabNumber: 7,
    tabName: "07. Earthwork",
    shortLabel: "07. Earthwork",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Excavation volumes for foundations, trenches & soil cart-away",
    subtitle: "Calculates pit dimensions, safety margins, and excavation labor",
    imageSrc: "/screenshots/all_sheets/07_Earthwork.png?v=4",
    altText: "Tab 07 Earthwork - Excavation volumes for foundations, trenches & soil cart-away",
    keyMetric: "Trench & footing excavation volume in cu.ft / cu.m"
  },
  {
    id: "08-paint-and-tiles",
    tabNumber: 8,
    tabName: "08. Paint & Tiles",
    shortLabel: "08. Paint & Tiles",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Wall & floor finishes with openings deducted automatically",
    subtitle: "Calculates primer litres, emulsion coats, and exact tile box counts",
    imageSrc: "/screenshots/all_sheets/08_Paint_and_Tiles.png?v=4",
    altText: "Tab 08 Paint & Tiles - Wall & floor finishes with openings deducted automatically",
    keyMetric: "Net wall area, 2 coats primer/paint, tile box rollups"
  },
  {
    id: "09-exterior-and-roof",
    tabNumber: 9,
    tabName: "09. Exterior & Roof",
    shortLabel: "09. Exterior & Roof",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Exterior wall weatherproofing & terrace waterproofing coverage",
    subtitle: "Outside perimeter calculation with parapet walls and weather-coat paint",
    imageSrc: "/screenshots/all_sheets/09_Exterior_and_Roof.png?v=4",
    altText: "Tab 09 Exterior & Roof - Exterior wall weatherproofing & terrace waterproofing coverage",
    keyMetric: "External perimeter, weather-proof coating, terrace waterproofing"
  },
  {
    id: "10-concrete",
    tabNumber: 10,
    tabName: "10. Concrete",
    shortLabel: "10. Concrete",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Footings, plinth beams, columns, lintels & roof slab concrete",
    subtitle: "Nominal mix ratios (M15, M20, M25) with dry volume cement, sand & gravel",
    imageSrc: "/screenshots/all_sheets/10_Concrete.png?v=4",
    altText: "Tab 10 Concrete - Footings, plinth beams, columns, lintels & roof slab concrete",
    keyMetric: "Structural RCC member volumes, wet-to-dry conversion"
  },
  {
    id: "11-bricks-and-blocks",
    tabNumber: 11,
    tabName: "11. Bricks & Blocks",
    shortLabel: "11. Bricks & Blocks",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "External 9-inch & internal 4.5-inch wall masonry quantities",
    subtitle: "Supports red clay bricks, fly-ash bricks, and AAC blocks with breakage buffer",
    imageSrc: "/screenshots/all_sheets/11_Bricks_and_Blocks.png?v=4",
    altText: "Tab 11 Bricks & Blocks - External 9-inch & internal 4.5-inch wall masonry quantities",
    keyMetric: "Brick/block tally, mortar mix, cement & sand requirements"
  },
  {
    id: "12-plaster",
    tabNumber: 12,
    tabName: "12. Plaster",
    shortLabel: "12. Plaster",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Internal, external & ceiling plastering cement-sand takeoff",
    subtitle: "12mm, 15mm, and 20mm thicknesses with automatic area linkages",
    imageSrc: "/screenshots/all_sheets/12_Plaster.png?v=4",
    altText: "Tab 12 Plaster - Internal, external & ceiling plastering cement-sand takeoff",
    keyMetric: "Cement bags, fine sand volume, wastage margin"
  },
  {
    id: "13-steel",
    tabNumber: 13,
    tabName: "13. Steel",
    shortLabel: "13. Steel",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "IS:1786 rebar steel calculation across 8mm to 25mm diameters",
    subtitle: "Calculates total weight in kg and metric tonnes with cutting wastage",
    imageSrc: "/screenshots/all_sheets/13_Steel.png?v=4",
    altText: "Tab 13 Steel - IS:1786 rebar steel calculation across 8mm to 25mm diameters",
    keyMetric: "D²/162 weight formula, total tonnes, cutting buffer"
  },
  {
    id: "14-services",
    tabNumber: 14,
    tabName: "14. Services",
    shortLabel: "14. Services",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Plumbing points & electrical switches/fixtures cost tally",
    subtitle: "Room-by-room count of electrical points, plumbing inlets, and drainage",
    imageSrc: "/screenshots/all_sheets/14_Services.png?v=4",
    altText: "Tab 14 Services - Plumbing points & electrical switches/fixtures cost tally",
    keyMetric: "Light/power points, sanitary fittings, piping cost"
  },
  {
    id: "15-doors-and-windows",
    tabNumber: 15,
    tabName: "15. Doors & Windows",
    shortLabel: "15. Doors & Windows",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Complete schedule of doors, windows, ventilators & hardware",
    subtitle: "Itemized dimensions, material types (teak, UPVC, aluminium) and unit rates",
    imageSrc: "/screenshots/all_sheets/15_Doors_and_Windows.png?v=4",
    altText: "Tab 15 Doors & Windows - Complete schedule of doors, windows, ventilators & hardware",
    keyMetric: "Door/window schedule, hardware fittings, total joinery cost"
  },
  {
    id: "16-additional-works",
    tabNumber: 16,
    tabName: "16. Additional Works (Part 1)",
    shortLabel: "16. Additional Works (1/2)",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "The critical extras most estimates miss: Sump, septic, boundary & borewell (Part 1)",
    subtitle: "Underground water tank, overhead tank, septic tank & compound wall",
    imageSrc: "/screenshots/all_sheets/16_Additional_Works.png?v=5",
    altText: "Tab 16 Additional Works Part 1 - Sump, septic, boundary & borewell",
    keyMetric: "Compound wall, 8,000L sump, septic tank, borewell cost"
  },
  {
    id: "16-additional-works-part-2",
    tabNumber: 16,
    tabName: "16. Additional Works (Part 2)",
    shortLabel: "16. Additional Works (2/2)",
    category: "measure",
    categoryLabel: "Measure & Quantify",
    headline: "Additional Works continued: Main gate, borewell, rainwater pit & staircase (Part 2)",
    subtitle: "Complete peripheral site items flowing straight into Cost Estimate & Order List",
    imageSrc: "/screenshots/all_sheets/16_Additional_Works_Part_2.png?v=5",
    altText: "Tab 16 Additional Works Part 2 - Gate, borewell, rainwater pit & staircase",
    keyMetric: "Main gate, rainwater harvesting, staircase & extras checklist"
  },
  {
    id: "17-material-compare",
    tabNumber: 17,
    tabName: "17. Material Compare",
    shortLabel: "17. Material Compare",
    category: "budget",
    categoryLabel: "Cost & Budget",
    headline: "Side-by-side trade-off matrix: Red Bricks vs AAC vs Fly-Ash",
    subtitle: "Direct comparison on total cost, execution speed, mortar savings, and weight",
    imageSrc: "/screenshots/all_sheets/17_Material_Compare.png?v=4",
    altText: "Tab 17 Material Compare - Side-by-side trade-off matrix: Red Bricks vs AAC vs Fly-Ash",
    keyMetric: "Cost vs speed trade-offs, structural dead-load comparison"
  },
  {
    id: "18-cost-estimate",
    tabNumber: 18,
    tabName: "18. Cost Estimate",
    shortLabel: "18. Cost Estimate",
    category: "budget",
    categoryLabel: "Cost & Budget",
    headline: "Master cost estimate itemized across 20 lines with contingency",
    subtitle: "Calculates total project cost, cost per sq ft, and 10% contingency buffer",
    imageSrc: "/screenshots/all_sheets/18_Cost_Estimate.png?v=4",
    altText: "Tab 18 Cost Estimate - Master cost estimate itemized across 20 lines with contingency",
    keyMetric: "Subtotal, 10% contingency, GST, total cost per sq ft"
  },
  {
    id: "19-my-extra-works",
    tabNumber: 19,
    tabName: "19. My Extra Works",
    shortLabel: "19. My Extra Works",
    category: "budget",
    categoryLabel: "Cost & Budget",
    headline: "Custom owner-approved extra items & site variations",
    subtitle: "Track scope additions beyond the base plan",
    imageSrc: "/screenshots/all_sheets/19_My_Extra_Works.png?v=4",
    altText: "Tab 19 My Extra Works - Custom owner-approved extra items & site variations",
    keyMetric: "Itemized extra works subtotal linked to Cost Estimate"
  },
  {
    id: "20-room-costs",
    tabNumber: 20,
    tabName: "20. Room Costs",
    shortLabel: "20. Room Costs",
    category: "budget",
    categoryLabel: "Cost & Budget",
    headline: "Room-by-room finishing cost breakdown & percentage share",
    subtitle: "Automatically rolls up tiles, paint, doors, and electricals per room",
    imageSrc: "/screenshots/all_sheets/20_Room_Costs.png?v=4",
    altText: "Tab 20 Room Costs - Room-by-room finishing cost breakdown & percentage share",
    keyMetric: "Individual room expenditure, finish cost distribution"
  },
  {
    id: "21-stage-budget",
    tabNumber: 21,
    tabName: "21. Stage Budget",
    shortLabel: "21. Stage Budget",
    category: "budget",
    categoryLabel: "Cost & Budget",
    headline: "9-stage milestone budget allocations with variance warnings",
    subtitle: "Compares target percentage share vs calculated cost from foundation to handover",
    imageSrc: "/screenshots/all_sheets/21_Stage_Budget.png?v=4",
    altText: "Tab 21 Stage Budget - 9-stage milestone budget allocations with variance warnings",
    keyMetric: "9 milestone stages, target share vs actual estimate"
  },
  {
    id: "22-what-if",
    tabNumber: 22,
    tabName: "22. What-If",
    shortLabel: "22. What-If",
    category: "budget",
    categoryLabel: "Cost & Budget",
    headline: "Price-rise sensitivity simulator: Test ±5% to ±20% rate fluctuations",
    subtitle: "Instantly see how rising steel, cement, or labour rates impact total budget",
    imageSrc: "/screenshots/all_sheets/22_What_If.png?v=4",
    altText: "Tab 22 What-If - Price-rise sensitivity simulator: Test ±5% to ±20% rate fluctuations",
    keyMetric: "Material escalation impact, financial headroom buffer"
  },
  {
    id: "23-cash-flow",
    tabNumber: 23,
    tabName: "23. Cash Flow",
    shortLabel: "23. Cash Flow",
    category: "track",
    categoryLabel: "Buy, Track & Approve",
    headline: "Month-by-month cash outflow forecast based on construction pace",
    subtitle: "Know exactly how much liquid cash you need for the next 30, 60, and 90 days",
    imageSrc: "/screenshots/all_sheets/23_Cash_Flow.png?v=4",
    altText: "Tab 23 Cash Flow - Month-by-month cash outflow forecast based on construction pace",
    keyMetric: "Monthly capital requirement, cash demand projections"
  },
  {
    id: "24-stage-checklist",
    tabNumber: 24,
    tabName: "24. Stage Checklist",
    shortLabel: "24. Stage Checklist",
    category: "track",
    categoryLabel: "Buy, Track & Approve",
    headline: "Mandatory quality & stage-gate sign-off checks before releasing payments",
    subtitle: "Inspect concrete curing, rebar binding, waterproofing, and plumb before paying",
    imageSrc: "/screenshots/all_sheets/24_Stage_Checklist.png?v=4",
    altText: "Tab 24 Stage Checklist - Mandatory quality & stage-gate sign-off checks before releasing payments",
    keyMetric: "Quality gate approvals, contractor payment clearance"
  },
  {
    id: "25-order-list",
    tabNumber: 25,
    tabName: "25. Order List",
    shortLabel: "25. Order List",
    category: "track",
    categoryLabel: "Buy, Track & Approve",
    headline: "Consolidated procurement list with stage-wise delivery schedules",
    subtitle: "Exact bags of cement, truckloads of sand, and tonnes of steel with wastage margins",
    imageSrc: "/screenshots/all_sheets/25_Order_List.png?v=4",
    altText: "Tab 25 Order List - Consolidated procurement list with stage-wise delivery schedules",
    keyMetric: "Procurement quantities with wastage buffers & supplier tags"
  },
  {
    id: "26-material-received",
    tabNumber: 26,
    tabName: "26. Material Received",
    shortLabel: "26. Material Received",
    category: "track",
    categoryLabel: "Buy, Track & Approve",
    headline: "Site material delivery log vs. ordered quantities",
    subtitle: "Track cement, steel, sand, and brick arrivals on site",
    imageSrc: "/screenshots/all_sheets/26_Material_Received.png?v=4",
    altText: "Tab 26 Material Received - Site material delivery log vs. ordered quantities",
    keyMetric: "Challan log, ordered vs. received balance, shortage tracking"
  },
  {
    id: "27-task-tracker",
    tabNumber: 27,
    tabName: "27. Task Tracker",
    shortLabel: "27. Task Tracker",
    category: "track",
    categoryLabel: "Buy, Track & Approve",
    headline: "Site execution schedule tracking contractor tasks & target dates",
    subtitle: "Automated red highlight alerts for delayed activities and site bottlenecks",
    imageSrc: "/screenshots/all_sheets/27_Task_Tracker.png?v=4",
    altText: "Tab 27 Task Tracker - Site execution schedule tracking contractor tasks & target dates",
    keyMetric: "Critical path activities, overdue alert warnings, owner tracking"
  },
  {
    id: "28-permits",
    tabNumber: 28,
    tabName: "28. Permits",
    shortLabel: "28. Permits",
    category: "track",
    categoryLabel: "Buy, Track & Approve",
    headline: "Municipal plan sanction, electricity meter & water connection ledger",
    subtitle: "Tracks statutory approvals, sanction reference numbers, and government fees",
    imageSrc: "/screenshots/all_sheets/28_Permits.png?v=4",
    altText: "Tab 28 Permits - Municipal plan sanction, electricity meter & water connection ledger",
    keyMetric: "Permit tracking, sanction reference numbers, regulatory fees"
  },
  {
    id: "29-rates",
    tabNumber: 29,
    tabName: "29. Rates",
    shortLabel: "29. Rates",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Central database of 16 key material and labour rates",
    subtitle: "Update once here — all 44 sheets throughout the workbook update dynamically",
    imageSrc: "/screenshots/all_sheets/29_Rates.png?v=4",
    altText: "Tab 29 Rates - Central database of 16 key material and labour rates",
    keyMetric: "Single-point rate master, 90-day rate staleness warning"
  },
  {
    id: "30-rate-sets",
    tabNumber: 30,
    tabName: "30. Rate Sets",
    shortLabel: "30. Rate Sets",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Indicative benchmark rates for 9 major Indian cities",
    subtitle: "Pre-loaded market rates for Bengaluru, Chennai, Hyderabad, Mumbai, Delhi, and more",
    imageSrc: "/screenshots/all_sheets/30_Rate_Sets.png?v=4",
    altText: "Tab 30 Rate Sets - Indicative benchmark rates for 9 major Indian cities",
    keyMetric: "9 metro rate profiles, realistic regional cost baselines"
  },
  {
    id: "31-rate-quotes",
    tabNumber: 31,
    tabName: "31. Rate Quotes",
    shortLabel: "31. Rate Quotes",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Side-by-side comparison ledger evaluating competing supplier quotes",
    subtitle: "Compares base rates, delivery freight, GST, and unloading charges",
    imageSrc: "/screenshots/all_sheets/31_Rate_Quotes.png?v=4",
    altText: "Tab 31 Rate Quotes - Side-by-side comparison ledger evaluating competing supplier quotes",
    keyMetric: "True net delivered cost comparison across suppliers"
  },
  {
    id: "32-assumptions",
    tabNumber: 32,
    tabName: "32. Assumptions",
    shortLabel: "32. Assumptions",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Transparent civil engineering dry-volume ratios & consumption standards",
    subtitle: "Full technical audit trail of concrete mixes, mortar splits, and steel densities",
    imageSrc: "/screenshots/all_sheets/32_Assumptions.png?v=4",
    altText: "Tab 32 Assumptions - Transparent civil engineering dry-volume ratios & consumption standards",
    keyMetric: "IS code standards, dry-to-wet volume coefficients"
  },
  {
    id: "33-terms-and-disclaimer",
    tabNumber: 33,
    tabName: "33. Terms & Disclaimer",
    shortLabel: "33. Terms & Disclaimer",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Scope of use, licensing boundaries, and engineering disclaimers",
    subtitle: "Clear guidelines on preliminary budgeting versus licensed structural drawings",
    imageSrc: "/screenshots/all_sheets/33_Terms_and_Disclaimer.png?v=4",
    altText: "Tab 33 Terms & Disclaimer - Scope of use, licensing boundaries, and engineering disclaimers",
    keyMetric: "Single-user license terms, professional advisory guidelines"
  },
  {
    id: "34-starter-plans",
    tabNumber: 34,
    tabName: "34. Starter Plans",
    shortLabel: "34. Starter Plans",
    category: "rates",
    categoryLabel: "Rates & Assumptions",
    headline: "Pre-engineered starter plans for 2BHK, 3BHK, Villa & Renovation",
    subtitle: "Populates rooms, concrete, steel, bricks, and paint in under 30 seconds",
    imageSrc: "/screenshots/all_sheets/34_Starter_Plans.png?v=4",
    altText: "Tab 34 Starter Plans - Pre-engineered starter plans for 2BHK, 3BHK, Villa & Renovation",
    keyMetric: "4 instant starter models: 2BHK, 3BHK, Duplex Villa, Remodel"
  },
  {
    id: "35-dashboard",
    tabNumber: 35,
    tabName: "35. Dashboard (Part 1)",
    shortLabel: "35. Dashboard (1/2)",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Executive project dashboard: Live KPIs, cost doughnut & spend charts (Part 1)",
    subtitle: "Complete visual summary of material vs labour costs, headroom gauge, and progress",
    imageSrc: "/screenshots/all_sheets/35_Dashboard.png?v=5",
    altText: "Tab 35 Dashboard Part 1 - Executive project dashboard: Live KPIs, cost doughnut & spend charts",
    keyMetric: "Live spend rollups, cost breakdown chart, balance headroom"
  },
  {
    id: "35-dashboard-part-2",
    tabNumber: 35,
    tabName: "35. Dashboard (Part 2)",
    shortLabel: "35. Dashboard (2/2)",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Executive project dashboard: Budget alert table & stage status (Part 2)",
    subtitle: "Detailed stage variance alerts and budget tracking summary",
    imageSrc: "/screenshots/all_sheets/35_Dashboard_Part_2.png?v=5",
    altText: "Tab 35 Dashboard Part 2 - Budget alert table & stage status",
    keyMetric: "Stage-by-stage variance alerts, cost/sq.ft tracking"
  },
  {
    id: "36-client-report",
    tabNumber: 36,
    tabName: "36. Client Report (Part 1)",
    shortLabel: "36. Client Report (1/2)",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "One-page A4 executive summary ready for clients, banks or family (Part 1)",
    subtitle: "Displays project scope, cost per sq ft, stage split, and primary material totals",
    imageSrc: "/screenshots/all_sheets/36_Client_Report.png?v=5",
    altText: "Tab 36 Client Report Part 1 - One-page A4 executive summary ready for clients, banks or family",
    keyMetric: "Print-ready A4 executive brief with your company header"
  },
  {
    id: "36-client-report-part-2",
    tabNumber: 36,
    tabName: "36. Client Report (Part 2)",
    shortLabel: "36. Client Report (2/2)",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Client Report continued: Payment schedule, key quantities & sign-off (Part 2)",
    subtitle: "Material summary, stage milestones, and client/contractor approval block",
    imageSrc: "/screenshots/all_sheets/36_Client_Report_Part_2.png?v=5",
    altText: "Tab 36 Client Report Part 2 - Payment schedule & sign-off block",
    keyMetric: "Stage milestones, material summary & client sign-off"
  },
  {
    id: "37-bill-check",
    tabNumber: 37,
    tabName: "37. Bill Check",
    shortLabel: "37. Bill Check",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Contractor bill auditing tool: Catch overcharges before releasing money",
    subtitle: "Compares contractor's claimed quantities against calculated norms with 5% tolerance",
    imageSrc: "/screenshots/all_sheets/37_Bill_Check.png?v=4",
    altText: "Tab 37 Bill Check - Contractor bill auditing tool: Catch overcharges before releasing money",
    keyMetric: "Automated red alert when claims exceed calculated norms by >5%"
  },
  {
    id: "38-projects",
    tabNumber: 38,
    tabName: "38. Projects",
    shortLabel: "38. Projects",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Multi-site portfolio tracker managing up to 5 concurrent construction jobs",
    subtitle: "Track client budgets, ongoing disbursements, and profitability per project",
    imageSrc: "/screenshots/all_sheets/38_Projects.png?v=4",
    altText: "Tab 38 Projects - Multi-site portfolio tracker managing up to 5 concurrent construction jobs",
    keyMetric: "5-site simultaneous portfolio overview, budget utilization %"
  },
  {
    id: "39-bids",
    tabNumber: 39,
    tabName: "39. Bids",
    shortLabel: "39. Bids",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Contractor tender comparison matrix analyzing 3 competitive bids",
    subtitle: "Evaluates item rates across masonry, RCC, plaster, and finishes side-by-side",
    imageSrc: "/screenshots/all_sheets/39_Bids.png?v=4",
    altText: "Tab 39 Bids - Contractor tender comparison matrix analyzing 3 competitive bids",
    keyMetric: "Identifies lowest bidder per scope, calculates net contractor savings"
  },
  {
    id: "40-payments",
    tabNumber: 40,
    tabName: "40. Payments",
    shortLabel: "40. Payments",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Milestone payment ledger logging disbursements & retention money",
    subtitle: "Records payment dates, mode of transfer, approved variations, and contractor balances",
    imageSrc: "/screenshots/all_sheets/40_Payments.png?v=4",
    altText: "Tab 40 Payments - Milestone payment ledger logging disbursements & retention money",
    keyMetric: "Paid-to-date tracking, retention buffer, outstanding balance"
  },
  {
    id: "41-contacts-and-vendors",
    tabNumber: 41,
    tabName: "41. Contacts & Vendors",
    shortLabel: "41. Contacts & Vendors",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Central directory of contractors, masons, and suppliers",
    subtitle: "Keep every site contact and vendor phone number in one place",
    imageSrc: "/screenshots/all_sheets/41_Contacts_and_Vendors.png?v=4",
    altText: "Tab 41 Contacts & Vendors - Central directory of contractors, masons, and suppliers",
    keyMetric: "Trade directory, vendor phone numbers, GST & notes"
  },
  {
    id: "42-timeline",
    tabNumber: 42,
    tabName: "42. Timeline",
    shortLabel: "42. Timeline",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Construction phase Gantt-style schedule & critical path milestones",
    subtitle: "Monitors planned vs actual dates from excavation to final paint & handover",
    imageSrc: "/screenshots/all_sheets/42_Timeline.png?v=4",
    altText: "Tab 42 Timeline - Construction phase Gantt-style schedule & critical path milestones",
    keyMetric: "Phase durations, critical path tracking, days remaining"
  },
  {
    id: "43-quotation",
    tabNumber: 43,
    tabName: "43. Quotation (Part 1)",
    shortLabel: "43. Quotation (1/2)",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Professional print-ready Bill of Quantities (BOQ) proposal for clients (Part 1)",
    subtitle: "Complete itemized quotation with company header, client details & scope breakdown",
    imageSrc: "/screenshots/all_sheets/43_Quotation.png?v=5",
    altText: "Tab 43 Quotation Part 1 - Professional print-ready Bill of Quantities (BOQ) proposal for clients",
    keyMetric: "Clean client proposal, itemized BOQ, printable format"
  },
  {
    id: "43-quotation-part-2",
    tabNumber: 43,
    tabName: "43. Quotation (Part 2)",
    shortLabel: "43. Quotation (2/2)",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Quotation continued: GST summary, payment terms & validity block (Part 2)",
    subtitle: "Totals, payment schedule terms, and client acceptance signature section",
    imageSrc: "/screenshots/all_sheets/43_Quotation_Part_2.png?v=5",
    altText: "Tab 43 Quotation Part 2 - GST summary, payment terms & validity block",
    keyMetric: "GST total, payment terms, 30-day validity & sign-off"
  },
  {
    id: "44-rate-library",
    tabNumber: 44,
    tabName: "44. Rate Library",
    shortLabel: "44. Rate Library",
    category: "overview",
    categoryLabel: "Overview & Reports",
    headline: "Historical price reference archive across past suppliers & cities",
    subtitle: "Quickly look up past quotation rates to negotiate with current suppliers",
    imageSrc: "/screenshots/all_sheets/44_Rate_Library.png?v=4",
    altText: "Tab 44 Rate Library - Historical price reference archive across past suppliers & cities",
    keyMetric: "Searchable supplier rate history, city-wise pricing archive"
  }

];

const CATEGORIES = [
  { id: "all", label: "All 44 Sheets" },
  { id: "start", label: "Part 1: Start (1–5)" },
  { id: "measure", label: "Part 2: Quantities (6–16)" },
  { id: "budget", label: "Part 3: Budget (17–22)" },
  { id: "track", label: "Part 4: Track (23–28)" },
  { id: "rates", label: "Part 5: Rates (29–34)" },
  { id: "overview", label: "Part 6: Reports (35–44)" },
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
                    <span>Download All 44 Tabs (₹{price})</span>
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
