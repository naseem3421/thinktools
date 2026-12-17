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
    "id": "01-home",
    "tabNumber": 1,
    "tabName": "01. Home",
    "shortLabel": "01. Home",
    "category": "start",
    "categoryLabel": "Guided Start",
    "headline": "Home",
    "subtitle": "Guided Start · Tab 01",
    "imageSrc": "/screenshots/all_sheets/01_Home.png?v=6",
    "altText": "Tab 01 Home",
    "keyMetric": "Guided Start · 2326×2832"
  },
  {
    "id": "02-start-here-part-1",
    "tabNumber": 2,
    "tabName": "02. Start Here (Part 1/3)",
    "shortLabel": "02. Start Here (1/3)",
    "category": "start",
    "categoryLabel": "Guided Start",
    "headline": "Start Here (Part 1/3) — Part 1 of 3",
    "subtitle": "Guided Start · Tab 02",
    "imageSrc": "/screenshots/all_sheets/02_Start_Here_Part_1.png?v=6",
    "altText": "Tab 02 Start Here (Part 1/3) — Part 1 of 3",
    "keyMetric": "Guided Start · 2329×1719"
  },
  {
    "id": "02-start-here-part-2",
    "tabNumber": 2,
    "tabName": "02. Start Here (Part 2/3)",
    "shortLabel": "02. Start Here (2/3)",
    "category": "start",
    "categoryLabel": "Guided Start",
    "headline": "Start Here (Part 2/3) — Part 2 of 3",
    "subtitle": "Guided Start · Tab 02",
    "imageSrc": "/screenshots/all_sheets/02_Start_Here_Part_2.png?v=6",
    "altText": "Tab 02 Start Here (Part 2/3) — Part 2 of 3",
    "keyMetric": "Guided Start · 2329×1743"
  },
  {
    "id": "02-start-here-part-3",
    "tabNumber": 2,
    "tabName": "02. Start Here (Part 3/3)",
    "shortLabel": "02. Start Here (3/3)",
    "category": "start",
    "categoryLabel": "Guided Start",
    "headline": "Start Here (Part 3/3) — Part 3 of 3",
    "subtitle": "Guided Start · Tab 02",
    "imageSrc": "/screenshots/all_sheets/02_Start_Here_Part_3.png?v=6",
    "altText": "Tab 02 Start Here (Part 3/3) — Part 3 of 3",
    "keyMetric": "Guided Start · 2329×1713"
  },
  {
    "id": "03-quick-start",
    "tabNumber": 3,
    "tabName": "03. Quick Start",
    "shortLabel": "03. Quick Start",
    "category": "start",
    "categoryLabel": "Guided Start",
    "headline": "Quick Start",
    "subtitle": "Guided Start · Tab 03",
    "imageSrc": "/screenshots/all_sheets/03_Quick_Start.png?v=6",
    "altText": "Tab 03 Quick Start",
    "keyMetric": "Guided Start · 2320×2101"
  },
  {
    "id": "04-quick-estimate",
    "tabNumber": 4,
    "tabName": "04. Quick Estimate",
    "shortLabel": "04. Quick Estimate",
    "category": "start",
    "categoryLabel": "Guided Start",
    "headline": "Quick Estimate",
    "subtitle": "Guided Start · Tab 04",
    "imageSrc": "/screenshots/all_sheets/04_Quick_Estimate.png?v=6",
    "altText": "Tab 04 Quick Estimate",
    "keyMetric": "Guided Start · 2329×2286"
  },
  {
    "id": "05-mini-boq",
    "tabNumber": 5,
    "tabName": "05. Mini BOQ",
    "shortLabel": "05. Mini BOQ",
    "category": "start",
    "categoryLabel": "Guided Start",
    "headline": "Mini BOQ",
    "subtitle": "Guided Start · Tab 05",
    "imageSrc": "/screenshots/all_sheets/05_Mini_BOQ.png?v=6",
    "altText": "Tab 05 Mini BOQ",
    "keyMetric": "Guided Start · 2337×2267"
  },
  {
    "id": "06-setup",
    "tabNumber": 6,
    "tabName": "06. Setup",
    "shortLabel": "06. Setup",
    "category": "start",
    "categoryLabel": "Guided Start",
    "headline": "Setup",
    "subtitle": "Guided Start · Tab 06",
    "imageSrc": "/screenshots/all_sheets/06_Setup.png?v=6",
    "altText": "Tab 06 Setup",
    "keyMetric": "Guided Start · 2327×1665"
  },
  {
    "id": "07-rates-part-1",
    "tabNumber": 7,
    "tabName": "07. Rates (Part 1/3)",
    "shortLabel": "07. Rates (1/3)",
    "category": "rates",
    "categoryLabel": "Rates & Setup",
    "headline": "Rates (Part 1/3) — Part 1 of 3",
    "subtitle": "Rates & Setup · Tab 07",
    "imageSrc": "/screenshots/all_sheets/07_Rates_Part_1.png?v=6",
    "altText": "Tab 07 Rates (Part 1/3) — Part 1 of 3",
    "keyMetric": "Rates & Setup · 2308×1413"
  },
  {
    "id": "07-rates-part-2",
    "tabNumber": 7,
    "tabName": "07. Rates (Part 2/3)",
    "shortLabel": "07. Rates (2/3)",
    "category": "rates",
    "categoryLabel": "Rates & Setup",
    "headline": "Rates (Part 2/3) — Part 2 of 3",
    "subtitle": "Rates & Setup · Tab 07",
    "imageSrc": "/screenshots/all_sheets/07_Rates_Part_2.png?v=6",
    "altText": "Tab 07 Rates (Part 2/3) — Part 2 of 3",
    "keyMetric": "Rates & Setup · 2308×1421"
  },
  {
    "id": "07-rates-part-3",
    "tabNumber": 7,
    "tabName": "07. Rates (Part 3/3)",
    "shortLabel": "07. Rates (3/3)",
    "category": "rates",
    "categoryLabel": "Rates & Setup",
    "headline": "Rates (Part 3/3) — Part 3 of 3",
    "subtitle": "Rates & Setup · Tab 07",
    "imageSrc": "/screenshots/all_sheets/07_Rates_Part_3.png?v=6",
    "altText": "Tab 07 Rates (Part 3/3) — Part 3 of 3",
    "keyMetric": "Rates & Setup · 2308×1412"
  },
  {
    "id": "08-rate-sets-part-1",
    "tabNumber": 8,
    "tabName": "08. Rate Sets (Part 1/2)",
    "shortLabel": "08. Rate Sets (1/2)",
    "category": "rates",
    "categoryLabel": "Rates & Setup",
    "headline": "Rate Sets (Part 1/2) — Part 1 of 2",
    "subtitle": "Rates & Setup · Tab 08",
    "imageSrc": "/screenshots/all_sheets/08_Rate_Sets_Part_1.png?v=6",
    "altText": "Tab 08 Rate Sets (Part 1/2) — Part 1 of 2",
    "keyMetric": "Rates & Setup · 2337×1759"
  },
  {
    "id": "08-rate-sets-part-2",
    "tabNumber": 8,
    "tabName": "08. Rate Sets (Part 2/2)",
    "shortLabel": "08. Rate Sets (2/2)",
    "category": "rates",
    "categoryLabel": "Rates & Setup",
    "headline": "Rate Sets (Part 2/2) — Part 2 of 2",
    "subtitle": "Rates & Setup · Tab 08",
    "imageSrc": "/screenshots/all_sheets/08_Rate_Sets_Part_2.png?v=6",
    "altText": "Tab 08 Rate Sets (Part 2/2) — Part 2 of 2",
    "keyMetric": "Rates & Setup · 2337×1759"
  },
  {
    "id": "09-rate-library",
    "tabNumber": 9,
    "tabName": "09. Rate Library",
    "shortLabel": "09. Rate Library",
    "category": "rates",
    "categoryLabel": "Rates & Setup",
    "headline": "Rate Library",
    "subtitle": "Rates & Setup · Tab 09",
    "imageSrc": "/screenshots/all_sheets/09_Rate_Library.png?v=6",
    "altText": "Tab 09 Rate Library",
    "keyMetric": "Rates & Setup · 2338×430"
  },
  {
    "id": "10-rate-quotes",
    "tabNumber": 10,
    "tabName": "10. Rate Quotes",
    "shortLabel": "10. Rate Quotes",
    "category": "rates",
    "categoryLabel": "Rates & Setup",
    "headline": "Rate Quotes",
    "subtitle": "Rates & Setup · Tab 10",
    "imageSrc": "/screenshots/all_sheets/10_Rate_Quotes.png?v=6",
    "altText": "Tab 10 Rate Quotes",
    "keyMetric": "Rates & Setup · 2309×1109"
  },
  {
    "id": "11-room-area",
    "tabNumber": 11,
    "tabName": "11. Room Area",
    "shortLabel": "11. Room Area",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Room Area",
    "subtitle": "Measure & Quantify · Tab 11",
    "imageSrc": "/screenshots/all_sheets/11_Room_Area.png?v=6",
    "altText": "Tab 11 Room Area",
    "keyMetric": "Measure & Quantify · 2324×1167"
  },
  {
    "id": "12-earthwork",
    "tabNumber": 12,
    "tabName": "12. Earthwork",
    "shortLabel": "12. Earthwork",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Earthwork",
    "subtitle": "Measure & Quantify · Tab 12",
    "imageSrc": "/screenshots/all_sheets/12_Earthwork.png?v=6",
    "altText": "Tab 12 Earthwork",
    "keyMetric": "Measure & Quantify · 2327×1132"
  },
  {
    "id": "13-foundation-plinth-part-1",
    "tabNumber": 13,
    "tabName": "13. Foundation Plinth (Part 1/2)",
    "shortLabel": "13. Foundation Plinth (1/2)",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Foundation Plinth (Part 1/2) — Part 1 of 2",
    "subtitle": "Measure & Quantify · Tab 13",
    "imageSrc": "/screenshots/all_sheets/13_Foundation_Plinth_Part_1.png?v=6",
    "altText": "Tab 13 Foundation Plinth (Part 1/2) — Part 1 of 2",
    "keyMetric": "Measure & Quantify · 2309×1931"
  },
  {
    "id": "13-foundation-plinth-part-2",
    "tabNumber": 13,
    "tabName": "13. Foundation Plinth (Part 2/2)",
    "shortLabel": "13. Foundation Plinth (2/2)",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Foundation Plinth (Part 2/2) — Part 2 of 2",
    "subtitle": "Measure & Quantify · Tab 13",
    "imageSrc": "/screenshots/all_sheets/13_Foundation_Plinth_Part_2.png?v=6",
    "altText": "Tab 13 Foundation Plinth (Part 2/2) — Part 2 of 2",
    "keyMetric": "Measure & Quantify · 2309×1931"
  },
  {
    "id": "14-concrete",
    "tabNumber": 14,
    "tabName": "14. Concrete",
    "shortLabel": "14. Concrete",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Concrete",
    "subtitle": "Measure & Quantify · Tab 14",
    "imageSrc": "/screenshots/all_sheets/14_Concrete.png?v=6",
    "altText": "Tab 14 Concrete",
    "keyMetric": "Measure & Quantify · 2324×1638"
  },
  {
    "id": "15-formwork",
    "tabNumber": 15,
    "tabName": "15. Formwork",
    "shortLabel": "15. Formwork",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Formwork",
    "subtitle": "Measure & Quantify · Tab 15",
    "imageSrc": "/screenshots/all_sheets/15_Formwork.png?v=6",
    "altText": "Tab 15 Formwork",
    "keyMetric": "Measure & Quantify · 2329×1558"
  },
  {
    "id": "16-steel",
    "tabNumber": 16,
    "tabName": "16. Steel",
    "shortLabel": "16. Steel",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Steel",
    "subtitle": "Measure & Quantify · Tab 16",
    "imageSrc": "/screenshots/all_sheets/16_Steel.png?v=6",
    "altText": "Tab 16 Steel",
    "keyMetric": "Measure & Quantify · 2328×931"
  },
  {
    "id": "17-bricks-blocks",
    "tabNumber": 17,
    "tabName": "17. Bricks Blocks",
    "shortLabel": "17. Bricks Blocks",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Bricks Blocks",
    "subtitle": "Measure & Quantify · Tab 17",
    "imageSrc": "/screenshots/all_sheets/17_Bricks_Blocks.png?v=6",
    "altText": "Tab 17 Bricks Blocks",
    "keyMetric": "Measure & Quantify · 2328×1913"
  },
  {
    "id": "18-plaster",
    "tabNumber": 18,
    "tabName": "18. Plaster",
    "shortLabel": "18. Plaster",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Plaster",
    "subtitle": "Measure & Quantify · Tab 18",
    "imageSrc": "/screenshots/all_sheets/18_Plaster.png?v=6",
    "altText": "Tab 18 Plaster",
    "keyMetric": "Measure & Quantify · 2219×1737"
  },
  {
    "id": "19-doors-windows",
    "tabNumber": 19,
    "tabName": "19. Doors Windows",
    "shortLabel": "19. Doors Windows",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Doors Windows",
    "subtitle": "Measure & Quantify · Tab 19",
    "imageSrc": "/screenshots/all_sheets/19_Doors_Windows.png?v=6",
    "altText": "Tab 19 Doors Windows",
    "keyMetric": "Measure & Quantify · 2321×1096"
  },
  {
    "id": "20-services",
    "tabNumber": 20,
    "tabName": "20. Services",
    "shortLabel": "20. Services",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Services",
    "subtitle": "Measure & Quantify · Tab 20",
    "imageSrc": "/screenshots/all_sheets/20_Services.png?v=6",
    "altText": "Tab 20 Services",
    "keyMetric": "Measure & Quantify · 1938×1588"
  },
  {
    "id": "21-paint-tiles",
    "tabNumber": 21,
    "tabName": "21. Paint Tiles",
    "shortLabel": "21. Paint Tiles",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Paint Tiles",
    "subtitle": "Measure & Quantify · Tab 21",
    "imageSrc": "/screenshots/all_sheets/21_Paint_Tiles.png?v=6",
    "altText": "Tab 21 Paint Tiles",
    "keyMetric": "Measure & Quantify · 2311×1666"
  },
  {
    "id": "22-finishes-fittings",
    "tabNumber": 22,
    "tabName": "22. Finishes Fittings",
    "shortLabel": "22. Finishes Fittings",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Finishes Fittings",
    "subtitle": "Measure & Quantify · Tab 22",
    "imageSrc": "/screenshots/all_sheets/22_Finishes_Fittings.png?v=6",
    "altText": "Tab 22 Finishes Fittings",
    "keyMetric": "Measure & Quantify · 2310×1425"
  },
  {
    "id": "23-exterior-roof",
    "tabNumber": 23,
    "tabName": "23. Exterior Roof",
    "shortLabel": "23. Exterior Roof",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Exterior Roof",
    "subtitle": "Measure & Quantify · Tab 23",
    "imageSrc": "/screenshots/all_sheets/23_Exterior_Roof.png?v=6",
    "altText": "Tab 23 Exterior Roof",
    "keyMetric": "Measure & Quantify · 1812×1558"
  },
  {
    "id": "24-more-work-items-part-1",
    "tabNumber": 24,
    "tabName": "24. More Work Items (Part 1/4)",
    "shortLabel": "24. More Work Items (1/4)",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "More Work Items (Part 1/4) — Part 1 of 4",
    "subtitle": "Measure & Quantify · Tab 24",
    "imageSrc": "/screenshots/all_sheets/24_More_Work_Items_Part_1.png?v=6",
    "altText": "Tab 24 More Work Items (Part 1/4) — Part 1 of 4",
    "keyMetric": "Measure & Quantify · 2310×1750"
  },
  {
    "id": "24-more-work-items-part-2",
    "tabNumber": 24,
    "tabName": "24. More Work Items (Part 2/4)",
    "shortLabel": "24. More Work Items (2/4)",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "More Work Items (Part 2/4) — Part 2 of 4",
    "subtitle": "Measure & Quantify · Tab 24",
    "imageSrc": "/screenshots/all_sheets/24_More_Work_Items_Part_2.png?v=6",
    "altText": "Tab 24 More Work Items (Part 2/4) — Part 2 of 4",
    "keyMetric": "Measure & Quantify · 2310×1581"
  },
  {
    "id": "24-more-work-items-part-3",
    "tabNumber": 24,
    "tabName": "24. More Work Items (Part 3/4)",
    "shortLabel": "24. More Work Items (3/4)",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "More Work Items (Part 3/4) — Part 3 of 4",
    "subtitle": "Measure & Quantify · Tab 24",
    "imageSrc": "/screenshots/all_sheets/24_More_Work_Items_Part_3.png?v=6",
    "altText": "Tab 24 More Work Items (Part 3/4) — Part 3 of 4",
    "keyMetric": "Measure & Quantify · 2310×1638"
  },
  {
    "id": "24-more-work-items-part-4",
    "tabNumber": 24,
    "tabName": "24. More Work Items (Part 4/4)",
    "shortLabel": "24. More Work Items (4/4)",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "More Work Items (Part 4/4) — Part 4 of 4",
    "subtitle": "Measure & Quantify · Tab 24",
    "imageSrc": "/screenshots/all_sheets/24_More_Work_Items_Part_4.png?v=6",
    "altText": "Tab 24 More Work Items (Part 4/4) — Part 4 of 4",
    "keyMetric": "Measure & Quantify · 2310×1606"
  },
  {
    "id": "25-additional-works-part-1",
    "tabNumber": 25,
    "tabName": "25. Additional Works (Part 1/3)",
    "shortLabel": "25. Additional Works (1/3)",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Additional Works (Part 1/3) — Part 1 of 3",
    "subtitle": "Measure & Quantify · Tab 25",
    "imageSrc": "/screenshots/all_sheets/25_Additional_Works_Part_1.png?v=6",
    "altText": "Tab 25 Additional Works (Part 1/3) — Part 1 of 3",
    "keyMetric": "Measure & Quantify · 2311×1625"
  },
  {
    "id": "25-additional-works-part-2",
    "tabNumber": 25,
    "tabName": "25. Additional Works (Part 2/3)",
    "shortLabel": "25. Additional Works (2/3)",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Additional Works (Part 2/3) — Part 2 of 3",
    "subtitle": "Measure & Quantify · Tab 25",
    "imageSrc": "/screenshots/all_sheets/25_Additional_Works_Part_2.png?v=6",
    "altText": "Tab 25 Additional Works (Part 2/3) — Part 2 of 3",
    "keyMetric": "Measure & Quantify · 2311×1625"
  },
  {
    "id": "25-additional-works-part-3",
    "tabNumber": 25,
    "tabName": "25. Additional Works (Part 3/3)",
    "shortLabel": "25. Additional Works (3/3)",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Additional Works (Part 3/3) — Part 3 of 3",
    "subtitle": "Measure & Quantify · Tab 25",
    "imageSrc": "/screenshots/all_sheets/25_Additional_Works_Part_3.png?v=6",
    "altText": "Tab 25 Additional Works (Part 3/3) — Part 3 of 3",
    "keyMetric": "Measure & Quantify · 2311×1626"
  },
  {
    "id": "26-site-services-extras",
    "tabNumber": 26,
    "tabName": "26. Site Services Extras",
    "shortLabel": "26. Site Services Extras",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Site Services Extras",
    "subtitle": "Measure & Quantify · Tab 26",
    "imageSrc": "/screenshots/all_sheets/26_Site_Services_Extras.png?v=6",
    "altText": "Tab 26 Site Services Extras",
    "keyMetric": "Measure & Quantify · 2310×1064"
  },
  {
    "id": "27-material-compare",
    "tabNumber": 27,
    "tabName": "27. Material Compare",
    "shortLabel": "27. Material Compare",
    "category": "measure",
    "categoryLabel": "Measure & Quantify",
    "headline": "Material Compare",
    "subtitle": "Measure & Quantify · Tab 27",
    "imageSrc": "/screenshots/all_sheets/27_Material_Compare.png?v=6",
    "altText": "Tab 27 Material Compare",
    "keyMetric": "Measure & Quantify · 2247×2270"
  },
  {
    "id": "28-cost-estimate",
    "tabNumber": 28,
    "tabName": "28. Cost Estimate",
    "shortLabel": "28. Cost Estimate",
    "category": "budget",
    "categoryLabel": "Budget & Costing",
    "headline": "Cost Estimate",
    "subtitle": "Budget & Costing · Tab 28",
    "imageSrc": "/screenshots/all_sheets/28_Cost_Estimate.png?v=6",
    "altText": "Tab 28 Cost Estimate",
    "keyMetric": "Budget & Costing · 2304×1664"
  },
  {
    "id": "29-my-extra-works",
    "tabNumber": 29,
    "tabName": "29. My Extra Works",
    "shortLabel": "29. My Extra Works",
    "category": "budget",
    "categoryLabel": "Budget & Costing",
    "headline": "My Extra Works",
    "subtitle": "Budget & Costing · Tab 29",
    "imageSrc": "/screenshots/all_sheets/29_My_Extra_Works.png?v=6",
    "altText": "Tab 29 My Extra Works",
    "keyMetric": "Budget & Costing · 2236×1754"
  },
  {
    "id": "30-project-costs",
    "tabNumber": 30,
    "tabName": "30. Project Costs",
    "shortLabel": "30. Project Costs",
    "category": "budget",
    "categoryLabel": "Budget & Costing",
    "headline": "Project Costs",
    "subtitle": "Budget & Costing · Tab 30",
    "imageSrc": "/screenshots/all_sheets/30_Project_Costs.png?v=6",
    "altText": "Tab 30 Project Costs",
    "keyMetric": "Budget & Costing · 2325×2212"
  },
  {
    "id": "31-room-costs",
    "tabNumber": 31,
    "tabName": "31. Room Costs",
    "shortLabel": "31. Room Costs",
    "category": "budget",
    "categoryLabel": "Budget & Costing",
    "headline": "Room Costs",
    "subtitle": "Budget & Costing · Tab 31",
    "imageSrc": "/screenshots/all_sheets/31_Room_Costs.png?v=6",
    "altText": "Tab 31 Room Costs",
    "keyMetric": "Budget & Costing · 2338×1328"
  },
  {
    "id": "32-stage-budget",
    "tabNumber": 32,
    "tabName": "32. Stage Budget",
    "shortLabel": "32. Stage Budget",
    "category": "budget",
    "categoryLabel": "Budget & Costing",
    "headline": "Stage Budget",
    "subtitle": "Budget & Costing · Tab 32",
    "imageSrc": "/screenshots/all_sheets/32_Stage_Budget.png?v=6",
    "altText": "Tab 32 Stage Budget",
    "keyMetric": "Budget & Costing · 2258×644"
  },
  {
    "id": "33-what-if",
    "tabNumber": 33,
    "tabName": "33. What If",
    "shortLabel": "33. What If",
    "category": "budget",
    "categoryLabel": "Budget & Costing",
    "headline": "What If",
    "subtitle": "Budget & Costing · Tab 33",
    "imageSrc": "/screenshots/all_sheets/33_What_If.png?v=6",
    "altText": "Tab 33 What If",
    "keyMetric": "Budget & Costing · 2322×2418"
  },
  {
    "id": "34-cash-flow",
    "tabNumber": 34,
    "tabName": "34. Cash Flow",
    "shortLabel": "34. Cash Flow",
    "category": "budget",
    "categoryLabel": "Budget & Costing",
    "headline": "Cash Flow",
    "subtitle": "Budget & Costing · Tab 34",
    "imageSrc": "/screenshots/all_sheets/34_Cash_Flow.png?v=6",
    "altText": "Tab 34 Cash Flow",
    "keyMetric": "Budget & Costing · 2334×1449"
  },
  {
    "id": "35-order-list",
    "tabNumber": 35,
    "tabName": "35. Order List",
    "shortLabel": "35. Order List",
    "category": "track",
    "categoryLabel": "Site Tracking",
    "headline": "Order List",
    "subtitle": "Site Tracking · Tab 35",
    "imageSrc": "/screenshots/all_sheets/35_Order_List.png?v=6",
    "altText": "Tab 35 Order List",
    "keyMetric": "Site Tracking · 2303×971"
  },
  {
    "id": "36-material-received",
    "tabNumber": 36,
    "tabName": "36. Material Received",
    "shortLabel": "36. Material Received",
    "category": "track",
    "categoryLabel": "Site Tracking",
    "headline": "Material Received",
    "subtitle": "Site Tracking · Tab 36",
    "imageSrc": "/screenshots/all_sheets/36_Material_Received.png?v=6",
    "altText": "Tab 36 Material Received",
    "keyMetric": "Site Tracking · 2331×1743"
  },
  {
    "id": "37-stage-checklist",
    "tabNumber": 37,
    "tabName": "37. Stage Checklist",
    "shortLabel": "37. Stage Checklist",
    "category": "track",
    "categoryLabel": "Site Tracking",
    "headline": "Stage Checklist",
    "subtitle": "Site Tracking · Tab 37",
    "imageSrc": "/screenshots/all_sheets/37_Stage_Checklist.png?v=6",
    "altText": "Tab 37 Stage Checklist",
    "keyMetric": "Site Tracking · 2329×1953"
  },
  {
    "id": "38-task-tracker",
    "tabNumber": 38,
    "tabName": "38. Task Tracker",
    "shortLabel": "38. Task Tracker",
    "category": "track",
    "categoryLabel": "Site Tracking",
    "headline": "Task Tracker",
    "subtitle": "Site Tracking · Tab 38",
    "imageSrc": "/screenshots/all_sheets/38_Task_Tracker.png?v=6",
    "altText": "Tab 38 Task Tracker",
    "keyMetric": "Site Tracking · 2272×1589"
  },
  {
    "id": "39-timeline",
    "tabNumber": 39,
    "tabName": "39. Timeline",
    "shortLabel": "39. Timeline",
    "category": "track",
    "categoryLabel": "Site Tracking",
    "headline": "Timeline",
    "subtitle": "Site Tracking · Tab 39",
    "imageSrc": "/screenshots/all_sheets/39_Timeline.png?v=6",
    "altText": "Tab 39 Timeline",
    "keyMetric": "Site Tracking · 2310×1766"
  },
  {
    "id": "40-permits",
    "tabNumber": 40,
    "tabName": "40. Permits",
    "shortLabel": "40. Permits",
    "category": "track",
    "categoryLabel": "Site Tracking",
    "headline": "Permits",
    "subtitle": "Site Tracking · Tab 40",
    "imageSrc": "/screenshots/all_sheets/40_Permits.png?v=6",
    "altText": "Tab 40 Permits",
    "keyMetric": "Site Tracking · 2315×1139"
  },
  {
    "id": "41-payments",
    "tabNumber": 41,
    "tabName": "41. Payments",
    "shortLabel": "41. Payments",
    "category": "track",
    "categoryLabel": "Site Tracking",
    "headline": "Payments",
    "subtitle": "Site Tracking · Tab 41",
    "imageSrc": "/screenshots/all_sheets/41_Payments.png?v=6",
    "altText": "Tab 41 Payments",
    "keyMetric": "Site Tracking · 2337×1607"
  },
  {
    "id": "42-projects",
    "tabNumber": 42,
    "tabName": "42. Projects",
    "shortLabel": "42. Projects",
    "category": "track",
    "categoryLabel": "Site Tracking",
    "headline": "Projects",
    "subtitle": "Site Tracking · Tab 42",
    "imageSrc": "/screenshots/all_sheets/42_Projects.png?v=6",
    "altText": "Tab 42 Projects",
    "keyMetric": "Site Tracking · 2255×800"
  },
  {
    "id": "43-bids",
    "tabNumber": 43,
    "tabName": "43. Bids",
    "shortLabel": "43. Bids",
    "category": "track",
    "categoryLabel": "Site Tracking",
    "headline": "Bids",
    "subtitle": "Site Tracking · Tab 43",
    "imageSrc": "/screenshots/all_sheets/43_Bids.png?v=6",
    "altText": "Tab 43 Bids",
    "keyMetric": "Site Tracking · 2333×879"
  },
  {
    "id": "44-bill-check",
    "tabNumber": 44,
    "tabName": "44. Bill Check",
    "shortLabel": "44. Bill Check",
    "category": "track",
    "categoryLabel": "Site Tracking",
    "headline": "Bill Check",
    "subtitle": "Site Tracking · Tab 44",
    "imageSrc": "/screenshots/all_sheets/44_Bill_Check.png?v=6",
    "altText": "Tab 44 Bill Check",
    "keyMetric": "Site Tracking · 2325×994"
  },
  {
    "id": "45-contacts-vendors",
    "tabNumber": 45,
    "tabName": "45. Contacts Vendors",
    "shortLabel": "45. Contacts Vendors",
    "category": "track",
    "categoryLabel": "Site Tracking",
    "headline": "Contacts Vendors",
    "subtitle": "Site Tracking · Tab 45",
    "imageSrc": "/screenshots/all_sheets/45_Contacts_Vendors.png?v=6",
    "altText": "Tab 45 Contacts Vendors",
    "keyMetric": "Site Tracking · 2310×1918"
  },
  {
    "id": "46-boq-summary-part-1",
    "tabNumber": 46,
    "tabName": "46. BOQ Summary (Part 1/3)",
    "shortLabel": "46. BOQ Summary (1/3)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "BOQ Summary (Part 1/3) — Part 1 of 3",
    "subtitle": "Reports & Summary · Tab 46",
    "imageSrc": "/screenshots/all_sheets/46_BOQ_Summary_Part_1.png?v=6",
    "altText": "Tab 46 BOQ Summary (Part 1/3) — Part 1 of 3",
    "keyMetric": "Reports & Summary · 2327×1527"
  },
  {
    "id": "46-boq-summary-part-2",
    "tabNumber": 46,
    "tabName": "46. BOQ Summary (Part 2/3)",
    "shortLabel": "46. BOQ Summary (2/3)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "BOQ Summary (Part 2/3) — Part 2 of 3",
    "subtitle": "Reports & Summary · Tab 46",
    "imageSrc": "/screenshots/all_sheets/46_BOQ_Summary_Part_2.png?v=6",
    "altText": "Tab 46 BOQ Summary (Part 2/3) — Part 2 of 3",
    "keyMetric": "Reports & Summary · 2327×1342"
  },
  {
    "id": "46-boq-summary-part-3",
    "tabNumber": 46,
    "tabName": "46. BOQ Summary (Part 3/3)",
    "shortLabel": "46. BOQ Summary (3/3)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "BOQ Summary (Part 3/3) — Part 3 of 3",
    "subtitle": "Reports & Summary · Tab 46",
    "imageSrc": "/screenshots/all_sheets/46_BOQ_Summary_Part_3.png?v=6",
    "altText": "Tab 46 BOQ Summary (Part 3/3) — Part 3 of 3",
    "keyMetric": "Reports & Summary · 2327×1618"
  },
  {
    "id": "47-contractor-quote-part-1",
    "tabNumber": 47,
    "tabName": "47. Contractor Quote (Part 1/2)",
    "shortLabel": "47. Contractor Quote (1/2)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Contractor Quote (Part 1/2) — Part 1 of 2",
    "subtitle": "Reports & Summary · Tab 47",
    "imageSrc": "/screenshots/all_sheets/47_Contractor_Quote_Part_1.png?v=6",
    "altText": "Tab 47 Contractor Quote (Part 1/2) — Part 1 of 2",
    "keyMetric": "Reports & Summary · 2307×1592"
  },
  {
    "id": "47-contractor-quote-part-2",
    "tabNumber": 47,
    "tabName": "47. Contractor Quote (Part 2/2)",
    "shortLabel": "47. Contractor Quote (2/2)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Contractor Quote (Part 2/2) — Part 2 of 2",
    "subtitle": "Reports & Summary · Tab 47",
    "imageSrc": "/screenshots/all_sheets/47_Contractor_Quote_Part_2.png?v=6",
    "altText": "Tab 47 Contractor Quote (Part 2/2) — Part 2 of 2",
    "keyMetric": "Reports & Summary · 2307×1705"
  },
  {
    "id": "48-quotation-part-1",
    "tabNumber": 48,
    "tabName": "48. Quotation (Part 1/2)",
    "shortLabel": "48. Quotation (1/2)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Quotation (Part 1/2) — Part 1 of 2",
    "subtitle": "Reports & Summary · Tab 48",
    "imageSrc": "/screenshots/all_sheets/48_Quotation_Part_1.png?v=6",
    "altText": "Tab 48 Quotation (Part 1/2) — Part 1 of 2",
    "keyMetric": "Reports & Summary · 1713×1268"
  },
  {
    "id": "48-quotation-part-2",
    "tabNumber": 48,
    "tabName": "48. Quotation (Part 2/2)",
    "shortLabel": "48. Quotation (2/2)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Quotation (Part 2/2) — Part 2 of 2",
    "subtitle": "Reports & Summary · Tab 48",
    "imageSrc": "/screenshots/all_sheets/48_Quotation_Part_2.png?v=6",
    "altText": "Tab 48 Quotation (Part 2/2) — Part 2 of 2",
    "keyMetric": "Reports & Summary · 1713×1268"
  },
  {
    "id": "49-client-report-part-1",
    "tabNumber": 49,
    "tabName": "49. Client Report (Part 1/3)",
    "shortLabel": "49. Client Report (1/3)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Client Report (Part 1/3) — Part 1 of 3",
    "subtitle": "Reports & Summary · Tab 49",
    "imageSrc": "/screenshots/all_sheets/49_Client_Report_Part_1.png?v=6",
    "altText": "Tab 49 Client Report (Part 1/3) — Part 1 of 3",
    "keyMetric": "Reports & Summary · 1983×1409"
  },
  {
    "id": "49-client-report-part-2",
    "tabNumber": 49,
    "tabName": "49. Client Report (Part 2/3)",
    "shortLabel": "49. Client Report (2/3)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Client Report (Part 2/3) — Part 2 of 3",
    "subtitle": "Reports & Summary · Tab 49",
    "imageSrc": "/screenshots/all_sheets/49_Client_Report_Part_2.png?v=6",
    "altText": "Tab 49 Client Report (Part 2/3) — Part 2 of 3",
    "keyMetric": "Reports & Summary · 1983×1376"
  },
  {
    "id": "49-client-report-part-3",
    "tabNumber": 49,
    "tabName": "49. Client Report (Part 3/3)",
    "shortLabel": "49. Client Report (3/3)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Client Report (Part 3/3) — Part 3 of 3",
    "subtitle": "Reports & Summary · Tab 49",
    "imageSrc": "/screenshots/all_sheets/49_Client_Report_Part_3.png?v=6",
    "altText": "Tab 49 Client Report (Part 3/3) — Part 3 of 3",
    "keyMetric": "Reports & Summary · 1983×1393"
  },
  {
    "id": "50-dashboard",
    "tabNumber": 50,
    "tabName": "50. Dashboard",
    "shortLabel": "50. Dashboard",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Dashboard",
    "subtitle": "Reports & Summary · Tab 50",
    "imageSrc": "/screenshots/all_sheets/50_Dashboard.png?v=6",
    "altText": "Tab 50 Dashboard",
    "keyMetric": "Reports & Summary · 2321×2144"
  },
  {
    "id": "51-assumptions-part-1",
    "tabNumber": 51,
    "tabName": "51. Assumptions (Part 1/2)",
    "shortLabel": "51. Assumptions (1/2)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Assumptions (Part 1/2) — Part 1 of 2",
    "subtitle": "Reports & Summary · Tab 51",
    "imageSrc": "/screenshots/all_sheets/51_Assumptions_Part_1.png?v=6",
    "altText": "Tab 51 Assumptions (Part 1/2) — Part 1 of 2",
    "keyMetric": "Reports & Summary · 2305×1111"
  },
  {
    "id": "51-assumptions-part-2",
    "tabNumber": 51,
    "tabName": "51. Assumptions (Part 2/2)",
    "shortLabel": "51. Assumptions (2/2)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Assumptions (Part 2/2) — Part 2 of 2",
    "subtitle": "Reports & Summary · Tab 51",
    "imageSrc": "/screenshots/all_sheets/51_Assumptions_Part_2.png?v=6",
    "altText": "Tab 51 Assumptions (Part 2/2) — Part 2 of 2",
    "keyMetric": "Reports & Summary · 2305×1111"
  },
  {
    "id": "52-terms-disclaimer-part-1",
    "tabNumber": 52,
    "tabName": "52. Terms Disclaimer (Part 1/2)",
    "shortLabel": "52. Terms Disclaimer (1/2)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Terms Disclaimer (Part 1/2) — Part 1 of 2",
    "subtitle": "Reports & Summary · Tab 52",
    "imageSrc": "/screenshots/all_sheets/52_Terms_Disclaimer_Part_1.png?v=6",
    "altText": "Tab 52 Terms Disclaimer (Part 1/2) — Part 1 of 2",
    "keyMetric": "Reports & Summary · 2219×1959"
  },
  {
    "id": "52-terms-disclaimer-part-2",
    "tabNumber": 52,
    "tabName": "52. Terms Disclaimer (Part 2/2)",
    "shortLabel": "52. Terms Disclaimer (2/2)",
    "category": "overview",
    "categoryLabel": "Reports & Summary",
    "headline": "Terms Disclaimer (Part 2/2) — Part 2 of 2",
    "subtitle": "Reports & Summary · Tab 52",
    "imageSrc": "/screenshots/all_sheets/52_Terms_Disclaimer_Part_2.png?v=6",
    "altText": "Tab 52 Terms Disclaimer (Part 2/2) — Part 2 of 2",
    "keyMetric": "Reports & Summary · 2219×1937"
  },
  {
    "id": "53-starter-plans-part-1",
    "tabNumber": 53,
    "tabName": "53. Starter Plans (Part 1/2)",
    "shortLabel": "53. Starter Plans (1/2)",
    "category": "start",
    "categoryLabel": "Guided Start",
    "headline": "Starter Plans (Part 1/2) — Part 1 of 2",
    "subtitle": "Guided Start · Tab 53",
    "imageSrc": "/screenshots/all_sheets/53_Starter_Plans_Part_1.png?v=6",
    "altText": "Tab 53 Starter Plans (Part 1/2) — Part 1 of 2",
    "keyMetric": "Guided Start · 2302×1393"
  },
  {
    "id": "53-starter-plans-part-2",
    "tabNumber": 53,
    "tabName": "53. Starter Plans (Part 2/2)",
    "shortLabel": "53. Starter Plans (2/2)",
    "category": "start",
    "categoryLabel": "Guided Start",
    "headline": "Starter Plans (Part 2/2) — Part 2 of 2",
    "subtitle": "Guided Start · Tab 53",
    "imageSrc": "/screenshots/all_sheets/53_Starter_Plans_Part_2.png?v=6",
    "altText": "Tab 53 Starter Plans (Part 2/2) — Part 2 of 2",
    "keyMetric": "Guided Start · 2302×1340"
  }
];

const CATEGORIES = [
  { id: "all", label: "All 53 Sheets" },
  { id: "start", label: "Start (1–6, 53)" },
  { id: "rates", label: "Rates (7–10)" },
  { id: "measure", label: "Quantities (11–27)" },
  { id: "budget", label: "Budget (28–34)" },
  { id: "track", label: "Track (35–45)" },
  { id: "overview", label: "Reports (46–52)" },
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
      <div className="px-3 sm:px-3.5 py-2 sm:py-2.5 bg-slate-900/90 border-t border-slate-800 flex flex-col gap-1.5 text-xs">
        <div className="w-full min-w-0">
          <span className="text-white font-bold text-xs leading-snug">{currentItem.headline}</span>
          <span className="text-slate-400 ml-2 hidden sm:inline text-[11px]">{currentItem.subtitle}</span>
        </div>
        <div className="flex items-center justify-between gap-2 min-w-0">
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
                    <span>Download All 53 tabs (₹{price})</span>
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
