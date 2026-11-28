"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  CheckCircle,
  FileSpreadsheet,
  Download,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
  Laptop,
  Search,
  CheckCircle2,
  Sliders,
  ChevronDown,
  X,
  Layers,
  XCircle,
  Mail,
  Check,
  PackageCheck,
  ShieldAlert,
  ShoppingCart,
  Plus,
  Trash2,
  Play,
  Star,
  BadgeCheck,
  ArrowLeftRight
} from "lucide-react";
import {
  PRODUCTS,
  ADDON_PRODUCTS,
  HOMEOWNER_ADDON_IDS,
  CONTRACTOR_ADDON_IDS,
  REEL_VIDEOS
} from "@/data/products";
import { SHOW_AGGREGATE_STATS, SHOW_TESTIMONIALS } from "@/config/landingConfig";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CalculatorGallery from "@/components/CalculatorGallery";
import dynamic from "next/dynamic";
import { trackEvent } from "@/components/TrackingScripts";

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

export default function ConstructionCalculatorLanding({ role }: ConstructionCalculatorLandingProps) {
  const product = PRODUCTS["construction-calculator-pro"];
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isSheetModalOpen, setIsSheetModalOpen] = useState(false);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [isReelModalOpen, setIsReelModalOpen] = useState(false);
  const [activeReelId, setActiveReelId] = useState("main-calculator");

  const openReel = (id: string) => {
    setActiveReelId(id);
    setIsReelModalOpen(true);
  };

  const roleAddonIds =
    role === "contractor" ? CONTRACTOR_ADDON_IDS : HOMEOWNER_ADDON_IDS;
  const isBundleApplied = selectedAddonIds.length >= 3;
  const bundleDiscount = isBundleApplied ? 97 : 0;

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

  const addonsSubtotal = selectedAddonIds.reduce(
    (sum, id) => sum + (ADDON_PRODUCTS[id]?.price || 0),
    0
  );
  const orderTotal = product.price + addonsSubtotal - bundleDiscount;

  const hasTrackedViewContent = useRef(false);
  useEffect(() => {
    if (hasTrackedViewContent.current) return;
    hasTrackedViewContent.current = true;

    trackEvent("ViewContent", {
      content_name: `${product.title} (${role === "contractor" ? "Contractor" : "Homeowner"})`,
      content_ids: [product.id],
      content_type: "product",
      value: product.price,
      currency: "INR",
    });

    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("bundle") === "true") {
        setSelectedAddonIds(roleAddonIds);
      }
      if (urlParams.get("checkout") === "true") {
        setIsCheckoutOpen(true);
      }
    }
  }, [product.title, product.id, product.price, role, roleAddonIds]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const siteReviews = [
    // === 15 HOMEOWNER REVIEWS ===
    {
      name: "Karthik Ramanathan",
      role: "Independent Homeowner",
      city: "Chennai, Tamil Nadu",
      rating: 5,
      highlight: "Saved ₹1.3L on rebar quote",
      review: "My contractor quoted 11.2 tons of steel for our house. I plugged our slab spans into the steel calculator sheet and it showed around 9.1 tons with cutting wastage. Showed him the printout and we settled on 9.3 tons. That alone saved us over a lakh at the structural stage.",
      audience: "homeowner",
    },
    {
      name: "Abhishek Verma",
      role: "IT Professional / Homebuilder",
      city: "Lucknow, Uttar Pradesh",
      rating: 5,
      highlight: "Stopped blind contractor overbilling",
      review: "Every few days the supervisor on site was asking for '50 bags cement aur mangwao'. The plaster calculation sheet helped me cross-check the actual wall area and mix ratios. Found out he had ordered 30 bags extra. Huge peace of mind when you're managing construction alongside an IT job.",
      audience: "homeowner",
    },
    {
      name: "Venkat Rao & Sravani",
      role: "First-time House Builders",
      city: "Hyderabad, Telangana",
      rating: 5,
      highlight: "Caught 23 missing cement bags",
      review: "The contractor bill check sheet flagged our cement billing. The contractor billed 195 bags of OPC, but the sheet calculated 172 bags maximum for that slab area. We counted the empty sacks on site and found a clear discrepancy of 23 bags. Caught it before releasing payment.",
      audience: "homeowner",
    },
    {
      name: "Gaurav Mehta",
      role: "Apartment Renovation",
      city: "Mumbai, Maharashtra",
      rating: 5,
      highlight: "Zero tile & paint wastage excess",
      review: "We renovated our 2BHK in Andheri. The pre-filled renovation example gave us the exact box count for 2x2 vitrified tiles including cutting wastage. Our thekedar usually adds 15-20% extra boxes on his own; this sheet kept the order tight and we had almost zero leftover tiles.",
      audience: "homeowner",
    },
    {
      name: "Deepak Sharma",
      role: "Independent Home Builder",
      city: "Jaipur, Rajasthan",
      rating: 4,
      highlight: "Clean Excel with zero macros",
      review: "Takes about 15 minutes to explore the starter plans and tabs initially, but the master rate sheet makes it worth it. In Jaipur our brick and aggregate rates change every few months, so updating local rates once and having the entire project re-calculate automatically is very convenient.",
      audience: "homeowner",
    },
    {
      name: "Arunachalam & Priya",
      role: "Working Couple",
      city: "Bengaluru, Karnataka",
      rating: 5,
      highlight: "Prevented ₹34,000 tile markup",
      review: "Our contractor asked us to buy 45 extra boxes of Italian finish tiles for 'cutting wastage'. We calculated room by room using the tile sheet and found 14 extra boxes was more than enough. Saved around ₹34,000 on tile purchases alone.",
      audience: "homeowner",
    },
    {
      name: "George Thomas",
      role: "NRI Homeowner",
      city: "Kochi, Kerala (Remote from Dubai)",
      rating: 5,
      highlight: "Caught defects before final payout",
      review: "Building a home in Kochi while working in Dubai is stressful because you rely entirely on WhatsApp photos. The handover checklist helped my brother inspect the finishing work and identify hollow tile patches before we released the contractor's final retention payment.",
      audience: "homeowner",
    },
    {
      name: "Raghavendra Kulkarni",
      role: "Independent Homeowner",
      city: "Mysuru, Karnataka",
      rating: 5,
      highlight: "Bank loan BOQ approved easily",
      review: "Our SBI home loan manager asked for a proper stage-wise cost estimate before clearing the second tranche. Instead of paying an architect ₹5,000 just for a rough breakup, I filled the 3BHK starter plan with Mysore rates and printed the Client Report. Loan officer accepted it right away.",
      audience: "homeowner",
    },
    {
      name: "Sunita Deshmukh",
      role: "Retired School Principal",
      city: "Nagpur, Maharashtra",
      rating: 5,
      highlight: "Caught compound wall omission",
      review: "Two local contractors gave us lump-sum quotes for our G+1 house, and neither mentioned the compound wall, underground sump, or gate. Because I had checked the Additional Works tab beforehand, I asked both of them to include it in writing before we signed.",
      audience: "homeowner",
    },
    {
      name: "Manoj & Kavitha Nair",
      role: "Homebuilders",
      city: "Thrissur, Kerala",
      rating: 4,
      highlight: "Helped plan kitchen & bath tiles",
      review: "Took me a Sunday afternoon to get used to all the tabs, since there are 40 of them. Once we understood the yellow cells, we used the Paint & Tiles sheet to check our kitchen and 3 bathroom wall tiles. Saved us from buying extra dado boxes.",
      audience: "homeowner",
    },
    {
      name: "Harpreet Singh",
      role: "Building 2-Storey Home",
      city: "Chandigarh",
      rating: 5,
      highlight: "Checked mason's brick count",
      review: "Our thekedar told us 9-inch outer walls would need 32,000 bricks for the ground floor. I put the wall lengths minus window openings in the Bricks sheet and got 25,800 with breakage. Ordered 26,000 first and only needed 400 more at the end.",
      audience: "homeowner",
    },
    {
      name: "Prashant Tiwari",
      role: "First-time Builder",
      city: "Indore, Madhya Pradesh",
      rating: 5,
      highlight: "Used on phone at the site",
      review: "I don't carry a laptop to the plot. Opened the workbook on the free Excel app on my Android phone whenever the centering contractor came for stage payment. Just checking the Stage Checklist before releasing cash saved a lot of later rework.",
      audience: "homeowner",
    },
    {
      name: "Nikhil & Swati Joshi",
      role: "Flat Remodel",
      city: "Pune, Maharashtra",
      rating: 5,
      highlight: "Painter putty & primer check",
      review: "Our painter quoted 18 buckets of emulsion and 22 bags of wall putty for a 1,150 sq ft flat. Entered the room sizes in Paint & Tiles and saw 11 buckets was plenty with 2 coats. Confronted him politely with the numbers and he agreed to bill on actuals.",
      audience: "homeowner",
    },
    {
      name: "Srinivasulu Reddy",
      role: "Owner-Builder",
      city: "Vijayawada, Andhra Pradesh",
      rating: 4,
      highlight: "Good for direct material buying",
      review: "We gave only labour contract and bought cement, sand, and steel ourselves. Order List tab tells you how much to order stage by stage so bags don't sit in the open getting spoiled by rain. Very practical if you buy your own materials.",
      audience: "homeowner",
    },
    {
      name: "Farhan Siddiqui",
      role: "Duplex Construction",
      city: "Bhopal, Madhya Pradesh",
      rating: 5,
      highlight: "AAC blocks vs Red bricks check",
      review: "Was confused between red bricks and AAC blocks because everyone on site had a different opinion. The Material Compare sheet showed the exact mortar and labour cost difference along with wall weight. Made it easy for my father and me to decide.",
      audience: "homeowner",
    },

    // === 15 CONTRACTOR REVIEWS ===
    {
      name: "Er. Suresh Patil",
      role: "Civil Contractor",
      city: "Pune, Maharashtra",
      rating: 5,
      highlight: "Closes client quotes in 24 hours",
      review: "As a contractor in Pune, clients used to argue over rough diary estimates. Now I enter the room measurements, put in current local material rates, and hand them a neat professional quote summary. Gives clients confidence and deals close much faster without back-and-forth.",
      audience: "contractor",
    },
    {
      name: "Er. Rajeshwar Rao",
      role: "Turnkey Contractor & Builder",
      city: "Hyderabad, Telangana",
      rating: 5,
      highlight: "Additional works tab saved margins",
      review: "Earlier we used to miss sump, compound wall and staircase calculations in client lump-sum quotes, losing ₹40k-₹50k profit. This workbook covers every peripheral site element with local rate overrides so our tender margins stay 100% protected.",
      audience: "contractor",
    },
    {
      name: "R. Murugesan",
      role: "Senior Site Supervisor",
      city: "Coimbatore, Tamil Nadu",
      rating: 5,
      highlight: "Feet & Inches unit toggle",
      review: "Most residential drawings in Tamil Nadu are in feet and inches, but steel rebar is billed in kilograms or tons. The unit toggle handles that without breaking formulas. The steel calculations match standard site practice. Handy reference even for our junior site engineers.",
      audience: "contractor",
    },
    {
      name: "Er. Vikramaditya Singh",
      role: "Residential Contractor",
      city: "Delhi NCR",
      rating: 5,
      highlight: "Client report PDF wins tenders",
      review: "The 1-page Client Report PDF wins client trust immediately. When clients see IS-code aligned concrete and rebar breakup instead of a handwritten slip, they don't negotiate our rate down. Closed three independent villa contracts in Greater Noida using this.",
      audience: "contractor",
    },
    {
      name: "Anand Joshi",
      role: "Civil Contractor",
      city: "Ahmedabad, Gujarat",
      rating: 5,
      highlight: "Dispute-free Saturday wage payout",
      review: "The labour attendance and wage sheet replaced our physical site register. Every Saturday evening when we pay weekly mistri and coolie wages, attendance and daily advances are already tallied up. Saves at least an hour of headache every weekend.",
      audience: "contractor",
    },
    {
      name: "Er. Santosh Kumar",
      role: "Civil Contractor",
      city: "Patna, Bihar",
      rating: 5,
      highlight: "Stopped losing money on sumps",
      review: "For years I used to quote ₹1,650/sq ft turnkey and forget to price the septic tank, borewell, and plinth height separately. Additional Works tab puts those numbers right in front of me before I print the client quote. Saved my margin on two back-to-back projects.",
      audience: "contractor",
    },
    {
      name: "Maheshwar Goud",
      role: "Building Contractor",
      city: "Warangal, Telangana",
      rating: 5,
      highlight: "Rebar cutting wastage included",
      review: "Most young engineers calculate only net drawing steel weight and forget 3–5% cutting and lapping waste. This sheet adds the realistic site wastage factor automatically so our steel purchase matches what actually goes into the slab.",
      audience: "contractor",
    },
    {
      name: "Er. Pradeep Kulkarni",
      role: "Structural & Turnkey Builder",
      city: "Kolhapur, Maharashtra",
      rating: 4,
      highlight: "Clean Excel, easy for site staff",
      review: "No weird macros that break when you email the file to a client or open it on another office PC. My junior engineer learned how to update the Rates sheet in 20 minutes. Only wish it also had a built-in CAD import, though for ₹299 it already does more than enough.",
      audience: "contractor",
    },
    {
      name: "Dinesh Patel",
      role: "Residential Contractor",
      city: "Surat, Gujarat",
      rating: 5,
      highlight: "Side-by-side supplier quote check",
      review: "Steel and cement dealers quote different rates—some include unloading and GST, some don't. The Rate Quotes sheet puts two supplier offers on the exact same delivered-at-site basis. Caught a hidden ₹18/bag transport charge from one dealer last month.",
      audience: "contractor",
    },
    {
      name: "Er. Aravind Swamy",
      role: "Civil Engineer & Promoter",
      city: "Madurai, Tamil Nadu",
      rating: 5,
      highlight: "Tracks 4 active villa sites",
      review: "I handle 4 small residential sites simultaneously. The Projects tracker tab gives me a quick snapshot of budget spent vs remaining across all 4 clients without digging through four separate notebooks every Monday morning.",
      audience: "contractor",
    },
    {
      name: "Vikas Choudhary",
      role: "Stone & Masonry Contractor",
      city: "Jodhpur, Rajasthan",
      rating: 5,
      highlight: "Quick estimate on site visits",
      review: "When a plot owner calls me for a first meeting, they always ask 'roughly kitna kharcha aayega?'. Using the Quick Estimate tab with our Jodhpur rates, I give them a realistic range right there in 2 minutes instead of guessing blindly.",
      audience: "contractor",
    },
    {
      name: "Er. Debashish Mohanty",
      role: "Turnkey Contractor",
      city: "Bhubaneswar, Odisha",
      rating: 5,
      highlight: "What-if check for steel price hikes",
      review: "During monsoon, steel and sand prices jump 10–15% overnight. Before signing a 10-month fixed-rate contract, I run a +15% check on the What-If tab so I know how much contingency buffer to keep in my quotation.",
      audience: "contractor",
    },
    {
      name: "Rameshwar Verma",
      role: "Labour & Turnkey Contractor",
      city: "Raipur, Chhattisgarh",
      rating: 4,
      highlight: "Plaster & brickwork labour tally",
      review: "We use the workbook mostly for brickwork, plastering, and concrete quantities before negotiating piece-rates with our sub-contractors. Saves arguments later when the mason claims he did more square feet than the drawing shows.",
      audience: "contractor",
    },
    {
      name: "Er. Imran Khan",
      role: "Civil Contractor",
      city: "Kanpur, Uttar Pradesh",
      rating: 5,
      highlight: "Clear payment milestones for clients",
      review: "Homeowners always delay stage payments if they don't know what is due when. Sharing the Stage Budget and Cash Flow schedule at the start of the build makes clients keep funds ready before slab casting.",
      audience: "contractor",
    },
    {
      name: "Kiran Hegde",
      role: "Coastal Home Builder",
      city: "Mangaluru, Karnataka",
      rating: 5,
      highlight: "Exterior & roof waterproofing calc",
      review: "In coastal Karnataka, heavy rain means terrace waterproofing and exterior weather-coat paint are huge costs that thumb-rule estimates undercount. Exterior & Roof sheet calculates parapet and terrace areas properly so our quotes stay accurate.",
      audience: "contractor",
    },
  ];

  const visibleReviews = siteReviews.filter(
    (rev) => rev.audience === "all" || rev.audience === role
  );
  const loopedReviews = [...visibleReviews, ...visibleReviews];


  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-amber-500 selection:text-slate-950 font-sans">
      {/* Focused Navigation Header */}
      <Header
        isFocusMode={true}
        productTitle={product.title}
        price={orderTotal}
        onCtaClick={() => setIsCheckoutOpen(true)}
      />

      {/* Top Delivery & Product Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 py-1.5 px-3 text-center text-[10px] sm:text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 shadow-xs">
        <Sparkles className="w-3.5 h-3.5 fill-current shrink-0" />
        <span className="leading-tight">
          🚀 SPECIAL LAUNCH: ₹299/- (Regular ₹999/-) • INSTANT ON-SCREEN DOWNLOAD + EMAIL ATTACHMENT • 100% UNLOCKED EXCEL
        </span>
      </div>

      <main className="flex-1 pb-16 sm:pb-0">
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
                    👷 Built by a Senior Civil Engineer (10+ Years On-Site, 20+ Homes Built)
                  </span>
                  <span className="text-amber-400 font-bold hidden sm:inline">•</span>
                  <span className="font-bold text-slate-800 text-[11px] sm:text-xs">
                    Uses relevant IS &amp; CPWD norms
                  </span>
                  <span className="text-amber-400 font-bold hidden sm:inline">•</span>
                  <span className="text-amber-900 font-bold text-[11px] sm:text-xs">
                    40 Connected Sheets
                  </span>
                  <span className="text-amber-400 font-bold hidden sm:inline">•</span>
                  <span className="text-amber-900 font-bold text-[11px] sm:text-xs">
                    5-Min Demo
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

                {/* Primary Headline (Dynamic based on selected persona) */}
                {role === "homeowner" ? (
                  <h1 className="text-2xl min-[380px]:text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-950 tracking-tight leading-[1.15]">
                    Building Your Dream Home?{" "}
                    <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 bg-clip-text text-transparent block mt-1 text-lg min-[380px]:text-xl sm:text-2xl lg:text-3xl">
                      Plan Costs, Audit Contractor Bills &amp; Stop Overrun Before Concrete Pours.
                    </span>
                  </h1>
                ) : (
                  <h1 className="text-2xl min-[380px]:text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-950 tracking-tight leading-[1.15]">
                    Civil Contractor or Builder?{" "}
                    <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 bg-clip-text text-transparent block mt-1 text-lg min-[380px]:text-xl sm:text-2xl lg:text-3xl">
                      Quote Itemized Client BOQs in 15 Minutes with Real Site Margins.
                    </span>
                  </h1>
                )}

                {/* Subtitle (Dynamic based on selected persona) */}
                {role === "homeowner" ? (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                    <strong className="text-slate-900 font-semibold block mb-0.5">
                      The all-in-one Excel estimation system calibrated for Indian site realities:
                    </strong>
                    Estimate cement, steel, sand and tiles before work starts. Built to help home builders cross-check contractor running bills, flat renovators plan finishes, and stop costly material leakage.
                  </p>
                ) : (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                    <strong className="text-slate-900 font-semibold block mb-0.5">
                      The all-in-one Excel estimation system calibrated for Indian site realities:
                    </strong>
                    Prepare accurate client quotes fast with local rate overrides, calculate rebar and brick wastage, manage mistri/coolie daily registers, and stop losing profit on unbilled extra work.
                  </p>
                )}

                {/* Watch 5-Minute Demo Button */}
                <div className="pt-1 pb-0.5 flex justify-center lg:justify-start">
                  <button
                    type="button"
                    onClick={() => openReel("main-calculator")}
                    className="animate-blink-glow w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-2.5 sm:py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs min-[360px]:text-sm sm:text-base border-2 border-amber-300 shadow-md shadow-amber-500/25 transition-all cursor-pointer group hover:scale-[1.02]"
                  >
                    <span className="w-6 h-6 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                      <Play className="w-3 h-3 fill-amber-400 ml-0.5" />
                    </span>
                    <span className="tracking-tight">Watch 5-Minute Demo</span>
                    <span className="relative flex h-2.5 w-2.5 shrink-0 ml-0.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-600"></span>
                    </span>
                  </button>
                </div>

                {/* 2 Focused Use Cases */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left pt-0.5">
                  {role === "homeowner" ? (
                    <>
                      <div className="border border-amber-400 bg-amber-50/50 rounded-xl p-3 shadow-2xs transition-all ring-1 ring-amber-400/30">
                        <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                          <span>⚡</span>
                          <span>30-Second Starter Plans (2BHK, 3BHK, Villa)</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                          Don&apos;t want to measure every wall? Pick a 3BHK starter plan and get an accurate total cost in under 60 seconds.
                        </p>
                      </div>

                      <div className="border border-amber-400 bg-amber-50/50 rounded-xl p-3 shadow-2xs transition-all ring-1 ring-amber-400/30">
                        <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                          <span>🔨</span>
                          <span>Renovation &amp; Bill Audit</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                          Room-by-room tile box counts &amp; paint liters. Audit contractor running bills with 5% variance flag before payment.
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="border border-amber-400 bg-amber-50/50 rounded-xl p-3 shadow-2xs transition-all ring-1 ring-amber-400/30">
                        <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                          <span>📐</span>
                          <span>Automated Client BOQs &amp; Quotations</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                          Export branded, itemized BOQs for clients in 5 minutes — win bids without price disputes.
                        </p>
                      </div>

                      <div className="border border-amber-400 bg-amber-50/50 rounded-xl p-3 shadow-2xs transition-all ring-1 ring-amber-400/30">
                        <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                          <span>📊</span>
                          <span>Site Wastage &amp; Unbilled Extra Works</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                          Built-in 3–5% rebar cutting buffers &amp; Additional Works ledger (sump, septic, compound wall) — recovers ₹25,000+ in unbilled extra works on your very first client project.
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
                    onClick={() => setIsCheckoutOpen(true)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-8 py-3 sm:py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs min-[360px]:text-sm sm:text-base shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 cursor-pointer whitespace-normal sm:whitespace-nowrap text-center leading-snug"
                  >
                    <span>Get Instant Access (₹{product.price})</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                  {role === "homeowner" && (
                    <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-2xl sm:rounded-full bg-emerald-50 border border-emerald-200 text-[10px] sm:text-[11px] font-semibold text-emerald-900 text-center leading-snug">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Instant email download link + WhatsApp delivery confirmation — Works directly on your phone and laptop</span>
                    </div>
                  )}
                </div>

                {/* Technical Specs Badge Box */}
                <div className="p-2.5 rounded-xl bg-slate-100/90 border border-slate-200 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-[11px] text-slate-700 font-semibold shadow-2xs">
                  <span className="flex items-center gap-1">
                    <Laptop className="w-3.5 h-3.5 text-blue-600 shrink-0" /> .xlsx format
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Native Excel (2016 to 365)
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
                      40 Connected Tabs
                    </span>
                  </div>

                  <CalculatorGallery onUnlockClick={() => setIsCheckoutOpen(true)} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SIDE-BY-SIDE COMPARISON: FREE TEMPLATES VS ENGINEER BUILT */}
        <section className="py-7 sm:py-10 bg-slate-50/60 border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-3.5 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-7">
              <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                Side-By-Side Comparison
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-950 mt-1.5 tracking-tight">
                {role === "homeowner"
                  ? "Free Generic Spreadsheets vs. Civil Engineer Built Toolkit"
                  : "Manual Diary Estimating vs. Civil Engineer Built Toolkit"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-xl mx-auto">
                {role === "homeowner"
                  ? "Why rough verbal sq.ft rates cause budget overruns, and how an itemized system protects your savings:"
                  : "Why rough thumb rules cause margin leakage on site, and how an itemized BOQ speeds up client approvals:"}
              </p>
            </div>

            {/* COMPARISON TABLE */}
            <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[540px]">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="py-3 px-3 sm:px-4 text-slate-500 font-semibold w-1/3">Feature / Capability</th>
                      <th className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/60 font-bold w-1/3 rounded-t-xl">
                        Many free templates
                      </th>
                      <th className="py-3 px-3 sm:px-4 text-emerald-800 bg-emerald-50/80 font-black w-1/3 rounded-t-xl border-2 border-emerald-400 border-b-0">
                        Construction Calculator Pro (Engineer Built)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-3 px-3 sm:px-4 font-semibold text-slate-900">Engineering Standards</td>
                      <td className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/30">
                        ❌ Often generic guesswork; may not align with Indian codes
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-emerald-900 bg-emerald-50/40 font-semibold border-x-2 border-emerald-400">
                        ✅ Built with reference to relevant IS (IS 456, IS 1200) and CPWD norms
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 sm:px-4 font-semibold text-slate-900">Unit Flexibility</td>
                      <td className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/30">
                        ❌ Often rigid single unit; formulas may break when mixing units
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-emerald-900 bg-emerald-50/40 font-semibold border-x-2 border-emerald-400">
                        ✅ 1-Click toggle between Feet/Inches (Residential) &amp; Metres
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 sm:px-4 font-semibold text-slate-900">Site Wastage Margins</td>
                      <td className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/30">
                        ❌ Often assumes 0% waste; can cause shortages &amp; site halts
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-emerald-900 bg-emerald-50/40 font-semibold border-x-2 border-emerald-400">
                        ✅ Built-in 3–5% rebar cutting, 5–8% mortar &amp; tile buffers
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 sm:px-4 font-semibold text-slate-900">
                        {role === "homeowner" ? "Contractor Bill Auditing" : "Client BOQ & Site Reconciliation"}
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/30">
                        {role === "homeowner"
                          ? "❌ Often estimate only; may not cross-check running bills"
                          : "❌ Often estimate only; ignores cutting wastage & site reconciliation"}
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-emerald-900 bg-emerald-50/40 font-semibold border-x-2 border-emerald-400">
                        {role === "homeowner"
                          ? "✅ 5% variance flag highlights bill items to review"
                          : "✅ Built-in 3–5% wastage buffers & variance check stops material loss on site"}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 sm:px-4 font-semibold text-slate-900">Excel Compatibility</td>
                      <td className="py-3 px-3 sm:px-4 text-rose-700 bg-rose-50/30 rounded-b-xl">
                        ❌ May rely on complex macros or password-locked cells
                      </td>
                      <td className="py-3 px-3 sm:px-4 text-emerald-900 bg-emerald-50/40 font-semibold border-2 border-emerald-400 border-t-0 rounded-b-xl">
                        ✅ Built for Microsoft Excel (Windows and Mac). No macros. Not for Google Sheets.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-700">
                  ⚡ 40 connected worksheets · 4 starter plans · instant download
                </span>
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full sm:w-auto py-2.5 px-4 sm:px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer transition-all whitespace-normal sm:whitespace-nowrap text-center leading-snug"
                >
                  <span>Get Construction Calculator Pro (₹299)</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. THE "PAISA VASOOL" REALITY CHECK */}
        <section className="py-6 sm:py-8 bg-amber-500/10 border-y border-amber-200/80">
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
                ? "If it helps you spot even 10 extra bags of cement on a bill, that is already more than the price of the toolkit."
                : "If it prevents underquoting by even 1 bag of cement or 10 kg of rebar on your next client tender, it pays for itself 50x over on day one."}
            </p>
          </div>
        </section>

        {/* 4. THE COMPLETE BUNDLE BOX: WHAT YOU RECEIVE */}
        <section className="py-7 sm:py-10 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-3.5 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
              <span className="text-[10px] sm:text-xs uppercase font-bold tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                Complete Deliverables Package
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-slate-950 mt-1.5">
                Complete Construction Toolkit Box
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
              {/* Deliverable 1 */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-emerald-800 bg-emerald-100/70 border border-emerald-200 px-2 py-0.5 rounded font-bold">
                      3 Excel Workbooks (.XLSX)
                    </span>
                    <span className="text-xs text-amber-700 font-semibold font-mono">Core Engines</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">40-Sheet Master + 2 Project Examples</h3>
                  <div className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Blank Master Engine (40 Tabs):</strong> 4 Starter Plans (2BHK, 3BHK, Villa, Renovation) for an instant estimate + Beginner/Pro mode.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>New House 30x50 Example:</strong> Fully worked independent house with live drawing quantities and city rates.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Flat Renovation Example:</strong> Apartment remodel with finishes, room costs &amp; cash flow.</span>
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
                    <span className="relative flex h-2 w-2 shrink-0 ml-0.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsSheetModalOpen(true)}
                    className="w-full py-1.5 px-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5 text-amber-600" />
                    <span>Inspect All 40 Sheet Names &rarr;</span>
                  </button>
                </div>
              </div>

              {/* Deliverable 2 */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-blue-800 bg-blue-100/70 border border-blue-200 px-2 py-0.5 rounded font-bold">
                      13 PDF Guides &amp; Kits
                    </span>
                    <span className="text-xs text-blue-700 font-semibold font-mono">Execution Plan</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">Implementation Kit &amp; Worksheets</h3>
                  <div className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>4-Week Action Plan:</strong> Weekly checklists from plot measurements to signed estimate.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>Printable Worksheets A–F:</strong> Take dual readings on site before typing into Excel.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>5 Practical Exercises:</strong> Practice identifying quantity discrepancies.</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-2.5 border-t border-slate-200 text-[11px] text-slate-500 font-mono">
                  Includes 43-page combined master guide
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
          </div>
        </section>





        {/* 6. COMPLETE SITE OPERATIONS (ADD-ONS) */}
        <section id="business-tools" className="py-7 sm:py-10 bg-white text-slate-900 border-y border-slate-200 relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-3.5 sm:px-6 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-7">
              <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full inline-block">
                Optional Companion Tools • ₹99 Each
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-950 mt-1.5">
                {role === "homeowner"
                  ? "Homeowner Companion Tools: Budget, Payments & Quality"
                  : "Contractor Companion Tools: Expenses, Labour & Payments"}
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                {role === "homeowner"
                  ? "Essential companion Excel workbooks built for Homeowners to track house budget, stage-wise contractor payment milestones, and on-site quality before work is covered."
                  : "Essential companion Excel workbooks built for Contractors to track daily site petty cash, weekly mistri/coolie wages, and client milestone billing."}
              </p>
            </div>

            {/* 4-IN-1 BUNDLE PROMO BANNER */}
            <div className="mb-5 sm:mb-6 rounded-2xl bg-gradient-to-r from-amber-50 via-white to-emerald-50 border-2 border-amber-400/90 p-3.5 sm:p-4 shadow-2xs">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-0.5 text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-black text-[10px] uppercase">
                      ⚡ 4-IN-1 BUNDLE SAVINGS
                    </span>
                    <span className="text-emerald-700 font-bold text-xs font-mono">
                      Save ₹1,397 (74% OFF Total Value)
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-slate-950 tracking-tight">
                    {role === "homeowner"
                      ? "Construction Calculator Pro + Homeowner 4-in-1 Master Bundle (₹499)"
                      : "Construction Calculator Pro + Contractor 4-in-1 Master Bundle (₹499)"}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Get all 4 master toolkits for ₹499 (Regular ₹1,896 — Save 74% today)
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <span className="text-xs text-slate-400 line-through font-mono block">₹1,896</span>
                    <span className="text-lg sm:text-xl font-black text-slate-950 font-mono">₹499</span>
                  </div>
                  <button
                    type="button"
                    onClick={toggleBundle}
                    className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shadow-xs ${
                      isBundleApplied
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20"
                    }`}
                  >
                    {isBundleApplied ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>Bundle Selected</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Select 4-in-1 Bundle</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* 3 ADDON CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
              {roleAddonIds.map((id) => ADDON_PRODUCTS[id]).filter(Boolean).map((addon) => {
                const isSelected = selectedAddonIds.includes(addon.id);
                const hasReel = Boolean(REEL_VIDEOS[addon.id]);
                return (
                  <div
                    key={addon.id}
                    className={`rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between transition-all border bg-white ${
                      isSelected
                        ? "border-emerald-500 ring-2 ring-emerald-500/20 shadow-md"
                        : "border-slate-200 hover:border-slate-300 shadow-2xs"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-mono font-bold uppercase text-amber-900 bg-amber-100/70 border border-amber-200/80 px-2 py-0.5 rounded">
                          {addon.badge || "Excel Tool"}
                        </span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Add-on:</span>
                          <span className="text-base font-black font-mono text-slate-900">₹{addon.price}</span>
                        </div>
                      </div>

                      <h3 className="text-sm font-bold text-slate-950 leading-snug">{addon.title}</h3>

                      <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                        {addon.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-snug text-[11px]">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-3.5 pt-3 border-t border-slate-100 space-y-1.5">
                      {hasReel && (
                        <button
                          type="button"
                          onClick={() => openReel(addon.id)}
                          className="animate-blink-glow w-full py-2 px-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 border border-amber-300 text-slate-950 font-extrabold text-xs shadow-sm shadow-amber-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer group hover:scale-[1.01]"
                        >
                          <span className="w-4 h-4 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                            <Play className="w-2 h-2 fill-amber-400 ml-0.5" />
                          </span>
                          <span className="tracking-tight">Watch 60-Second Demo</span>
                          <span className="relative flex h-2 w-2 shrink-0 ml-0.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
                          </span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          isSelected
                            ? "bg-emerald-600 hover:bg-rose-600 text-white"
                            : "bg-slate-900 hover:bg-slate-800 text-white shadow-xs"
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                            <span>Added (+₹99) · Tap to Remove</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Tool (+₹99)</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* STREAMLINED ORDER BAR */}
            <div className="mt-4 sm:mt-6 rounded-2xl bg-slate-50 border border-slate-200 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-extrabold text-sm text-slate-900">Current Total: ₹{orderTotal}</span>
                  {isBundleApplied ? (
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                      4-in-1 Bundle Active
                    </span>
                  ) : selectedAddonIds.length > 0 ? (
                    <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">
                      +{selectedAddonIds.length} add-on{selectedAddonIds.length > 1 ? "s" : ""}
                    </span>
                  ) : null}
                </div>
                <p className="text-[11px] text-slate-500">
                  Instant on-screen delivery + permanent backup link sent to your email.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsCheckoutOpen(true)}
                className="py-2 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-md shadow-amber-500/20 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>Continue to Checkout (₹{orderTotal})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* 7. VERIFIED REVIEWS MARQUEE */}
        {SHOW_TESTIMONIALS && (
        <section className="py-6 sm:py-8 bg-[#0a0f16] text-white border-y border-slate-800 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 relative z-10 mb-4 sm:mb-6 text-center">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold text-[10px] sm:text-xs uppercase tracking-wider mb-1.5">
              <Sparkles className="w-3 h-3" />
              <span>Real Site Experiences</span>
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-white tracking-tight">
              Used on 250+ Construction Sites Across India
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

        {/* 8. PRICING & OFFER CARD (DYNAMIC & COMPACT) */}
        <section className="py-5 sm:py-7 max-w-2xl mx-auto px-3.5 sm:px-6">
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
                <span className="text-sm sm:text-base font-bold text-slate-400 line-through">
                  ₹{isBundleApplied ? 1896 : 999}
                </span>
                <span className="text-2xl sm:text-3xl font-black text-slate-950 font-mono">
                  ₹{orderTotal}/-
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] sm:text-xs uppercase tracking-wide">
                  {isBundleApplied ? "74% OFF" : "70% OFF"}
                </span>
              </div>
            </div>

            {/* 3 Key Value Props */}
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] sm:text-xs text-slate-700">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>40 connected Excel sheets</span>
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

            {/* Highlighted 2-Line Ease-of-Use Reassurance */}
            <div className="mb-3 rounded-xl bg-emerald-50 border-2 border-emerald-400 p-2.5 sm:p-3 text-left space-y-2">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-[11px] sm:text-xs leading-snug">
                  <p className="font-extrabold text-emerald-950">
                    Zero Excel Skills Needed — Just Type Numbers in the Yellow Boxes.
                  </p>
                  <p className="text-emerald-900/90 mt-0.5 text-[10px] sm:text-[11px]">
                    All formulas stay safely locked in green so you can never break them, and <strong>4 Ready Starter Plans + Step-by-Step Guides</strong> walk you through every click.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 bg-white/90 border border-emerald-200 rounded-lg px-2 py-1 text-[10px] font-mono">
                <span className="px-1.5 py-0.5 rounded bg-amber-200 border border-amber-400 text-slate-950 font-bold">
                  12 ft
                </span>
                <span className="text-slate-400 font-bold">×</span>
                <span className="px-1.5 py-0.5 rounded bg-amber-200 border border-amber-400 text-slate-950 font-bold">
                  10 ft
                </span>
                <span className="text-emerald-600 font-black">→</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold">
                  🔒 Auto Result: 120 sq.ft
                </span>
              </div>
            </div>

            {/* 1-Click Most Popular 4-in-1 Bundle Upgrade Toggle */}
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
                      🔥 Most Popular
                    </span>
                    <span className="text-xs font-extrabold text-slate-950">
                      Upgrade to 4-in-1 Bundle (+₹200)
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-slate-600 mt-0.5 leading-snug">
                    {role === "contractor"
                      ? "Includes all 3 Contractor Site Trackers (Petty Cash, Wage Register & Running Bills) — Save 74%"
                      : "Includes all 3 Homeowner Trackers (Budget Tracker, Payment Milestones & Snag Checklist) — Save 74%"}
                  </p>
                </div>
              </div>
              <span className="font-mono font-black text-xs sm:text-sm text-emerald-700 shrink-0">
                ₹499
              </span>
            </button>

            <button
              id="btn-pricing-cta"
              onClick={() => setIsCheckoutOpen(true)}
              className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs min-[360px]:text-sm sm:text-base shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-normal sm:whitespace-nowrap text-center leading-snug"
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
                  Or get the standalone calculator package only
                </button>
              </div>
            )}

            {/* Trust line */}
            <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-slate-500 text-center">
              <span className="flex items-center gap-1 font-semibold text-slate-700">
                <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                Instant UPI &amp; Cards (GPay, PhonePe, Paytm)
              </span>
              <span>•</span>
              <span className="text-slate-600 font-medium">
                Immediate Screen Download + Email Backup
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
            {[
              ...(role === "homeowner"
                ? [
                    {
                      q: "I am not good at Excel. Can I still use this?",
                      a: "100% Yes. All complex formula cells are locked in green so you can never break them. You only enter simple dimensions into yellow boxes, or just click one of the 4 starter blueprints."
                    }
                  ]
                : []),
              {
                q: "What exactly do I receive inside the package?",
                a: "You receive the Master 40-Sheet Construction Calculator Excel (.xlsx) file with 4 instant Starter Plans (2BHK, 3BHK, Villa, Renovation) and Beginner/Pro mode, two completed reference project files (New House 30x50 and Flat Renovation), 13 PDF implementation guides with printable site worksheets, and 7 bonus resources including material test checklists."
              },
              role === "homeowner"
                ? {
                    q: "Do I need prior civil engineering experience to use this?",
                    a: "No. The system is designed specifically for homeowners. Beginner mode activates plain-English guidance on every tab and marks advanced sheets as optional. You can pick a ready-made starter plan to get an estimate in 30 seconds, or enter your room sizes in the yellow input cells. All formulas in green cells calculate automatically."
                  }
                : {
                    q: "Can I customize the workbook with my local material and labour rates?",
                    a: "Yes, 100%. All yellow cells are open for your local cement, steel, sand, brick, and labour rates. Update them once on the Rates tab, and all 40 connected sheets instantly recalculate your client quote with your target profit margin. You can also save multiple city rate sets in the Rate Library."
                  },
              {
                q: "Will this work on my version of Excel or other spreadsheet software?",
                a: "Construction Calculator Pro requires Microsoft Excel 2016 or later (including Excel 2019, 2021, and Microsoft 365) on Windows or Mac. The workbook uses native multi-tab formulas and formatting with zero macros. Note: It is not tested on or recommended for Google Sheets, LibreOffice, or Apple Numbers."
              },
              {
                q: "How does the dual units system work?",
                a: "In Quick Start and Setup, a single cell lets you toggle between Feet and Metres. Lengths, room areas, concrete volumes, rebar steel weight, and brick counts across all 40 calculation sheets adapt immediately."
              },
              {
                q: role === "homeowner" ? "What is the 'Additional Works' sheet?" : "How does the workbook handle external site works?",
                a: "Most estimates fail because they only count the main rooms and miss external structures. The Additional Works sheet automatically calculates quantities and costs for your underground sump, overhead tank, septic tank & soak pit, compound wall, gates, borewell, rainwater pit, and driveway paving, feeding directly into your master Cost Estimate."
              },
              {
                q: "How does digital delivery and support work?",
                a: "Immediately upon payment, your complete digital toolkit (.zip bundle) is displayed on screen for instant download and automatically attached to your confirmation email. For any questions, our team (support@thinktools.in) will assist you promptly."
              }
            ].map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-3.5 sm:p-4 text-left font-semibold text-xs sm:text-sm text-slate-900 flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform shrink-0 ${
                      openFaq === idx ? "rotate-180 text-amber-600" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2.5 bg-slate-50/70">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 inset-x-0 z-30 p-2 sm:p-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] bg-white/95 backdrop-blur-md border-t border-slate-200 sm:hidden flex items-center justify-between gap-2 shadow-lg">
        <div className="shrink-0 min-w-0 pr-1">
          <span className="text-[9px] text-slate-500 block font-medium">One-Time Payment</span>
          <div className="flex items-center gap-1.5">
            <span className="text-sm min-[360px]:text-base font-black text-slate-900 font-mono">₹{orderTotal}</span>
            {isBundleApplied ? (
              <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                Bundle (₹499)
              </span>
            ) : selectedAddonIds.length > 0 ? (
              <span className="text-[9px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">
                +{selectedAddonIds.length} add-on{selectedAddonIds.length > 1 ? "s" : ""}
              </span>
            ) : null}
          </div>
        </div>

        <button
          onClick={() => setIsCheckoutOpen(true)}
          className="flex-1 py-2 px-2.5 sm:px-3 rounded-xl bg-amber-500 text-slate-950 font-black text-[11px] min-[360px]:text-xs flex items-center justify-center gap-1 shadow-md shadow-amber-500/20 cursor-pointer whitespace-normal text-center leading-tight"
        >
          <span>Get Instant Access</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </button>
      </div>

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
        onWatchDemo={openReel}
        targetAudience={role}
      />

      {/* 9:16 Instagram Reels Walkthrough Modal */}
      <ReelPreviewModal
        isOpen={isReelModalOpen}
        onClose={() => setIsReelModalOpen(false)}
        activeReelId={activeReelId}
        onSelectReel={(id) => setActiveReelId(id)}
        selectedAddonIds={selectedAddonIds}
        onToggleAddon={toggleAddon}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        targetAudience={role}
      />

      {/* 40-Tab Detailed Inspection Modal (Dynamic Lazy-Loaded) */}
      <SheetCatalogModal
        isOpen={isSheetModalOpen}
        onClose={() => setIsSheetModalOpen(false)}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        sheets={product.workbookSheets}
        price={product.price}
      />
    </div>
  );
}