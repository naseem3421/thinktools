"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  ShieldCheck,
  ArrowRight,
  ArrowLeftRight,
  Layers,
  Play,
  ChevronDown,
  Mail,
  Laptop,
  Check,
  Plus,
  Clock,
  HelpCircle,
  Star,
  BadgeCheck,
  Sparkles,
  CheckCircle,
  Sliders,
} from "lucide-react";
import {
  PRODUCTS,
  ADDON_PRODUCTS,
  HOMEOWNER_ADDON_IDS,
  CONTRACTOR_ADDON_IDS,
  REEL_VIDEOS,
} from "@/data/products";
import {
  BUYERS_COUNT,
  PRICE_RISE_ENABLED,
  PRICE_RISE_DATE,
  NEW_PRICE,
  SHOW_AGGREGATE_STATS,
  SHOW_TESTIMONIALS,
} from "@/config/landingConfig";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trackEvent } from "@/components/TrackingScripts";
import dynamic from "next/dynamic";
import CalculatorGallery from "@/components/CalculatorGallery";

const CheckoutModal = dynamic(() => import("@/components/CheckoutModal"), {
  ssr: false,
});

const ReelPreviewModal = dynamic(() => import("@/components/ReelPreviewModal"), {
  ssr: false,
});

const SheetCatalogModal = dynamic(() => import("@/components/SheetCatalogModal"), {
  ssr: false,
});

export type Role = "homeowner" | "contractor";

interface ConstructionCalculatorLandingProps {
  role: Role;
}

export default function ConstructionCalculatorLanding({
  role,
}: ConstructionCalculatorLandingProps) {
  const product = PRODUCTS["construction-calculator-pro"];
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isSheetModalOpen, setIsSheetModalOpen] = useState(false);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [isReelModalOpen, setIsReelModalOpen] = useState(false);
  const [activeReelId, setActiveReelId] = useState("main-calculator");
  const [showStickyBar, setShowStickyBar] = useState(false);

  const roleAddonIds =
    role === "contractor" ? CONTRACTOR_ADDON_IDS : HOMEOWNER_ADDON_IDS;
  const isBundleApplied = selectedAddonIds.length >= 3;
  const bundleDiscount = isBundleApplied ? 97 : 0;

  const addonsSubtotal = selectedAddonIds.reduce(
    (sum, id) => sum + (ADDON_PRODUCTS[id]?.price || 0),
    0
  );
  const orderTotal = product.price + addonsSubtotal - bundleDiscount;

  const openReel = (id: string) => {
    setActiveReelId(id);
    setIsReelModalOpen(true);
  };

  const siteReviews = [
    // === 15 HOMEOWNER REVIEWS ===
    {
      name: "Karthik Ramanathan",
      role: "Independent Homeowner",
      city: "Chennai, Tamil Nadu",
      rating: 5,
      highlight: "Saved ₹1.3L on rebar quote",
      review:
        "My contractor quoted 11.2 tons of steel for our house. I plugged our slab spans into the steel calculator sheet and it showed around 9.1 tons with cutting wastage. Showed him the printout and we settled on 9.3 tons. That alone saved us over a lakh at the structural stage.",
      audience: "homeowner",
    },
    {
      name: "Abhishek Verma",
      role: "IT Professional / Homebuilder",
      city: "Lucknow, Uttar Pradesh",
      rating: 5,
      highlight: "Stopped blind contractor overbilling",
      review:
        "Every few days the supervisor on site was asking for '50 bags cement aur mangwao'. The plaster calculation sheet helped me cross-check the actual wall area and mix ratios. Found out he had ordered 30 bags extra. Huge peace of mind when you're managing construction alongside an IT job.",
      audience: "homeowner",
    },
    {
      name: "Venkat Rao & Sravani",
      role: "First-time House Builders",
      city: "Hyderabad, Telangana",
      rating: 5,
      highlight: "Caught 23 missing cement bags",
      review:
        "The contractor bill check sheet flagged our cement billing. The contractor billed 195 bags of OPC, but the sheet calculated 172 bags maximum for that slab area. We counted the empty sacks on site and found a clear discrepancy of 23 bags. Caught it before releasing payment.",
      audience: "homeowner",
    },
    {
      name: "Gaurav Mehta",
      role: "Apartment Renovation",
      city: "Mumbai, Maharashtra",
      rating: 5,
      highlight: "Zero tile & paint wastage excess",
      review:
        "We renovated our 2BHK in Andheri. The pre-filled renovation example gave us the exact box count for 2x2 vitrified tiles including cutting wastage. Our thekedar usually adds 15-20% extra boxes on his own; this sheet kept the order tight and we had almost zero leftover tiles.",
      audience: "homeowner",
    },
    {
      name: "Deepak Sharma",
      role: "Independent Home Builder",
      city: "Jaipur, Rajasthan",
      rating: 4,
      highlight: "Clean Excel with zero macros",
      review:
        "Takes about 15 minutes to explore the starter plans and tabs initially, but the master rate sheet makes it worth it. In Jaipur our brick and aggregate rates change every few months, so updating local rates once and having the entire project re-calculate automatically is very convenient.",
      audience: "homeowner",
    },
    {
      name: "Arunachalam & Priya",
      role: "Working Couple",
      city: "Bengaluru, Karnataka",
      rating: 5,
      highlight: "Prevented ₹34,000 tile markup",
      review:
        "Our contractor asked us to buy 45 extra boxes of Italian finish tiles for 'cutting wastage'. We calculated room by room using the tile sheet and found 14 extra boxes was more than enough. Saved around ₹34,000 on tile purchases alone.",
      audience: "homeowner",
    },
    {
      name: "George Thomas",
      role: "NRI Homeowner",
      city: "Kochi, Kerala (Remote from Dubai)",
      rating: 5,
      highlight: "Caught defects before final payout",
      review:
        "Building a home in Kochi while working in Dubai is stressful because you rely entirely on WhatsApp photos. The handover checklist helped my brother inspect the finishing work and identify hollow tile patches before we released the contractor's final retention payment.",
      audience: "homeowner",
    },
    {
      name: "Raghavendra Kulkarni",
      role: "Independent Homeowner",
      city: "Mysuru, Karnataka",
      rating: 5,
      highlight: "Bank loan BOQ approved easily",
      review:
        "Our SBI home loan manager asked for a proper stage-wise cost estimate before clearing the second tranche. Instead of paying an architect ₹5,000 just for a rough breakup, I filled the 3BHK starter plan with Mysore rates and printed the Client Report. Loan officer accepted it right away.",
      audience: "homeowner",
    },
    {
      name: "Sunita Deshmukh",
      role: "Retired School Principal",
      city: "Nagpur, Maharashtra",
      rating: 5,
      highlight: "Caught compound wall omission",
      review:
        "Two local contractors gave us lump-sum quotes for our G+1 house, and neither mentioned the compound wall, underground sump, or gate. Because I had checked the Additional Works tab beforehand, I asked both of them to include it in writing before we signed.",
      audience: "homeowner",
    },
    {
      name: "Manoj & Kavitha Nair",
      role: "Homebuilders",
      city: "Thrissur, Kerala",
      rating: 4,
      highlight: "Helped plan kitchen & bath tiles",
      review:
        "Took me a Sunday afternoon to get used to all the tabs, since there are 40 of them. Once we understood the yellow cells, we used the Paint & Tiles sheet to check our kitchen and 3 bathroom wall tiles. Saved us from buying extra dado boxes.",
      audience: "homeowner",
    },
    {
      name: "Harpreet Singh",
      role: "Building 2-Storey Home",
      city: "Chandigarh",
      rating: 5,
      highlight: "Checked mason's brick count",
      review:
        "Our thekedar told us 9-inch outer walls would need 32,000 bricks for the ground floor. I put the wall lengths minus window openings in the Bricks sheet and got 25,800 with breakage. Ordered 26,000 first and only needed 400 more at the end.",
      audience: "homeowner",
    },
    {
      name: "Prashant Tiwari",
      role: "First-time Builder",
      city: "Indore, Madhya Pradesh",
      rating: 5,
      highlight: "Used on phone at the site",
      review:
        "I don't carry a laptop to the plot. Opened the workbook on the free Excel app on my Android phone whenever the centering contractor came for stage payment. Just checking the Stage Checklist before releasing cash saved a lot of later rework.",
      audience: "homeowner",
    },
    {
      name: "Nikhil & Swati Joshi",
      role: "Flat Remodel",
      city: "Pune, Maharashtra",
      rating: 5,
      highlight: "Painter putty & primer check",
      review:
        "Our painter quoted 18 buckets of emulsion and 22 bags of wall putty for a 1,150 sq ft flat. Entered the room sizes in Paint & Tiles and saw 11 buckets was plenty with 2 coats. Confronted him politely with the numbers and he agreed to bill on actuals.",
      audience: "homeowner",
    },
    {
      name: "Srinivasulu Reddy",
      role: "Owner-Builder",
      city: "Vijayawada, Andhra Pradesh",
      rating: 4,
      highlight: "Good for direct material buying",
      review:
        "We gave only labour contract and bought cement, sand, and steel ourselves. Order List tab tells you how much to order stage by stage so bags don't sit in the open getting spoiled by rain. Very practical if you buy your own materials.",
      audience: "homeowner",
    },
    {
      name: "Farhan Siddiqui",
      role: "Duplex Construction",
      city: "Bhopal, Madhya Pradesh",
      rating: 5,
      highlight: "AAC blocks vs Red bricks check",
      review:
        "Was confused between red bricks and AAC blocks because everyone on site had a different opinion. The Material Compare sheet showed the exact mortar and labour cost difference along with wall weight. Made it easy for my father and me to decide.",
      audience: "homeowner",
    },

    // === 15 CONTRACTOR REVIEWS ===
    {
      name: "Er. Suresh Patil",
      role: "Civil Contractor",
      city: "Pune, Maharashtra",
      rating: 5,
      highlight: "Closes client quotes in 24 hours",
      review:
        "As a contractor in Pune, clients used to argue over rough diary estimates. Now I enter the room measurements, put in current local material rates, and hand them a neat professional quote summary. Gives clients confidence and deals close much faster without back-and-forth.",
      audience: "contractor",
    },
    {
      name: "Er. Rajeshwar Rao",
      role: "Turnkey Contractor & Builder",
      city: "Hyderabad, Telangana",
      rating: 5,
      highlight: "Additional works tab saved margins",
      review:
        "Earlier we used to miss sump, compound wall and staircase calculations in client lump-sum quotes, losing ₹40k-₹50k profit. This workbook covers every peripheral site element with local rate overrides so our tender margins stay 100% protected.",
      audience: "contractor",
    },
    {
      name: "R. Murugesan",
      role: "Senior Site Supervisor",
      city: "Coimbatore, Tamil Nadu",
      rating: 5,
      highlight: "Feet & Inches unit toggle",
      review:
        "Most residential drawings in Tamil Nadu are in feet and inches, but steel rebar is billed in kilograms or tons. The unit toggle handles that without breaking formulas. The steel calculations match standard site practice. Handy reference even for our junior site engineers.",
      audience: "contractor",
    },
    {
      name: "Er. Vikramaditya Singh",
      role: "Residential Contractor",
      city: "Delhi NCR",
      rating: 5,
      highlight: "Client report PDF wins tenders",
      review:
        "The 1-page Client Report PDF wins client trust immediately. When clients see IS-code aligned concrete and rebar breakup instead of a handwritten slip, they don't negotiate our rate down. Closed three independent villa contracts in Greater Noida using this.",
      audience: "contractor",
    },
    {
      name: "Anand Joshi",
      role: "Civil Contractor",
      city: "Ahmedabad, Gujarat",
      rating: 5,
      highlight: "Dispute-free Saturday wage payout",
      review:
        "The labour attendance and wage sheet replaced our physical site register. Every Saturday evening when we pay weekly mistri and coolie wages, attendance and daily advances are already tallied up. Saves at least an hour of headache every weekend.",
      audience: "contractor",
    },
    {
      name: "Er. Santosh Kumar",
      role: "Civil Contractor",
      city: "Patna, Bihar",
      rating: 5,
      highlight: "Stopped losing money on sumps",
      review:
        "For years I used to quote ₹1,650/sq ft turnkey and forget to price the septic tank, borewell, and plinth height separately. Additional Works tab puts those numbers right in front of me before I print the client quote. Saved my margin on two back-to-back projects.",
      audience: "contractor",
    },
    {
      name: "Maheshwar Goud",
      role: "Building Contractor",
      city: "Warangal, Telangana",
      rating: 5,
      highlight: "Rebar cutting wastage included",
      review:
        "Most young engineers calculate only net drawing steel weight and forget 3–5% cutting and lapping waste. This sheet adds the realistic site wastage factor automatically so our steel purchase matches what actually goes into the slab.",
      audience: "contractor",
    },
    {
      name: "Er. Pradeep Kulkarni",
      role: "Structural & Turnkey Builder",
      city: "Kolhapur, Maharashtra",
      rating: 4,
      highlight: "Clean Excel, easy for site staff",
      review:
        "No weird macros that break when you email the file to a client or open it on another office PC. My junior engineer learned how to update the Rates sheet in 20 minutes. Only wish it also had a built-in CAD import, though for ₹299 it already does more than enough.",
      audience: "contractor",
    },
    {
      name: "Dinesh Patel",
      role: "Residential Contractor",
      city: "Surat, Gujarat",
      rating: 5,
      highlight: "Side-by-side supplier quote check",
      review:
        "Steel and cement dealers quote different rates—some include unloading and GST, some don't. The Rate Quotes sheet puts two supplier offers on the exact same delivered-at-site basis. Caught a hidden ₹18/bag transport charge from one dealer last month.",
      audience: "contractor",
    },
    {
      name: "Er. Aravind Swamy",
      role: "Civil Engineer & Promoter",
      city: "Madurai, Tamil Nadu",
      rating: 5,
      highlight: "Tracks 4 active villa sites",
      review:
        "I handle 4 small residential sites simultaneously. The Projects tracker tab gives me a quick snapshot of budget spent vs remaining across all 4 clients without digging through four separate notebooks every Monday morning.",
      audience: "contractor",
    },
    {
      name: "Vikas Choudhary",
      role: "Stone & Masonry Contractor",
      city: "Jodhpur, Rajasthan",
      rating: 5,
      highlight: "Quick estimate on site visits",
      review:
        "When a plot owner calls me for a first meeting, they always ask 'roughly kitna kharcha aayega?'. Using the Quick Estimate tab with our Jodhpur rates, I give them a realistic range right there in 2 minutes instead of guessing blindly.",
      audience: "contractor",
    },
    {
      name: "Er. Debashish Mohanty",
      role: "Turnkey Contractor",
      city: "Bhubaneswar, Odisha",
      rating: 5,
      highlight: "What-if check for steel price hikes",
      review:
        "During monsoon, steel and sand prices jump 10–15% overnight. Before signing a 10-month fixed-rate contract, I run a +15% check on the What-If tab so I know how much contingency buffer to keep in my quotation.",
      audience: "contractor",
    },
    {
      name: "Rameshwar Verma",
      role: "Labour & Turnkey Contractor",
      city: "Raipur, Chhattisgarh",
      rating: 4,
      highlight: "Plaster & brickwork labour tally",
      review:
        "We use the workbook mostly for brickwork, plastering, and concrete quantities before negotiating piece-rates with our sub-contractors. Saves arguments later when the mason claims he did more square feet than the drawing shows.",
      audience: "contractor",
    },
    {
      name: "Er. Imran Khan",
      role: "Civil Contractor",
      city: "Kanpur, Uttar Pradesh",
      rating: 5,
      highlight: "Clear payment milestones for clients",
      review:
        "Homeowners always delay stage payments if they don't know what is due when. Sharing the Stage Budget and Cash Flow schedule at the start of the build makes clients keep funds ready before slab casting.",
      audience: "contractor",
    },
    {
      name: "Kiran Hegde",
      role: "Coastal Home Builder",
      city: "Mangaluru, Karnataka",
      rating: 5,
      highlight: "Exterior & roof waterproofing calc",
      review:
        "In coastal Karnataka, heavy rain means terrace waterproofing and exterior weather-coat paint are huge costs that thumb-rule estimates undercount. Exterior & Roof sheet calculates parapet and terrace areas properly so our quotes stay accurate.",
      audience: "contractor",
    },
  ];

  const visibleReviews = siteReviews.filter((rev) => rev.audience === role);
  const loopedReviews = [...visibleReviews, ...visibleReviews];

  const handleBuyClick = (source: string, overrideTotal?: number) => {
    trackEvent("buy_button_click", {
      role,
      source,
      value: overrideTotal ?? orderTotal,
      currency: "INR",
    });
    setIsCheckoutOpen(true);
  };

  const handleSelectTier = (tier: "base_299" | "bundle_499") => {
    if (tier === "base_299") {
      setSelectedAddonIds([]);
      trackEvent("tier_select", { role, tier: "base_299", value: 299, currency: "INR" });
      handleBuyClick("tier_card_299", 299);
    } else {
      setSelectedAddonIds(roleAddonIds);
      trackEvent("tier_select", { role, tier: "bundle_499", value: 499, currency: "INR" });
      handleBuyClick("tier_card_499", 499);
    }
  };

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const removeAddon = (id: string) => {
    setSelectedAddonIds((prev) => prev.filter((item) => item !== id));
  };

  const toggleBundle = () => {
    if (isBundleApplied) {
      setSelectedAddonIds([]);
    } else {
      setSelectedAddonIds(roleAddonIds);
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  // Show sticky mobile bottom bar only after scrolling past the hero
  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const buildersAskUs =
    role === "homeowner"
      ? [
          {
            q: "Can I check my contractor's cement and steel bill with this?",
            a: "Yes. Enter your slab, beam, column, or wall dimensions in yellow cells. The sheet calculates exact cement bags, steel kg, and brick counts with wastage so you can compare them against any contractor bill.",
          },
          {
            q: "I don't know Excel formulas — will I break anything?",
            a: "No. All formulas stay locked in green cells. You only type dimensions and local rates into the yellow input cells, or pick one of the 4 Starter Plans (2BHK, 3BHK, Villa, Renovation).",
          },
          {
            q: "Does this cover flat renovation, tiles, and painting too?",
            a: "Yes. Dedicated Paint & Tiles tabs plus the completed Flat Remodel example file give room-by-room tile box counts and paint litres.",
          },
        ]
      : [
          {
            q: "Can I update my own city rates and send a clean BOQ to clients?",
            a: "Yes. Change rates once on the Rates tab and all 44 sheets update automatically. You can print or export the 1-page Client Report directly for client sign-offs.",
          },
          {
            q: "Does it include steel cutting waste and peripheral works like sump and compound wall?",
            a: "Yes. It includes 3–5% steel cutting/lapping wastage, 5–8% mortar/tile waste, and a full Additional Works tab covering sump, septic tank, gate, and compound wall.",
          },
          {
            q: "Do I need macros or special Excel plugins?",
            a: "No. It is a clean .xlsx workbook using standard Excel formulas that work in Microsoft Excel 2016 or later on Windows, Mac, and mobile Excel.",
          },
        ];

  const faqs = [
    {
      q: "Does this work in Google Sheets or only Microsoft Excel?",
      a: "It works only in Microsoft Excel (2016 or later on Windows and Mac, plus the Microsoft Excel mobile app).",
    },
    {
      q: "Can I use it on my Android or iPhone, or do I need a laptop?",
      a: "You can open and enter numbers in the free Microsoft Excel app on Android/iPhone on site, or use a Windows/Mac laptop for faster typing and printing client PDFs.",
    },
    {
      q: "How do I receive the files after paying ₹299?",
      a: "Immediately after payment on Razorpay, your download link appears on screen and a backup download link + invoice is sent to your email.",
    },
    {
      q: "Is there any refund or is this a final sale?",
      a: "Because this is an instant digital Excel download, all sales are final. You can inspect all 44 sheet names and watch the walkthrough video on this page before buying.",
    },
    {
      q: "Is this useful for both Homeowners and Civil Contractors?",
      a: "Yes. Homeowners use it to estimate budgets and verify contractor bills; contractors and site engineers use it to prepare client BOQs, track material wastage, and tally site wages.",
    },
    {
      q: "Is it a one-time payment or a monthly subscription?",
      a: "One-time payment of ₹299 (or ₹499 for the 4-in-1 bundle). Zero monthly or yearly fees — you own the unlocked Excel files forever.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-amber-500 selection:text-slate-950 font-sans">
      {/* Focused Navigation Header */}
      <Header
        isFocusMode={true}
        productTitle={product.title}
        price={orderTotal}
        onCtaClick={() => handleBuyClick("header")}
      />

      {/* Top Delivery & Product Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 py-1.5 px-3 text-center text-[10px] sm:text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 shadow-xs">
        <Sparkles className="w-3.5 h-3.5 fill-current shrink-0" />
        <span className="leading-tight">
          🚀 SPECIAL LAUNCH: ₹299/- • INSTANT ON-SCREEN DOWNLOAD + EMAIL ATTACHMENT • 100% UNLOCKED EXCEL
        </span>
      </div>

      <main className="flex-1 pb-20 sm:pb-0">
        {/* 1. HERO SECTION */}
        <section className="relative pt-5 pb-8 sm:pt-8 sm:pb-12 overflow-hidden bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:32px_32px]">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-8 items-center">
              {/* Left Column: Emotion, Logic & Pricing Hook */}
              <div className="lg:col-span-6 space-y-3 sm:space-y-4 text-center lg:text-left">
                {/* Standards Authority Pill */}
                <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-400/10 to-amber-500/20 border-2 border-amber-500/70 text-xs text-slate-900 shadow-xs">
                  <span className="flex items-center gap-1.5 font-black text-amber-950 uppercase tracking-wide text-[11px] sm:text-xs">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse inline-block" />
                    👷 Built by a Senior Civil Engineer • 10+ Years On-Site Experience
                  </span>
                  <span className="text-amber-400 font-bold hidden sm:inline">•</span>
                  <span className="font-bold text-slate-800 text-[11px] sm:text-xs">
                    {role === "homeowner" ? "Follows Indian Building Rules" : "Follows IS & CPWD Rules"}
                  </span>
                  <span className="text-amber-400 font-bold hidden sm:inline">•</span>
                  <span className="text-amber-900 font-bold text-[11px] sm:text-xs">
                    44 Connected Sheets
                  </span>
                </div>

                {/* Persona Switch / Context Bar */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-xs font-black text-amber-950 uppercase tracking-wide">
                    <span>{role === "homeowner" ? "🏡 Homeowner Edition" : "👷 Contractor Edition"}</span>
                  </span>
                  <Link
                    href={role === "homeowner" ? "/p/construction-calculator-pro/contractor" : "/p/construction-calculator-pro/homeowner"}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-amber-700 bg-white border border-slate-200 hover:border-amber-300 px-2.5 py-1 rounded-full transition-colors"
                  >
                    <ArrowLeftRight className="w-3 h-3 text-amber-600" />
                    <span>
                      {role === "homeowner"
                        ? "Are you a Contractor? Switch here →"
                        : "Building your own home? Switch to Homeowner →"}
                    </span>
                  </Link>
                </div>

                {/* Primary Headline */}
                {role === "homeowner" ? (
                  <h1 className="text-2xl min-[380px]:text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-950 tracking-tight leading-[1.15]">
                    Building Your Own House?{" "}
                    <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 bg-clip-text text-transparent block mt-1 text-lg min-[380px]:text-xl sm:text-2xl lg:text-3xl">
                      Know Exact Material Costs, Check Contractor Bills &amp; Stop Overcharging.
                    </span>
                  </h1>
                ) : (
                  <h1 className="text-2xl min-[380px]:text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-950 tracking-tight leading-[1.15]">
                    Civil Contractor or Builder?{" "}
                    <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 bg-clip-text text-transparent block mt-1 text-lg min-[380px]:text-xl sm:text-2xl lg:text-3xl">
                      Make Neat Client Quotes &amp; BOQs in 15 Minutes Without Losing Profit.
                    </span>
                  </h1>
                )}

                {/* Subtitle */}
                {role === "homeowner" ? (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                    <strong className="text-slate-900 font-semibold block mb-0.5">
                      Simple Excel tool made for Indian house construction:
                    </strong>
                    Find out exact cement, steel, sand, and tile counts before work starts. Helps you check contractor bills, plan flat renovations, and stop wasting money on extra materials.
                  </p>
                ) : (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                    <strong className="text-slate-900 font-semibold block mb-0.5">
                      44-sheet Excel workbook built for Indian civil contractors &amp; site engineers:
                    </strong>
                    Update local rates once, include 3–5% steel cutting &amp; tile wastage, cover peripheral works (sump, compound wall), and print clean client BOQs fast.
                  </p>
                )}

                {/* 2 Highlight Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                  {role === "homeowner" ? (
                    <>
                      <div className="border border-amber-400 bg-amber-50/50 rounded-xl p-3 shadow-2xs transition-all ring-1 ring-amber-400/30">
                        <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                          <span>⚡</span>
                          <span>30-Second Starter Plans (2BHK, 3BHK, Villa)</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                          Don&apos;t want to measure every wall? Pick a starter plan and get an accurate total cost in under 60 seconds.
                        </p>
                      </div>

                      <div className="border border-amber-400 bg-amber-50/50 rounded-xl p-3 shadow-2xs transition-all ring-1 ring-amber-400/30">
                        <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                          <span>🔨</span>
                          <span>Renovation &amp; Bill Check</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                          Exact tile box counts &amp; paint litres per room. Check contractor bills and spot extra charges before you pay.
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="border border-amber-400 bg-amber-50/50 rounded-xl p-3 shadow-2xs transition-all ring-1 ring-amber-400/30">
                        <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                          <span>📐</span>
                          <span>Ready Client BOQs &amp; Quotes</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                          Print neat, itemized BOQ quotes for clients fast — win jobs without price arguments.
                        </p>
                      </div>

                      <div className="border border-amber-400 bg-amber-50/50 rounded-xl p-3 shadow-2xs transition-all ring-1 ring-amber-400/30">
                        <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                          <span>📊</span>
                          <span>Wastage &amp; Extra Works Sheet</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                          Includes 3–5% rebar cutting waste &amp; Extra Works sheet (sump, septic, compound wall) so nothing gets missed in quotes.
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Micro-Value Pill */}
                <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs text-emerald-900 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>₹299 One-Time Payment • Instant Download • Zero Subscriptions</span>
                </div>

                {/* Highlighted 2-Line Ease-of-Use Reassurance + Mini Visual */}
                <div className="rounded-xl bg-emerald-50 border-2 border-emerald-400 p-3 shadow-xs space-y-2 text-left">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-xs leading-snug">
                      <p className="font-extrabold text-emerald-950">
                        Zero Excel Skills Needed — Just Type Numbers in the Yellow Boxes.
                      </p>
                      <p className="text-emerald-900/90 mt-0.5 text-[11px]">
                        All formulas stay safely locked in green so you can never break them, and <strong>4 Ready Starter Plans + Step-by-Step Guides</strong> walk you through every click.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 bg-white/90 border border-emerald-200 rounded-lg px-2.5 py-1.5 text-[10px] font-mono">
                    <span className="text-slate-500 font-sans font-semibold mr-1">Example:</span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-200 border border-amber-400 text-slate-950 font-bold">
                      Length: 12 ft
                    </span>
                    <span className="text-slate-400 font-bold">×</span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-200 border border-amber-400 text-slate-950 font-bold">
                      Width: 10 ft
                    </span>
                    <span className="text-emerald-600 font-black">→</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold">
                      🔒 Auto Result: 120 sq.ft
                    </span>
                  </div>
                </div>

                {/* Action CTA Group */}
                <div className="pt-1 flex flex-col items-stretch sm:items-start justify-center lg:justify-start gap-2">
                  <button
                    id="btn-hero-cta"
                    type="button"
                    onClick={() => handleBuyClick("hero")}
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-4 sm:px-8 py-3 sm:py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs min-[360px]:text-sm sm:text-base shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 cursor-pointer whitespace-normal sm:whitespace-nowrap text-center leading-snug"
                  >
                    <span>Get Instant Access (₹{product.price})</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                  <p className="text-xs text-slate-600 leading-snug">
                    Works only in <strong>Microsoft Excel</strong> · {BUYERS_COUNT} buyers so far · Sales are final
                  </p>
                </div>

                {/* Technical Specs Badge Box */}
                <div className="p-2.5 rounded-xl bg-slate-100/90 border border-slate-200 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-[11px] text-slate-700 font-semibold shadow-2xs">
                  <span className="flex items-center gap-1">
                    <Laptop className="w-3.5 h-3.5 text-blue-600 shrink-0" /> .xlsx format
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Microsoft Excel (2016 to 365)
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Sliders className="w-3.5 h-3.5 text-amber-600 shrink-0" /> No macros required
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <BadgeCheck className="w-3.5 h-3.5 text-purple-600 shrink-0" /> Fully unlocked &amp; customizable
                  </span>
                </div>

                {/* UPI & Instant Payment Strip */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 pt-0.5 text-xs text-slate-500">
                  <span className="font-semibold text-slate-600 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    Instant Unlock with UPI:
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold text-slate-700">GPay</span>
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold text-purple-700">PhonePe</span>
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold text-sky-700">Paytm</span>
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold text-emerald-700">BHIM</span>
                  <span className="text-[10px] text-slate-400 font-medium">+ Cards &amp; NetBanking</span>
                </div>
              </div>

              {/* Right Column: Calculator Gallery */}
              <div className="lg:col-span-6 flex flex-col items-center">
                <div className="w-full">
                  <div className="mb-2.5 flex items-center justify-between text-xs px-1">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-black text-[11px] shadow-sm">
                      <BadgeCheck className="w-4 h-4 stroke-[2.5]" />
                      <span>BUILT BY A CIVIL ENGINEER • UNLOCKED EXCEL</span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-semibold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      44 Connected Tabs
                    </span>
                  </div>

                  <CalculatorGallery onUnlockClick={() => handleBuyClick("gallery")} />

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => openReel("main-calculator")}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Watch Walkthrough Video</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSheetModalOpen(true)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Layers className="w-3.5 h-3.5 text-amber-600" />
                      <span>See All 44 Sheet Names</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SIDE-BY-SIDE COMPARISON: FREE TEMPLATES VS ENGINEER BUILT */}
        <section className="py-7 sm:py-10 bg-slate-50/60 border-y border-slate-200">
          <div className="max-w-5xl mx-auto px-3.5 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-7">
              <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                Side-By-Side Comparison
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-950 mt-1.5 tracking-tight">
                {role === "homeowner"
                  ? "Free Online Sheets vs. Engineer-Built Toolkit"
                  : "Handwritten Diary Notes vs. Engineer-Built Toolkit"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-xl mx-auto">
                {role === "homeowner"
                  ? "Why rough verbal sq.ft rates make you overspend, and how clear item-by-item math protects your money:"
                  : "Why rough guesswork causes profit loss on site, and how clear BOQ quotes get faster client sign-offs:"}
              </p>
            </div>

            <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[540px]">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="py-3 px-3 sm:px-4 text-slate-500 font-semibold w-1/3">What You Get</th>
                      <th className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/60 font-bold w-1/3 rounded-t-xl">
                        Free / Rough Sheets
                      </th>
                      <th className="py-3 px-3 sm:px-4 text-emerald-800 bg-emerald-50/80 font-black w-1/3 rounded-t-xl border-2 border-emerald-400 border-b-0">
                        Construction Calculator Pro (Engineer Built)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-3 px-3 sm:px-4 font-semibold text-slate-900">Indian Building Rules</td>
                      <td className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/30">
                        ❌ Rough guesswork; often wrong for Indian houses
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-emerald-900 bg-emerald-50/40 font-semibold border-x-2 border-emerald-400">
                        ✅ Follows standard Indian building rules (IS &amp; CPWD)
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 sm:px-4 font-semibold text-slate-900">Feet &amp; Metres Switch</td>
                      <td className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/30">
                        ❌ Fixed to one unit; formulas break if you mix them
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-emerald-900 bg-emerald-50/40 font-semibold border-x-2 border-emerald-400">
                        ✅ 1-Click switch between Feet/Inches &amp; Metres
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 sm:px-4 font-semibold text-slate-900">Wastage Included</td>
                      <td className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/30">
                        ❌ Counts 0% waste; causes material shortages mid-work
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-emerald-900 bg-emerald-50/40 font-semibold border-x-2 border-emerald-400">
                        ✅ Includes 3–5% steel cutting &amp; 5–8% mortar/tile waste
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 sm:px-4 font-semibold text-slate-900">
                        {role === "homeowner" ? "Check Contractor Bills" : "Client Quotes & Site Check"}
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/30">
                        {role === "homeowner"
                          ? "❌ Only gives rough totals; cannot check contractor bills"
                          : "❌ Estimate only; misses cutting waste & site checks"}
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-emerald-900 bg-emerald-50/40 font-semibold border-x-2 border-emerald-400">
                        {role === "homeowner"
                          ? "✅ Dedicated Contractor Bill Check & Material Tracker"
                          : "✅ Client Quote Summary, Wage Register & Multi-Site Tracker"}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 sm:px-4 font-semibold text-slate-900">Excel Compatibility</td>
                      <td className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/30 rounded-b-xl">
                        ❌ May rely on complex macros or password-locked cells
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-emerald-900 bg-emerald-50/40 font-semibold border-2 border-emerald-400 border-t-0 rounded-b-xl">
                        ✅ Built for Microsoft Excel (Windows and Mac). No macros.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-700">
                  ⚡ 44 connected worksheets · 4 starter plans · instant download
                </span>
                <button
                  type="button"
                  onClick={() => handleBuyClick("comparison_table", 299)}
                  className="w-full sm:w-auto min-h-[48px] py-2.5 px-4 sm:px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer transition-all whitespace-normal sm:whitespace-nowrap text-center leading-snug"
                >
                  <span>Get Construction Calculator Pro (₹299)</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. THE "PAISA VASOOL" REALITY CHECK */}
        <section className="py-6 sm:py-8 bg-amber-500/10 border-b border-amber-200/80">
          <div className="max-w-5xl mx-auto px-3.5 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-5">
              <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-wider text-amber-900 bg-amber-200/80 border border-amber-300 px-2.5 py-0.5 rounded-full">
                Paisa Vasool Math
              </span>
              <h2 className="text-lg sm:text-2xl font-black text-slate-950 mt-1">
                {role === "homeowner"
                  ? "Why ₹299 is a Small Part of Your ₹15 Lakh+ Build"
                  : "Why ₹299 is Less Than 1 Hour of Site Expenses (on a ₹25L+ Project)"}
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 text-center">
              <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-center">
                <span className="text-[11px] text-slate-500 block truncate">1 Cement Bag</span>
                <span className="text-sm sm:text-lg font-black text-slate-900 font-mono mt-0.5">₹420 – ₹440</span>
                <span className="text-[10px] text-slate-600 font-medium block mt-0.5">Used in 20 min</span>
              </div>
              <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-center">
                <span className="text-[11px] text-slate-500 block truncate">
                  {role === "homeowner" ? "1 Family Dinner" : "Half-Day Mistri Wage"}
                </span>
                <span className="text-sm sm:text-lg font-black text-slate-900 font-mono mt-0.5">
                  {role === "homeowner" ? "₹800 – ₹1,200" : "₹450 – ₹600"}
                </span>
                <span className="text-[10px] text-slate-600 font-medium block mt-0.5">
                  {role === "homeowner" ? "Gone in 1 evening" : "Daily labor expense"}
                </span>
              </div>
              <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-center">
                <span className="text-[11px] text-slate-500 block truncate">
                  {role === "homeowner" ? "1 Day Supervisor" : "1 Trip Sand Freight"}
                </span>
                <span className="text-sm sm:text-lg font-black text-slate-900 font-mono mt-0.5">
                  {role === "homeowner" ? "₹1,000 – ₹1,500" : "₹800 – ₹1,200"}
                </span>
                <span className="text-[10px] text-slate-600 font-medium block mt-0.5">
                  {role === "homeowner" ? "Daily recurring cost" : "Site cartage / diesel"}
                </span>
              </div>
              <div className="bg-amber-500 text-slate-950 p-2.5 sm:p-3 rounded-xl border border-amber-400 shadow-md flex flex-col justify-center">
                <span className="text-[11px] font-bold block truncate">Construction Calculator Pro</span>
                <span className="text-sm sm:text-lg font-black font-mono mt-0.5">₹299 (one-time)</span>
                <span className="text-[10px] text-slate-900/80 font-semibold block mt-0.5">
                  {role === "homeowner" ? "One-time payment" : "Lifetime asset"}
                </span>
              </div>
            </div>

            <p className="text-center text-xs text-slate-700 mt-3 sm:mt-4 max-w-2xl mx-auto leading-relaxed">
              💡 <strong>The bottom line:</strong>{" "}
              {role === "homeowner"
                ? "Comparing ₹299 against everyday site costs makes it an easy decision before your construction starts."
                : "Less than a single half-day site expense — and you can reuse the Excel workbook across every future project."}
            </p>
          </div>
        </section>

        {/* 4. WHAT IS INSIDE THIS ₹299 PACK + 2 REAL TIERS + OPTIONAL ₹99 ADD-ONS */}
        <section id="what-you-get" className="py-7 sm:py-10 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-3.5 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
              <span className="text-[10px] sm:text-xs uppercase font-bold tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                Everything You Get Inside
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-slate-950 mt-1.5">
                What Is Inside This ₹299 Pack
              </h2>
            </div>

            {/* 3-Box Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5 mb-8">
              {/* Deliverable 1 */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-emerald-800 bg-emerald-100/70 border border-emerald-200 px-2 py-0.5 rounded font-bold">
                      3 Excel Files (.XLSX)
                    </span>
                    <span className="text-xs text-emerald-700 font-semibold font-mono">Main Tools</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">44-Sheet Main File + 2 Examples</h3>
                  <div className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Main 44-Sheet Excel File:</strong> 4 Ready Plans (2BHK, 3BHK, Villa, Remodel) for fast estimates + Beginner/Pro switch.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>New House 30x50 Example:</strong> A full sample house with real numbers and city rates so you can see how it works.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Flat Remodel Example:</strong> Sample flat renovation showing tile, paint, room costs &amp; cash plan.</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => openReel("main-calculator")}
                    className="animate-blink-glow w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 border-2 border-amber-300 text-slate-950 font-extrabold text-xs shadow-md shadow-amber-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer group hover:scale-[1.01]"
                  >
                    <span className="w-5 h-5 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                      <Play className="w-2.5 h-2.5 fill-amber-400 ml-0.5" />
                    </span>
                    <span className="tracking-tight">Watch 5-Minute Demo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsSheetModalOpen(true)}
                    className="w-full py-1.5 px-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5 text-amber-600" />
                    <span>Inspect All 44 Sheet Names &rarr;</span>
                  </button>
                </div>
              </div>

              {/* Deliverable 2 */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-blue-800 bg-blue-100/70 border border-blue-200 px-2 py-0.5 rounded font-bold">
                      13 Simple PDF Guides
                    </span>
                    <span className="text-xs text-blue-700 font-semibold font-mono">Step-by-Step</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">Step-by-Step Guides &amp; Sheets</h3>
                  <div className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>4-Week Plan:</strong> Simple weekly steps from measuring your plot to getting your final cost.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>Printable Site Sheets (A–F):</strong> Write down room measurements on site before typing into Excel.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>5 Practice Checks:</strong> Easy examples showing how to spot billing mistakes fast.</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-2.5 border-t border-slate-200 text-[11px] text-slate-500 font-mono">
                  Includes 43-page full step-by-step manual
                </div>
              </div>

              {/* Deliverable 3 */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-amber-800 bg-amber-100/70 border border-amber-200 px-2 py-0.5 rounded font-bold">
                      7 Bonus Guides
                    </span>
                    <span className="text-xs text-amber-800 font-semibold font-mono">Included Resources</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {role === "homeowner" ? "7 Homeowner & Quality Bonuses" : "7 Contractor Operations Bonuses"}
                  </h3>
                  <div className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                    {role === "homeowner" ? (
                      <>
                        <div className="flex items-start gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span><strong>Contractor Hiring Kit:</strong> 15 interview questions &amp; numerical scoring sheet.</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span><strong>Material Quality Tests:</strong> Silt jar test for sand, cement week check, rebar ISI test.</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span><strong>Snag List &amp; 5 Scripts:</strong> 120-checkpoint inspection &amp; WhatsApp scripts.</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-start gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span><strong>Subcontractor &amp; Piece-Rate Kit:</strong> Labour task rates &amp; daily wage register guidelines.</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span><strong>Material Quality &amp; Slump Check:</strong> On-site concrete slump test &amp; rebar testing norms.</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span><strong>Client Variation Orders:</strong> Written change order templates to prevent payment disputes.</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-2.5 border-t border-slate-200 text-[11px] text-slate-500 font-medium flex items-center justify-between">
                  <span>Included in Master Toolkit</span>
                  <span className="font-semibold text-slate-700">7 Reference Files</span>
                </div>
              </div>
            </div>

            {/* 2 Real Tier Cards: ₹299 and ₹499 (Best Value) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
              {/* Tier 1: ₹299 */}
              <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Standard Pack
                    </span>
                    <span className="text-2xl sm:text-3xl font-black font-mono text-slate-950">
                      ₹299
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-950">
                    Construction Calculator Pro
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Main 44-sheet Excel workbook for material takeoff, cost estimate, and bill checks.
                  </p>

                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-800">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>44 connected Excel sheets (.xlsx) with Feet &amp; Metres switch</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>4 pre-filled Starter Plans (2BHK, 3BHK, Villa, Renovation)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>2 worked examples (30×50 House &amp; Flat Remodel)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>13 PDF guides &amp; 7 bonus reference checklists</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectTier("base_299")}
                  className="mt-6 w-full min-h-[48px] py-3 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-all"
                >
                  <span>Get Calculator Pro, ₹299</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              {/* Tier 2: ₹499 (Recommended — Best Value) */}
              <div className="rounded-2xl border-2 border-amber-500 bg-amber-50/40 p-5 sm:p-6 flex flex-col justify-between relative shadow-md">
                <span className="absolute -top-3 right-5 px-3 py-0.5 rounded-full bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider shadow-xs">
                  Best Value
                </span>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                      4-in-1 Bundle
                    </span>
                    <span className="text-2xl sm:text-3xl font-black font-mono text-slate-950">
                      ₹499
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-950">
                    {role === "homeowner"
                      ? "Calculator Pro + 3 Homeowner Trackers"
                      : "Calculator Pro + 3 Contractor Trackers"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1">
                    {role === "homeowner"
                      ? "Everything in ₹299 plus 3 companion Excel workbooks for budgets, payments & snag checks."
                      : "Everything in ₹299 plus 3 companion Excel workbooks for site cash, labour & client bills."}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-800">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>Everything in Construction Calculator Pro (₹299)</strong>
                      </span>
                    </li>
                    {roleAddonIds.map((id) => {
                      const addon = ADDON_PRODUCTS[id];
                      if (!addon) return null;
                      return (
                        <li key={id} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>{addon.title}</strong> (₹{addon.price} separately)
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectTier("bundle_499")}
                  className="mt-6 w-full min-h-[48px] py-3 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 cursor-pointer transition-all"
                >
                  <span>Get 4-in-1 Bundle, ₹499</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>

            {/* Optional ₹99 Individual Companion Tools */}
            <div className="pt-5 border-t border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-slate-950">
                    Or Add Individual Companion Tools (₹99 Each)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Add any tracker to your ₹299 order, or select all 3 for ₹499 total.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={toggleBundle}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-900 font-bold text-xs cursor-pointer shrink-0"
                >
                  {isBundleApplied ? "Clear Selected Add-ons" : "Select All 3 Add-ons (₹499)"}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {roleAddonIds
                  .map((id) => ADDON_PRODUCTS[id])
                  .filter(Boolean)
                  .map((addon) => {
                    const isSelected = selectedAddonIds.includes(addon.id);
                    const hasReel = Boolean(REEL_VIDEOS[addon.id]);
                    return (
                      <div
                        key={addon.id}
                        className={`rounded-2xl p-4 border flex flex-col justify-between bg-slate-50 ${
                          isSelected ? "border-amber-500 ring-2 ring-amber-500/20" : "border-slate-200"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-[11px] font-mono font-bold text-slate-600">
                              Excel Workbook
                            </span>
                            <span className="text-sm font-black font-mono text-slate-950">
                              ₹{addon.price}
                            </span>
                          </div>
                          <h4 className="text-sm font-bold text-slate-950 leading-snug">
                            {addon.title}
                          </h4>
                          <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                            {addon.features.map((feat, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 space-y-2">
                          {hasReel && (
                            <button
                              type="button"
                              onClick={() => openReel(addon.id)}
                              className="w-full min-h-[44px] py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                              <span>Watch 60-Second Video</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleAddon(addon.id)}
                            className={`w-full min-h-[44px] py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer border ${
                              isSelected
                                ? "bg-emerald-600 text-white border-emerald-700"
                                : "bg-slate-900 hover:bg-slate-800 text-white border-slate-900"
                            }`}
                          >
                            {isSelected ? (
                              <>
                                <Check className="w-4 h-4 stroke-[2.5]" />
                                <span>Added (+₹99) · Tap to Remove</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-4 h-4" />
                                <span>Add to Order (+₹99)</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. HONEST FOMO & BUILDERS ASK US */}
        <section className="py-7 sm:py-9 bg-amber-50 border-b border-amber-200">
          <div className="max-w-4xl mx-auto px-3.5 sm:px-6 space-y-5">
            <div className="text-center space-y-2">
              <span className="inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-amber-950 bg-amber-200 px-3 py-1 rounded-full">
                {BUYERS_COUNT} buyers so far
              </span>
              <h2 className="text-lg sm:text-2xl font-black text-slate-950">
                {role === "homeowner"
                  ? "A wrong estimate before you start building is far costlier than ₹299."
                  : "Quotes and wage records done on scraps of paper cost you more than a ₹299 sheet."}
              </h2>
              {PRICE_RISE_ENABLED && (
                <p className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-amber-400 text-xs sm:text-sm font-bold text-slate-900 shadow-2xs">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    Launch price ₹299, going up to ₹{NEW_PRICE} on {PRICE_RISE_DATE}
                  </span>
                </p>
              )}
            </div>

            <div className="rounded-2xl bg-white border border-amber-200 p-4 sm:p-6 shadow-2xs">
              <h3 className="text-sm sm:text-base font-black text-slate-950 mb-3 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Builders ask us</span>
              </h3>
              <div className="space-y-3">
                {buildersAskUs.map((item, idx) => (
                  <div key={idx} className="border-t border-slate-100 pt-2.5 first:border-t-0 first:pt-0">
                    <p className="font-bold text-xs sm:text-sm text-slate-900">{item.q}</p>
                    <p className="text-xs sm:text-sm text-slate-700 mt-0.5 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. TESTIMONIALS MARQUEE */}
        {SHOW_TESTIMONIALS && (
          <section className="py-6 sm:py-8 bg-[#0a0f16] text-white border-y border-slate-800 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-3.5 sm:px-6 relative z-10 mb-4 sm:mb-6 text-center">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold text-[10px] sm:text-xs uppercase tracking-wider mb-1.5">
                <Sparkles className="w-3 h-3" />
                <span>Real Site Experiences</span>
              </div>
              <h2 className="text-lg sm:text-2xl font-black text-white tracking-tight">
                Used on {BUYERS_COUNT} Construction Sites Across India
              </h2>
              {SHOW_AGGREGATE_STATS && (
                <div className="mt-2 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-4 bg-slate-900/80 border border-slate-800 px-3 py-1 rounded-xl text-xs">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="font-bold text-slate-200">
                    <strong className="text-white">4.9 / 5</strong> Rating
                  </span>
                  <span className="text-slate-600 hidden sm:inline">•</span>
                  <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                    <BadgeCheck className="w-3.5 h-3.5" /> 100% Verified Excel Buyers
                  </span>
                </div>
              )}
            </div>

            {/* Marquee Track */}
            <div className="relative w-full overflow-hidden py-1">
              <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#0a0f16] to-transparent z-20 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#0a0f16] to-transparent z-20 pointer-events-none" />

              <div className="animate-marquee gap-3.5 pr-3.5">
                {loopedReviews.map((rev, idx) => (
                  <div
                    key={idx}
                    className="w-[250px] min-[360px]:w-[280px] sm:w-[320px] shrink-0 bg-slate-900/95 border border-slate-800 rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between hover:border-amber-500/50 transition-all shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < (rev.rating || 5)
                                  ? "fill-amber-400 text-amber-400"
                                  : "fill-slate-700 text-slate-700"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-1.5 py-0.5 rounded-full">
                          <BadgeCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                          Verified
                        </span>
                      </div>

                      <div className="mb-1.5">
                        <span className="inline-block px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 font-bold text-[10px]">
                          ★ {rev.highlight}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-300 leading-relaxed italic line-clamp-4">
                        &ldquo;{rev.review}&rdquo;
                      </p>
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-slate-800/80">
                      <div className="font-bold text-xs text-white truncate">{rev.name}</div>
                      <p className="text-[10px] text-slate-400 truncate">
                        {rev.role} • <span className="text-slate-300">{rev.city}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 7. HOW IT WORKS IN 3 STEPS */}
        <section className="py-7 sm:py-9 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-3.5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-black text-slate-950 text-center mb-5">
              How It Works in 3 Steps
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-mono font-bold text-amber-800 uppercase">Step 1</span>
                <h3 className="text-sm sm:text-base font-black text-slate-950 mt-1">Pay Once</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Pay ₹299 (or ₹499 bundle) via UPI, Card, or NetBanking on Razorpay.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-mono font-bold text-amber-800 uppercase">Step 2</span>
                <h3 className="text-sm sm:text-base font-black text-slate-950 mt-1">Receive Files by Email</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Download immediately on screen and get a backup link sent to your email.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-mono font-bold text-amber-800 uppercase">Step 3</span>
                <h3 className="text-sm sm:text-base font-black text-slate-950 mt-1">Open in Microsoft Excel</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Enter dimensions in yellow cells; locked green cells calculate totals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. PRICING & OFFER CARD (DYNAMIC & COMPACT — HEAD STYLE) */}
        <section className="py-6 sm:py-8 max-w-2xl mx-auto px-3.5 sm:px-6">
          <div className="rounded-2xl bg-white border-2 border-amber-400 p-4 sm:p-5 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 font-black text-[9px] sm:text-[10px] uppercase px-2.5 py-0.5 rounded-bl-xl">
              {isBundleApplied ? "4-in-1 Bundle Offer" : "Special Launch Offer"}
            </div>

            <div className="text-center pb-3 border-b border-slate-100">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">
                Instant Download • Zero Subscriptions • Lifetime Access
              </span>
              <h3 className="text-lg sm:text-xl font-black text-slate-950 mt-0.5">
                {isBundleApplied
                  ? role === "contractor"
                    ? "Construction Calculator Pro + Contractor 4-in-1 Bundle"
                    : "Construction Calculator Pro + Homeowner 4-in-1 Bundle"
                  : selectedAddonIds.length > 0
                  ? `Construction Calculator Pro + ${selectedAddonIds.length} Companion Tool${selectedAddonIds.length > 1 ? "s" : ""}`
                  : "Construction Calculator Pro Package"}
              </h3>

              <div className="mt-2 flex items-center justify-center gap-2.5">
                <span className="text-2xl sm:text-3xl font-black text-slate-950 font-mono">
                  ₹{orderTotal}/-
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] sm:text-xs uppercase tracking-wide">
                  One-Time Payment
                </span>
              </div>
            </div>

            {/* 3 Key Value Props */}
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] sm:text-xs text-slate-700">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>44 connected Excel sheets</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>
                  {isBundleApplied
                    ? role === "contractor"
                      ? "3 Contractor Site Trackers"
                      : "3 Homeowner Companion Tools"
                    : "Dual units (Feet & Metres)"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>13 PDF guides + 7 checklists</span>
              </div>
            </div>

            {/* 1-Click 4-in-1 Bundle Toggle */}
            <button
              type="button"
              onClick={toggleBundle}
              className={`w-full mb-3 p-3 rounded-xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                isBundleApplied
                  ? "bg-amber-50 border-amber-500 ring-2 ring-amber-400/30"
                  : "bg-slate-50 hover:bg-amber-50/40 border-dashed border-amber-400"
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <div
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isBundleApplied
                      ? "bg-amber-500 border-amber-600 text-slate-950"
                      : "bg-white border-slate-400"
                  }`}
                >
                  {isBundleApplied && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[9px] font-black uppercase">
                      🔥 Best Value
                    </span>
                    <span className="text-xs font-extrabold text-slate-950">
                      Upgrade to 4-in-1 Bundle (+₹200)
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-slate-600 mt-0.5 leading-snug">
                    {role === "contractor"
                      ? "Includes all 3 Contractor Site Trackers (Petty Cash, Wage Register & Running Bills)"
                      : "Includes all 3 Homeowner Trackers (Budget Tracker, Payment Milestones & Snag Checklist)"}
                  </p>
                </div>
              </div>
              <span className="font-mono font-black text-xs sm:text-sm text-emerald-700 shrink-0">
                ₹499
              </span>
            </button>

            <button
              id="btn-pricing-cta"
              type="button"
              onClick={() => handleBuyClick("final_cta")}
              className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs min-[360px]:text-sm sm:text-base shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-normal sm:whitespace-nowrap text-center leading-snug"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>
                {isBundleApplied
                  ? `Get 4-in-1 Bundle (₹${orderTotal})`
                  : `Get the Package (₹${orderTotal})`}
              </span>
            </button>

            {isBundleApplied && (
              <div className="mt-2 text-center">
                <button
                  type="button"
                  onClick={() => setSelectedAddonIds([])}
                  className="text-[11px] text-slate-500 hover:text-slate-800 underline transition-colors cursor-pointer"
                >
                  Or get the standalone calculator package only (₹299)
                </button>
              </div>
            )}

            <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-slate-500 text-center">
              <span className="flex items-center gap-1 font-semibold text-slate-700">
                <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                Instant UPI &amp; Cards (GPay, PhonePe, Paytm)
              </span>
              <span>•</span>
              <span className="text-slate-600 font-medium">
                Works only in Microsoft Excel · Sales are final
              </span>
            </div>
          </div>
        </section>

        {/* 9. FREQUENTLY ASKED QUESTIONS */}
        <section className="py-7 sm:py-10 max-w-3xl mx-auto px-3.5 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-5 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-2.5">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full min-h-[48px] p-4 text-left font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 transition-transform shrink-0 ${
                      openFaq === idx ? "rotate-180 text-amber-600" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-4 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/70">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* MOBILE STICKY BOTTOM BAR */}
      {showStickyBar && (
        <div className="fixed bottom-0 inset-x-0 z-30 p-2.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg sm:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-slate-600 truncate">
                {isBundleApplied ? "4-in-1 Bundle" : "Calculator Pro"}
              </div>
              <div className="text-base font-black font-mono text-slate-950">
                ₹{orderTotal}/-
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleBuyClick("sticky_bar")}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer shrink-0"
            >
              <span>Get Instant Access</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}

      <Footer />

      {/* Checkout Drawer / Modal */}
      <CheckoutModal
        product={product}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        selectedAddonIds={selectedAddonIds}
        onRemoveAddon={removeAddon}
        onToggleAddon={toggleAddon}
        onToggleBundle={toggleBundle}
        onWatchDemo={(addonId) => openReel(addonId)}
        targetAudience={role}
      />

      {/* Video Walkthrough Modal */}
      <ReelPreviewModal
        isOpen={isReelModalOpen}
        onClose={() => setIsReelModalOpen(false)}
        activeReelId={activeReelId}
        onSelectReel={(id) => setActiveReelId(id)}
        selectedAddonIds={selectedAddonIds}
        onToggleAddon={toggleAddon}
        onOpenCheckout={() => {
          setIsReelModalOpen(false);
          handleBuyClick("reel_modal");
        }}
      />

      {/* 40-Tab Detailed Inspection Modal */}
      <SheetCatalogModal
        isOpen={isSheetModalOpen}
        onClose={() => setIsSheetModalOpen(false)}
        onOpenCheckout={() => {
          setIsSheetModalOpen(false);
          handleBuyClick("sheet_modal");
        }}
        sheets={product.workbookSheets}
        price={orderTotal}
      />
    </div>
  );
}
