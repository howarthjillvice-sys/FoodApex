import { labRd, manufacturing, bakeryPremix, cleanLabel } from "../assets";

export interface SearchResultItem {
  id: string;
  title: string;
  type: "Products" | "Technical Documents" | "Whitepapers" | "News & Insights" | "Applications" | "Certifications";
  category: string;
  description: string;
  tags: string[];
  href: string;
  image?: string;
  specs?: { label: string; value: string }[];
  downloadType?: "PDF" | "COA" | "MSDS" | "Spec Sheet";
}

export const searchableData: SearchResultItem[] = [
  /* ════════════════════════════════════════════════════════════
     PRODUCTS - 全产品线
     ════════════════════════════════════════════════════════════ */
  
  /* ── Bio-Enzymes 生物酶制剂 ── */
  {
    id: "prod-amylase",
    title: "ApexZyme™ Amylase Series (Alpha & Maltogenic)",
    type: "Products",
    category: "Bio-Enzymes",
    description: "High-purity fungal alpha-amylase and maltogenic amylase for starch modification in bread, cake, and syrup production. Reduces dough viscosity while enabling controlled sugar release and anti-staling performance.",
    tags: ["amylase", "enzyme", "starch", "bread", "bakery", "anti-staling", "maltogenic"],
    href: "/products/bio-enzymes",
    image: labRd,
    specs: [
      { label: "Activity", value: "≥30,000 U/g" },
      { label: "Form", value: "Liquid / Powder" },
      { label: "Dosage", value: "0.01–0.05% on flour" },
    ],
  },
  {
    id: "prod-xylanase",
    title: "ApexZyme™ Xylanase XY-500",
    type: "Products",
    category: "Bio-Enzymes",
    description: "Endo-1,4-beta-D-xylanase system targeting water-unextractable arabinoxylans in wheat and rye. Improves volume by 10–20%, reduces crumb firmness, enhances dough handling.",
    tags: ["xylanase", "enzyme", "volume", "whole wheat", "rye", "dough"],
    href: "/products/bio-enzymes",
    image: labRd,
    specs: [
      { label: "Activity", value: "≥50,000 U/g" },
      { label: "pH Range", value: "4.5–6.5" },
    ],
  },
  {
    id: "prod-tgase",
    title: "ApexZyme™ TGase TG-50 (Transglutaminase)",
    type: "Products",
    category: "Bio-Enzymes",
    description: "Microbial transglutaminase for protein cross-linking — improves gluten network strength, dough elasticity, sliceability in bread, noodles, and meat analogues.",
    tags: ["tgase", "transglutaminase", "protein", "gluten", "noodles", "meat analogue"],
    href: "/products/bio-enzymes",
    image: labRd,
    specs: [
      { label: "Activity", value: "≥100 U/g" },
      { label: "Application", value: "Bread, Noodles, Surimi" },
    ],
  },
  {
    id: "prod-glucose-oxidase",
    title: "ApexZyme™ Glucose Oxidase GOX-200",
    type: "Products",
    category: "Bio-Enzymes",
    description: "Oxidizes glucose to hydrogen peroxide and gluconic acid for dough strengthening and natural antimicrobial preservative effect in clean-label applications.",
    tags: ["glucose oxidase", "preservative", "clean label", "dough strength", "antimicrobial"],
    href: "/products/bio-enzymes",
    image: cleanLabel,
    specs: [
      { label: "Activity", value: "≥200 U/g" },
      { label: "Clean Label", value: "E-Number Free" },
    ],
  },
  {
    id: "prod-pectinase",
    title: "ApexZyme™ Pectinase PC-100",
    type: "Products",
    category: "Bio-Enzymes",
    description: "Fruit juice clarification and yield enhancement enzyme. Breaks down pectin for improved filtration, clarity, and extraction efficiency in juice and wine production.",
    tags: ["pectinase", "juice", "clarification", "beverage", "extraction", "filtration"],
    href: "/products/bio-enzymes",
    image: labRd,
    specs: [
      { label: "Activity", value: "≥10,000 U/g" },
      { label: "Application", value: "Juice, Wine, Plant Extracts" },
    ],
  },

  /* ── Meat & Seafood 肉类与水产 ── */
  {
    id: "prod-8020a",
    title: "ApexMarine™ 8020A Moisture Retention Agent",
    type: "Products",
    category: "Meat & Seafood",
    description: "Patented marine phospho-protein complex for Pangasius, Sea Bass, Tilapia fillet processing. Boosts yield from 66% to 78%+ through superior water-binding capacity.",
    tags: ["seafood", "pangasius", "sea bass", "moisture", "yield", "fillet", "frozen"],
    href: "/products/meat-seafood-enhancers",
    image: manufacturing,
    specs: [
      { label: "Dosage", value: "0.3–0.8% on fish weight" },
      { label: "Yield Improvement", value: "+10 to +15%" },
    ],
  },
  {
    id: "prod-6000s",
    title: "ApexMarine™ 6000S Surimi Gel Strengthener",
    type: "Products",
    category: "Meat & Seafood",
    description: "Advanced TGase system for surimi gelation enhancement. Improves gel strength by 25–40%, delivering firmer texture in kamaboko, crab sticks, and imitation products.",
    tags: ["surimi", "gel strength", "tgase", "kamaboko", "imitation crab", "fish ball"],
    href: "/products/meat-seafood-enhancers",
    image: manufacturing,
    specs: [
      { label: "Dosage", value: "0.1–0.4% on raw material" },
      { label: "Gel Strength Increase", value: "+25 to +40%" },
    ],
  },
  {
    id: "prod-6700",
    title: "ApexMarine™ 6700 Tenderizing Enzyme",
    type: "Products",
    category: "Meat & Seafood",
    description: "Controlled protease system for squid ring and shellfish tenderization. Reduces toughness while preserving structural integrity during high-temperature cooking.",
    tags: ["squid", "shellfish", "tenderizer", "protease", "octopus", "snails"],
    href: "/products/meat-seafood-enhancers",
    image: manufacturing,
    specs: [
      { label: "Dosage", value: "0.05–0.2% on weight" },
      { label: "Treatment Time", value: "30–120 minutes" },
    ],
  },
  {
    id: "prod-4005",
    title: "ApexMeat™ 4005 Poultry Tenderizer",
    type: "Products",
    category: "Meat & Seafood",
    description: "Plant-derived protease complex for chicken feet, skewer meats, and BBQ applications. Achieves consistent tenderness within 2–6 hours of marinade soak at 0–8°C.",
    tags: ["poultry", "chicken feet", "tenderizer", "bbq", "skewers", "marinade"],
    href: "/products/meat-seafood-enhancers",
    image: manufacturing,
    specs: [
      { label: "Dosage", value: "0.1–0.5% on meat weight" },
      { label: "Temperature", value: "0–8°C" },
    ],
  },
  {
    id: "prod-nc2",
    title: "ApexMeat™ NC-2 Compound Marinade Base",
    type: "Products",
    category: "Meat & Seafood",
    description: "All-in-one compound marinade base integrating moisture retention, flavor-binding, and texture optimization. Compatible with vacuum-tumbling and brine injection equipment.",
    tags: ["marinade", "pork", "beef", "mutton", "injection", "tumbling"],
    href: "/products/meat-seafood-enhancers",
    image: manufacturing,
    specs: [
      { label: "Dosage", value: "Custom per application" },
      { label: "Equipment", value: "Tumbler / Injector" },
    ],
  },
  {
    id: "prod-7050",
    title: "ApexMarine™ 7050 Freeze-Thaw Stabilizer",
    type: "Products",
    category: "Meat & Seafood",
    description: "Composite cryoprotectant and polysaccharide blend preventing ice crystal formation and texture degradation in frozen seafood. Extends frozen shelf-life by 2×.",
    tags: ["freeze-thaw", "frozen", "stabilizer", "iqf", "shelf-life", "cryoprotectant"],
    href: "/products/meat-seafood-enhancers",
    image: manufacturing,
    specs: [
      { label: "Dosage", value: "0.5–1.5% on product weight" },
      { label: "Temperature Range", value: "-20°C to +8°C" },
    ],
  },

  /* ── Bakery Premixes 烘焙预混料 ── */
  {
    id: "prod-bb400",
    title: "ApexBread™ BB-400 Bread Improver Complex",
    type: "Products",
    category: "Bakery Premixes",
    description: "Multi-functional enzyme + emulsifier complex for industrial sliced bread. Delivers 15–25% volume increase, improved crumb softness, and 30+ day anti-staling performance.",
    tags: ["bread", "improver", "volume", "softness", "sliced bread", "industrial"],
    href: "/products/bakery-premixes",
    image: bakeryPremix,
    specs: [
      { label: "Dosage", value: "0.3–0.8% on flour" },
      { label: "Volume Increase", value: "+15 to +25%" },
    ],
  },
  {
    id: "prod-ca200",
    title: "ApexCake™ CA-200 Cake & Sponge System",
    type: "Products",
    category: "Bakery Premixes",
    description: "Complete aeration and crumb structure system for high-ratio cakes, sponge cakes, and chiffon products. Enables stable batter at low mixing speed with reduced egg/leavening costs.",
    tags: ["cake", "sponge", "chiffon", "aeration", "muffin", "layer cake"],
    href: "/products/bakery-premixes",
    image: bakeryPremix,
    specs: [
      { label: "Dosage", value: "1.5–4% on flour" },
      { label: "Application", value: "High-ratio cakes" },
    ],
  },
  {
    id: "prod-mo100",
    title: "ApexMochi™ MO-100 Mochi Specialty Premix",
    type: "Products",
    category: "Bakery Premixes",
    description: "Rice flour and gluten-free optimized premix for mochi, rice cake, and Japanese-style confections. Provides elastic chew, freeze-thaw stability, and clean label compatibility.",
    tags: ["mochi", "rice cake", "gluten-free", "asian confectionery", "japanese"],
    href: "/products/bakery-premixes",
    image: bakeryPremix,
    specs: [
      { label: "Dosage", value: "2–6% on total formula" },
      { label: "Gluten-Free", value: "Yes" },
    ],
  },
  {
    id: "prod-st300",
    title: "ApexSteam™ ST-300 Steamed Bun Conditioner",
    type: "Products",
    category: "Bakery Premixes",
    description: "Softening and staling inhibitor system for Chinese steamed buns (mantou), baozi, and dim sum. Compatible with both traditional yeast-based and alkaline dough systems.",
    tags: ["steamed bun", "mantou", "baozi", "dim sum", "asian bakery"],
    href: "/products/bakery-premixes",
    image: bakeryPremix,
    specs: [
      { label: "Dosage", value: "0.2–0.5% on flour" },
      { label: "System", value: "Yeast / Alkaline" },
    ],
  },
  {
    id: "prod-em50",
    title: "ApexEmul™ EM-50 Compound Emulsifier Blend",
    type: "Products",
    category: "Bakery Premixes",
    description: "Non-EU-evaluated emulsifier replacement system for dairy analogues, confectionery fillings, and sauce thickening. Clean-label compatible with no synthetic E-numbers.",
    tags: ["emulsifier", "clean label", "dairy alternative", "confectionery", "sauce"],
    href: "/products/bakery-premixes",
    image: cleanLabel,
    specs: [
      { label: "Dosage", value: "0.2–1.0% on product" },
      { label: "E-Number Free", value: "Yes" },
    ],
  },

  /* ════════════════════════════════════════════════════════════
     TECHNICAL DOCUMENTS - 技术文档 (COA, MSDS, Spec Sheets)
     ════════════════════════════════════════════════════════════ */
  {
    id: "doc-amylase-coa",
    title: "ApexZyme™ Amylase Series - Certificate of Analysis (COA)",
    type: "Technical Documents",
    category: "COA Documents",
    description: "Official Certificate of Analysis for ApexZyme Amylase Series including activity specifications, microbiological limits, heavy metal testing, and batch traceability data.",
    tags: ["coa", "certificate", "amylase", "quality", "specification", "batch"],
    href: "#contact",
    downloadType: "COA",
    image: labRd,
  },
  {
    id: "doc-amylase-msds",
    title: "ApexZyme™ Amylase Series - Material Safety Data Sheet (MSDS)",
    type: "Technical Documents",
    category: "Safety Documents",
    description: "Complete safety data sheet including handling precautions, storage conditions, first-aid measures, and regulatory compliance information for enzyme products.",
    tags: ["msds", "safety", "handling", "storage", "regulatory", "enzyme"],
    href: "#contact",
    downloadType: "MSDS",
    image: labRd,
  },
  {
    id: "doc-8020a-spec",
    title: "ApexMarine™ 8020A - Technical Specification Sheet",
    type: "Technical Documents",
    category: "Product Specifications",
    description: "Detailed technical specifications for 8020A including physicochemical properties, recommended dosage ranges, application protocols, and quality parameters.",
    tags: ["specification", "8020a", "seafood", "technical", "dosage"],
    href: "/products/meat-seafood-enhancers",
    downloadType: "Spec Sheet",
    image: manufacturing,
  },
  {
    id: "doc-bb400-spec",
    title: "ApexBread™ BB-400 - Technical Specification Sheet",
    type: "Technical Documents",
    category: "Product Specifications",
    description: "Complete specification document for BB-400 bread improver including enzyme activity profile, recommended usage levels, and performance benchmarks.",
    tags: ["specification", "bb400", "bread", "improver", "bakery"],
    href: "/products/bakery-premixes",
    downloadType: "Spec Sheet",
    image: bakeryPremix,
  },
  {
    id: "doc-halal-cert",
    title: "HALAL Certification - Full Product Range",
    type: "Technical Documents",
    category: "Certifications",
    description: "JAKIM & MUI recognized HALAL certification covering all FoodApex product lines. Valid for export to Middle East, Southeast Asia, and global HALAL markets.",
    tags: ["halal", "certification", "jakim", "mui", "export", "compliance"],
    href: "#oemodm",
    downloadType: "PDF",
    image: manufacturing,
  },
  {
    id: "doc-kosher-cert",
    title: "KOSHER Certification - Star-K Supervision",
    type: "Technical Documents",
    category: "Certifications",
    description: "Star-K Kosher certification for all enzyme and premix products. Compliant with US and international Kosher dietary requirements.",
    tags: ["kosher", "star-k", "certification", "dietary", "compliance"],
    href: "#oemodm",
    downloadType: "PDF",
    image: labRd,
  },
  {
    id: "doc-iso22000",
    title: "ISO 22000 Food Safety Management Certificate",
    type: "Technical Documents",
    category: "Certifications",
    description: "ISO 22000:2018 Food Safety Management System certification for FoodApex manufacturing facility. Includes HACCP integration and continuous improvement protocols.",
    tags: ["iso22000", "food safety", "haccp", "certification", "manufacturing"],
    href: "#oemodm",
    downloadType: "PDF",
    image: manufacturing,
  },
  {
    id: "doc-fda-registration",
    title: "US FDA Facility Registration Documentation",
    type: "Technical Documents",
    category: "Certifications",
    description: "US FDA facility registration number and compliance documentation for export to United States. Includes FSMA Preventive Controls compliance status.",
    tags: ["fda", "usa", "registration", "fsma", "export", "compliance"],
    href: "#oemodm",
    downloadType: "PDF",
    image: labRd,
  },

  /* ════════════════════════════════════════════════════════════
     WHITEPAPERS - 技术白皮书
     ════════════════════════════════════════════════════════════ */
  {
    id: "wp-datem",
    title: "Replacing DATEM & SSL in Industrial Bread: A Performance-Validated Clean Label Approach",
    type: "Whitepapers",
    category: "Clean Label Reformulation",
    description: "As EU and North American retailers mandate cleaner ingredient decks, bakery manufacturers face a formulation pivot. This whitepaper documents head-to-head trials comparing our CleanMix™ CL-50 system against standard DATEM/SSL-based dough conditioners across 5 key performance metrics.",
    tags: ["datem", "ssl", "clean label", "bread", "emulsifier", "reformulation", "e-number"],
    href: "#insights",
    image: cleanLabel,
  },
  {
    id: "wp-enzyme-dosage",
    title: "Enzyme Dosage Optimization for Industrial Bread Production: A Systematic Trial Protocol",
    type: "Whitepapers",
    category: "R&D Methodology",
    description: "Comprehensive dosage-response data from 12-month industrial trials covering xylanase, amylase, and lipase interactions across different flour protein profiles and baking temperature ranges.",
    tags: ["enzyme", "dosage", "optimization", "trials", "bread", "xylanase", "amylase"],
    href: "#insights",
    image: bakeryPremix,
  },
  {
    id: "wp-meat-yield",
    title: "Maximizing Processed Meat & Seafood Yields: A Technical Guide to Moisture Retention",
    type: "Whitepapers",
    category: "Process Optimization",
    description: "In-depth technical guide covering phospho-protein complexes, tumbling protocols, and freeze-thaw stabilization strategies for achieving 78%+ yields in Pangasius, Sea Bass, and poultry processing operations.",
    tags: ["meat", "seafood", "yield", "moisture", "pangasius", "processing", "optimization"],
    href: "/solutions/meat-yield-optimization",
    image: manufacturing,
  },
  {
    id: "wp-freeze-thaw",
    title: "Freeze-Thaw Stability in Frozen Foods: Mechanisms & Solutions",
    type: "Whitepapers",
    category: "Food Science",
    description: "Scientific analysis of ice crystal formation, cell rupture mechanisms, and cryoprotectant strategies for maintaining texture and quality in frozen bakery, meat, and seafood products.",
    tags: ["freeze-thaw", "frozen", "stability", "ice crystal", "cryoprotectant", "texture"],
    href: "#insights",
    image: manufacturing,
  },

  /* ═══════════════════════════════════════════════════════════
     NEWS & INSIGHTS - 新闻与行业洞察
     ════════════════════════════════════════════════════════════ */
  {
    id: "news-usmarket",
    title: "US Clean Label Market 2025: Procurement Trends Every Food Manufacturer Must Know",
    type: "News & Insights",
    category: "Market Intelligence",
    description: "A deep-dive into procurement pattern shifts across major US food manufacturers — from Tier 1 CPG brands to regional private label producers — and how ingredient sourcing strategies are being redefined.",
    tags: ["market trends", "usa", "clean label", "procurement", "cpa", "sourcing"],
    href: "#insights",
    image: labRd,
  },
  {
    id: "news-eu-regulation",
    title: "EU Food Additive Regulation Updates 2025: What Importers Need to Know",
    type: "News & Insights",
    category: "Regulatory Updates",
    description: "Summary of latest EU food additive regulation changes affecting enzyme and premix imports. Includes E-number re-evaluations, novel food notifications, and labeling requirement updates.",
    tags: ["eu", "regulation", "compliance", "import", "labeling", "e-number"],
    href: "#insights",
    image: cleanLabel,
  },
  {
    id: "news-seafood-trends",
    title: "Global Seafood Processing Trends: Asia-Pacific Market Analysis",
    type: "News & Insights",
    category: "Market Intelligence",
    description: "Analysis of seafood processing capacity expansion, yield optimization adoption rates, and moisture retention technology trends across Vietnam, Thailand, China, and India markets.",
    tags: ["seafood", "asia-pacific", "vietnam", "thailand", "market", "trends"],
    href: "#insights",
    image: manufacturing,
  },
  {
    id: "news-enzyme-innovation",
    title: "Next-Generation Enzyme Technology: Fermentation & Expression Advances",
    type: "News & Insights",
    category: "Technology Innovation",
    description: "Overview of latest fermentation optimization techniques, recombinant expression systems, and enzyme stabilization technologies driving performance improvements in food-grade bio-enzymes.",
    tags: ["enzyme", "fermentation", "biotechnology", "innovation", "r&d"],
    href: "#insights",
    image: labRd,
  },

  /* ════════════════════════════════════════════════════════════
     APPLICATIONS - 应用解决方案
     ════════════════════════════════════════════════════════════ */
  {
    id: "app-bakery-volume",
    title: "Bakery & Flour Yield & Volume Optimization",
    type: "Applications",
    category: "Bakery Solutions",
    description: "Direct-to-mill and industrial bakery formulation services focused on improving dough handling, crumb structure, and volume yields through optimized amylase and xylanase combinations.",
    tags: ["bakery", "volume", "yield", "dough", "flour", "mill"],
    href: "#solutions",
    image: bakeryPremix,
  },
  {
    id: "app-meat-yield",
    title: "Meat & Seafood Processing Yield Optimization",
    type: "Applications",
    category: "Meat & Seafood Solutions",
    description: "R&D solution systems designed to prevent drip loss, prevent cell rupture during freeze-thaw cycles, and maximize commercial processed weight yields using advanced moisture-retention protocols.",
    tags: ["meat", "seafood", "yield", "moisture", "processing", "optimization"],
    href: "/solutions/meat-yield-optimization",
    image: manufacturing,
  },
  {
    id: "app-clean-preservation",
    title: "Bakery & Clean Label Preservation Solution",
    type: "Applications",
    category: "Clean Label Solutions",
    description: "Natural fermentation-based shelf-life extension solutions enabling ambient retail bread lines to achieve up to 45-day freshness targets completely free of synthetic E-number preservatives.",
    tags: ["clean label", "preservation", "shelf-life", "bakery", "natural", "fermentation"],
    href: "/solutions/bakery-preservation",
    image: cleanLabel,
  },
  {
    id: "app-beverage-clarity",
    title: "Beverage Clarity & Filtration Enhancement",
    type: "Applications",
    category: "Beverage Solutions",
    description: "Pectinase and enzyme clarification systems for fruit juice, wine, and plant-based beverage production. Improves filtration efficiency, reduces processing time, and enhances product clarity.",
    tags: ["beverage", "juice", "clarity", "filtration", "pectinase", "wine"],
    href: "#solutions",
    image: labRd,
  },
  {
    id: "app-frozen-stability",
    title: "Frozen Dough & Par-Baked Stability Systems",
    type: "Applications",
    category: "Bakery Solutions",
    description: "Specialized enzyme and hydrocolloid systems for frozen dough, par-baked bread, and ready-to-bake applications. Maintains proofing performance and final product quality after frozen storage.",
    tags: ["frozen dough", "par-baked", "stability", "bakery", "proofing"],
    href: "#solutions",
    image: bakeryPremix,
  },
];

/* ─────────────────────────────────────────────────────────────
   Helper functions for search filtering
   ────────────────────────────────────────────────────────────── */

export const CONTENT_TYPES = [
  "All Categories",
  "Products",
  "Technical Documents",
  "Whitepapers",
  "News & Insights",
  "Applications",
  "Certifications",
] as const;

export const PRODUCT_CATEGORIES = [
  "Bio-Enzymes",
  "Meat & Seafood",
  "Bakery Premixes",
] as const;

export function getContentTypeCount(type: string): number {
  if (type === "All Categories") return searchableData.length;
  return searchableData.filter((item) => item.type === type).length;
}

export function getCategoryCount(category: string): number {
  if (category === "All Categories") return searchableData.length;
  return searchableData.filter((item) => item.category === category).length;
}
