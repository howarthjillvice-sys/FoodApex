import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronRight, Menu, Search, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { bakeryPremix, cleanLabel, foodApexLogo, foodApexLogoLight, labRd, manufacturing } from "../assets";
import QuoteModal from "./QuoteModal";
import SearchModal from "./SearchModal";

type MenuLink = { label: string; to: string };

type MenuTab = {
  label: string;
  columns: { heading: string; links: MenuLink[] }[];
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  cta: { label: string; to?: string; quote?: boolean };
};

type NavItem = { label: string; to: string; tabs: MenuTab[] };

const navItems: NavItem[] = [
  {
    label: "Solutions",
    to: "/solutions/food-beverage",
    tabs: [
      {
        label: "Food & Beverage",
        image: bakeryPremix,
        imageAlt: "FoodApex commercial bakery and food ingredient application solutions",
        title: "Food & Beverage Solutions",
        description: "Application-led systems connecting processing challenges with validated enzymes, additives, premixes, and natural preservation technologies.",
        cta: { label: "Explore Food & Beverage Solutions", to: "/solutions/food-beverage" },
        columns: [
          {
            heading: "Category",
            links: [
              { label: "Bakery & Pastry", to: "/solutions/bakery" },
              { label: "Dairy & Culinary", to: "/solutions/food-beverage" },
              { label: "Beverage & Liquid Premixes", to: "/solutions/food-beverage" },
              { label: "Confectionery & Snacks", to: "/solutions/food-beverage" },
            ],
          },
          {
            heading: "Market Dynamics",
            links: [
              { label: "Clean Label Solutions", to: "/solutions/bakery" },
              { label: "Health & Wellness", to: "/solutions/food-beverage" },
              { label: "Yield Optimization", to: "/solutions/meat-seafood" },
              { label: "Affordability & Stability", to: "/solutions/food-beverage" },
            ],
          },
          {
            heading: "Products",
            links: [
              { label: "Food-Grade Bio-Enzymes", to: "/products/food-enzymes" },
              { label: "Functional Additives", to: "/products/meat-seafood-additives" },
              { label: "Bakery Premixes", to: "/products/bakery-premixes" },
              { label: "Natural Preservation Ingredients", to: "/products/bakery-premixes" },
            ],
          },
        ],
      },
      {
        label: "Animal Nutrition & Health",
        image: cleanLabel,
        imageAlt: "FoodApex feed enzyme and animal nutrition biotechnology solutions",
        title: "Animal Nutrition & Health",
        description: "High-temperature enzyme, probiotic, and mycotoxin-support systems for feed performance and animal health programs.",
        cta: { label: "Explore Animal Nutrition Solutions", to: "/solutions/animal-nutrition" },
        columns: [
          {
            heading: "Category",
            links: [
              { label: "Swine Nutrition", to: "/solutions/animal-nutrition" },
              { label: "Poultry Performance", to: "/solutions/animal-nutrition" },
              { label: "Aquaculture Feed", to: "/solutions/animal-nutrition" },
              { label: "Ruminant & Companion Animal", to: "/solutions/animal-nutrition" },
            ],
          },
          {
            heading: "Performance Priorities",
            links: [
              { label: "Pelleting Heat Stability", to: "/solutions/animal-nutrition" },
              { label: "Digestibility & Feed Conversion", to: "/solutions/animal-nutrition" },
              { label: "Gut Health & Probiotic Support", to: "/solutions/animal-nutrition" },
              { label: "Mycotoxin Degradation", to: "/solutions/animal-nutrition" },
            ],
          },
        ],
      },
      {
        label: "Grain & Industrial Processing",
        image: labRd,
        imageAlt: "FoodApex enzyme laboratory for grain and industrial biomaterial processing",
        title: "Grain & Industrial Processing",
        description: "Enzyme-powered grain treatment, extraction, fermentation, and biomaterial conversion support for efficient industrial production.",
        cta: { label: "Explore Grain Processing", to: "/solutions/grain-biomaterial-processing" },
        columns: [
          {
            heading: "Processing Sectors",
            links: [
              { label: "Grain & Flour Treatment", to: "/solutions/grain-biomaterial-processing" },
              { label: "Starch Conversion", to: "/solutions/grain-biomaterial-processing" },
              { label: "Plant Extraction", to: "/solutions/grain-biomaterial-processing" },
              { label: "Fermentation Substrates", to: "/solutions/grain-biomaterial-processing" },
            ],
          },
          {
            heading: "Value Drivers",
            links: [
              { label: "Extraction Yield", to: "/solutions/grain-biomaterial-processing" },
              { label: "Process Time Reduction", to: "/solutions/grain-biomaterial-processing" },
              { label: "Energy & Water Efficiency", to: "/solutions/grain-biomaterial-processing" },
              { label: "Raw Material Consistency", to: "/solutions/grain-biomaterial-processing" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Products",
    to: "/products/food-enzymes",
    tabs: [
      {
        label: "Bio-Enzymes",
        image: labRd,
        imageAlt: "FoodApex food-grade enzyme research and analytical testing laboratory",
        title: "Food-Grade Bio-Enzymes",
        description: "Procurement-ready enzyme systems with application guidance, batch documentation, COA, and export support.",
        cta: { label: "View Bio-Enzyme Catalog", to: "/products/food-enzymes" },
        columns: [
          {
            heading: "Enzyme Series",
            links: [
              { label: "Fungal & Maltogenic Amylase", to: "/products/food-enzymes" },
              { label: "Xylanase & Lipase", to: "/products/food-enzymes" },
              { label: "Glucose Oxidase & TGase", to: "/products/food-enzymes" },
            ],
          },
          {
            heading: "Applications",
            links: [
              { label: "Baking & Flour Treatment", to: "/products/food-enzymes" },
              { label: "Brewing & Extraction", to: "/products/food-enzymes" },
              { label: "Protein & Texture Modification", to: "/products/food-enzymes" },
            ],
          },
        ],
      },
      {
        label: "Functional Additives",
        image: manufacturing,
        imageAlt: "FoodApex GMP production for functional food additives and retention systems",
        title: "Functional Additives",
        description: "Processing aids for moisture retention, texture control, yield improvement, and freeze-thaw stability.",
        cta: { label: "View Functional Additives", to: "/products/meat-seafood-additives" },
        columns: [
          {
            heading: "Additives & Retention",
            links: [
              { label: "Meat/Seafood Retention Agents", to: "/products/meat-seafood-additives" },
              { label: "Surimi Gel Strengtheners", to: "/products/meat-seafood-additives" },
              { label: "Poultry Tenderizers", to: "/products/meat-seafood-additives" },
              { label: "Compound Marinades", to: "/products/meat-seafood-additives" },
            ],
          },
          {
            heading: "Process Functions",
            links: [
              { label: "Moisture Control", to: "/solutions/meat-seafood" },
              { label: "Freeze-Thaw Stability", to: "/solutions/meat-seafood" },
              { label: "Yield & Cost Reduction", to: "/solutions/meat-seafood" },
            ],
          },
        ],
      },
      {
        label: "Bakery Premixes",
        image: bakeryPremix,
        imageAlt: "FoodApex industrial bakery premixes and powder ingredient systems",
        title: "Bakery Premixes & Powders",
        description: "Industrial bread, cake, mochi, and specialty premixes with clean-label and customized blend options.",
        cta: { label: "View Bakery Premixes", to: "/products/bakery-premixes" },
        columns: [
          {
            heading: "Additives & Premixes",
            links: [
              { label: "Cake & Bread Premixes", to: "/products/bakery-premixes" },
              { label: "Mochi & Specialty Premixes", to: "/products/bakery-premixes" },
              { label: "Natural Fermentation Powders", to: "/products/bakery-premixes" },
            ],
          },
          {
            heading: "Services",
            links: [
              { label: "Custom Blend Development", to: "/#contact" },
              { label: "Private Label Packaging", to: "/#contact" },
              { label: "Pilot Batch Validation", to: "/#oemodm" },
            ],
          },
        ],
      },
      {
        label: "Feed Additives",
        image: cleanLabel,
        imageAlt: "FoodApex animal feed additives and enzyme systems for commercial nutrition",
        title: "Animal Nutrition & Feed Additives",
        description: "High-temperature feed enzymes, probiotics, and mycotoxin-support systems for commercial feed manufacturers.",
        cta: { label: "View Feed Additives", to: "/products/animal-nutrition-enzymes" },
        columns: [
          {
            heading: "Feed Enzyme Series",
            links: [
              { label: "EW200 Swine Complex Enzymes", to: "/products/animal-nutrition-enzymes" },
              { label: "Poultry Complex Enzymes", to: "/products/animal-nutrition-enzymes" },
              { label: "Phytase & Carbohydrase Systems", to: "/products/animal-nutrition-enzymes" },
            ],
          },
          {
            heading: "Health Additives",
            links: [
              { label: "Mycotoxin Degradation", to: "/products/animal-nutrition-enzymes" },
              { label: "Feed Probiotics", to: "/products/animal-nutrition-enzymes" },
              { label: "Synbiotic Programs", to: "/products/animal-nutrition-enzymes" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "R&D & Quality",
    to: "/#oemodm",
    tabs: [
      {
        label: "Bio-Tech & Application Lab",
        image: labRd,
        imageAlt: "FoodApex biotechnology and application testing laboratory",
        title: "Bio-Tech & Application Lab",
        description: "Precision analytical controls and pilot application testing connect enzyme performance to real production outcomes.",
        cta: { label: "Request a Technical Trial", quote: true },
        columns: [
          {
            heading: "Analytical Capabilities",
            links: [
              { label: "Enzyme Activity & Assay Control", to: "/#oemodm" },
              { label: "HPLC & NIR Spectroscopy", to: "/#oemodm" },
              { label: "Rheology & Texture Analysis", to: "/#oemodm" },
              { label: "Microbiological Testing", to: "/#oemodm" },
            ],
          },
          {
            heading: "Application Testing",
            links: [
              { label: "Rheology & Baking Test Bakery", to: "/#oemodm" },
              { label: "Pilot-Scale Processing Trials", to: "/#oemodm" },
              { label: "Batch Traceability & Stability", to: "/#oemodm" },
              { label: "Shelf-Life Accelerated Testing", to: "/#oemodm" },
            ],
          },
        ],
      },
      {
        label: "Global Compliance Hub",
        image: manufacturing,
        imageAlt: "FoodApex quality-controlled GMP manufacturing and compliance systems",
        title: "Global Compliance Hub",
        description: "Export documentation and quality systems supporting food and feed manufacturers across regulated international markets.",
        cta: { label: "Request Compliance Package", quote: true },
        columns: [
          {
            heading: "Certifications",
            links: [
              { label: "ISO22000 & HACCP", to: "/#oemodm" },
              { label: "HALAL & KOSHER", to: "/#oemodm" },
              { label: "FDA Registration Support", to: "/#oemodm" },
            ],
          },
          {
            heading: "Documentation",
            links: [
              { label: "Certificate of Analysis", to: "/#contact" },
              { label: "SDS & Allergen Statements", to: "/#contact" },
              { label: "Batch Traceability", to: "/#oemodm" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Insights",
    to: "/#insights",
    tabs: [
      {
        label: "Technical Whitepapers",
        image: cleanLabel,
        imageAlt: "FoodApex clean-label technical whitepapers and formulation research",
        title: "Technical Whitepapers",
        description: "Practical formulation intelligence for food scientists, technical buyers, and process development teams.",
        cta: { label: "Browse Technical Resources", to: "/#insights" },
        columns: [
          {
            heading: "Formulation Guides",
            links: [
              { label: "Clean Label Technical Whitepapers", to: "/#insights" },
              { label: "Enzyme Application Case Studies", to: "/#insights" },
              { label: "Dosage Optimization Protocols", to: "/#insights" },
              { label: "Reformulation Success Stories", to: "/#insights" },
            ],
          },
          {
            heading: "Focus Areas",
            links: [
              { label: "Bakery Performance", to: "/#insights" },
              { label: "Yield & Processing Economics", to: "/#insights" },
              { label: "Natural Preservation", to: "/#insights" },
            ],
          },
        ],
      },
      {
        label: "Market Intelligence",
        image: labRd,
        imageAlt: "FoodApex market and formulation intelligence for global ingredient buyers",
        title: "Market Intelligence",
        description: "Ingredient sourcing, clean-label adoption, and regional market analysis for international B2B decision makers.",
        cta: { label: "View Market Insights", to: "/#insights" },
        columns: [
          {
            heading: "Reports",
            links: [
              { label: "Global Food Ingredient Trends", to: "/#insights" },
              { label: "Regional Market Analysis", to: "/#insights" },
              { label: "Procurement & Sourcing Trends", to: "/#insights" },
            ],
          },
          {
            heading: "Markets",
            links: [
              { label: "North America", to: "/#insights" },
              { label: "Europe", to: "/#insights" },
              { label: "Southeast Asia", to: "/#insights" },
            ],
          },
        ],
      },
      {
        label: "Regulatory Updates",
        image: manufacturing,
        imageAlt: "FoodApex international food ingredient regulatory and compliance updates",
        title: "Regulatory Updates",
        description: "Current compliance intelligence for food enzymes, functional additives, feed enzymes, and global export documentation.",
        cta: { label: "View Regulatory Updates", to: "/#insights" },
        columns: [
          {
            heading: "Compliance News",
            links: [
              { label: "EU Food Additive Updates", to: "/#insights" },
              { label: "FDA & FSMA Developments", to: "/#insights" },
              { label: "HALAL & KOSHER Updates", to: "/#insights" },
            ],
          },
          {
            heading: "Documentation",
            links: [
              { label: "Labeling Requirements", to: "/#insights" },
              { label: "Import Documentation", to: "/#insights" },
              { label: "Claims & Specifications", to: "/#insights" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "About Us",
    to: "/#faq",
    tabs: [
      {
        label: "Company & Manufacturing",
        image: manufacturing,
        imageAlt: "FoodApex GMP food ingredient manufacturing and export facility",
        title: "Company & Manufacturing",
        description: "A technical ingredient partner combining application science, controlled production, and dependable international supply.",
        cta: { label: "Request a Virtual Factory Tour", quote: true },
        columns: [
          {
            heading: "About FoodApex",
            links: [
              { label: "Our Story & Purpose", to: "/#faq" },
              { label: "Leadership & Expertise", to: "/#faq" },
              { label: "Manufacturing & Factory Tour", to: "/#oemodm" },
              { label: "Quality Assurance Philosophy", to: "/#oemodm" },
            ],
          },
          {
            heading: "Global Operations",
            links: [
              { label: "Global Logistics & Freight", to: "/#faq" },
              { label: "Export to 50+ Countries", to: "/#faq" },
              { label: "Regional Distribution Partners", to: "/#contact" },
              { label: "Supply Chain & Traceability", to: "/#oemodm" },
            ],
          },
        ],
      },
      {
        label: "OEM/ODM Services",
        image: bakeryPremix,
        imageAlt: "FoodApex customized OEM and ODM food ingredient blending services",
        title: "OEM/ODM Services",
        description: "Confidential custom formulation, pilot validation, scalable manufacturing, and export-compliant packaging support.",
        cta: { label: "Start an OEM/ODM Project", quote: true },
        columns: [
          {
            heading: "Custom Manufacturing",
            links: [
              { label: "Private Label Formulation", to: "/#oemodm" },
              { label: "Custom Premix Development", to: "/#oemodm" },
              { label: "Co-Manufacturing Services", to: "/#oemodm" },
            ],
          },
          {
            heading: "Partnership Process",
            links: [
              { label: "R&D Consultation", to: "/#oemodm" },
              { label: "Pilot Batch & Sample Audit", to: "/#oemodm" },
              { label: "Commercial Scale-Up", to: "/#oemodm" },
            ],
          },
        ],
      },
      {
        label: "Careers & Contact",
        image: labRd,
        imageAlt: "FoodApex food science team and technical export support",
        title: "Careers & Contact",
        description: "Connect with our application, quality, export, and partnership teams or explore opportunities to join FoodApex.",
        cta: { label: "Contact Our Team", quote: true },
        columns: [
          {
            heading: "Contact",
            links: [
              { label: "Export Inquiries", to: "/#contact" },
              { label: "Technical Support", to: "/#contact" },
              { label: "Distributor Partnerships", to: "/#contact" },
            ],
          },
          {
            heading: "Work With Us",
            links: [
              { label: "R&D Opportunities", to: "/#contact" },
              { label: "Technical Sales", to: "/#contact" },
              { label: "Global Partnerships", to: "/#contact" },
            ],
          },
        ],
      },
    ],
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const clearClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };

  const openMenu = (label: string) => {
    clearClose();
    if (activeMenu !== label) setActiveTab(0);
    setActiveMenu(label);
  };

  const closeMenu = () => {
    closeTimer.current = window.setTimeout(() => setActiveMenu(null), 120);
  };

  const activeItem = navItems.find((item) => item.label === activeMenu);
  const currentTab = activeItem?.tabs[activeTab];
  const solidHeader = scrolled || location.pathname !== "/";
  const menuText = solidHeader
    ? "text-[#2D3748] hover:text-[#0F382C] hover:bg-[#E8EFE9]"
    : "text-white/90 hover:text-white hover:bg-white/10";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solidHeader ? "border-b border-gray-100 bg-white shadow-md" : "bg-transparent"}`} role="banner">
      <div className="mx-auto max-w-screen-xl px-6 lg:px-10">
        <div className="flex h-[4.5rem] items-center justify-between">
          <Link to="/" className="flex items-center" aria-label="Food Apex home">
            <img
              src={solidHeader ? foodApexLogo : foodApexLogoLight}
              alt="Food Apex natural food ingredient solutions"
              className={`h-9 w-auto max-w-[10rem] object-contain ${solidHeader ? "" : "drop-shadow-[0_0.0625rem_0.375rem_rgba(0,0,0,0.3)]"}`}
            />
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <div key={item.label} className="relative" onMouseEnter={() => openMenu(item.label)} onMouseLeave={closeMenu}>
                <Link to={item.to} className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${menuText} ${activeMenu === item.label ? (solidHeader ? "bg-[#E8EFE9] text-[#0F382C]" : "bg-white/15 text-white") : ""}`}>
                  {item.label}
                  <ChevronDown className={`h-3.5 w-3.5 opacity-60 transition-transform ${activeMenu === item.label ? "rotate-180" : ""}`} />
                </Link>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setSearchOpen(true)} className={`rounded-md p-2 transition-colors ${solidHeader ? "text-[#2D3748] hover:bg-[#E8EFE9] hover:text-[#0F382C]" : "text-white/90 hover:bg-white/10 hover:text-white"}`} aria-label="Search FoodApex content">
              <Search className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => setQuoteOpen(true)} className="hidden rounded-md bg-[#0F382C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1a5c45] lg:inline-flex">
              Request Samples &amp; Specs
            </button>
            <button type="button" className={`rounded-md p-2 lg:hidden ${solidHeader ? "text-[#1A202C]" : "text-white"}`} onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeItem && currentTab && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.19 }} onMouseEnter={() => openMenu(activeItem.label)} onMouseLeave={closeMenu} className="absolute inset-x-0 top-full hidden border-t border-gray-100 bg-white shadow-2xl lg:block">
            <div className="mx-auto grid min-h-[24rem] max-w-screen-xl grid-cols-[16rem_1fr_22rem]">
              <aside className="bg-[#E8EFE9] px-5 py-8">
                <p className="mb-4 px-3 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#0F382C]/60">{activeItem.label}</p>
                <div className="space-y-1">
                  {activeItem.tabs.map((tab, index) => (
                    <Link
                      key={tab.label}
                      to={tab.cta.to || "#"}
                      onMouseEnter={() => setActiveTab(index)}
                      onFocus={() => setActiveTab(index)}
                      onClick={(e) => {
                        if (tab.cta.quote) {
                          e.preventDefault();
                          setQuoteOpen(true);
                        }
                        setActiveMenu(null);
                      }}
                      className={`flex w-full items-center justify-between rounded-md px-4 py-3 text-left text-sm font-semibold transition-colors ${
                        activeTab === index ? "bg-white text-[#0F382C] shadow-sm" : "text-[#0F382C]/75 hover:bg-white/55 hover:text-[#0F382C]"
                      }`}
                    >
                      <span>{tab.label}</span>
                      {activeTab === index ? <ArrowRight className="h-4 w-4" /> : <ChevronRight className="h-4 w-4 opacity-45" />}
                    </Link>
                  ))}
                </div>
              </aside>

              <motion.div key={`${activeItem.label}-${currentTab.label}`} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.18 }} className={`grid gap-9 px-9 py-9 ${currentTab.columns.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                {currentTab.columns.map((column) => <MenuColumn key={column.heading} column={column} />)}
              </motion.div>

              <motion.div key={`${currentTab.label}-visual`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} className="relative overflow-hidden">
                <img src={currentTab.image} alt={currentTab.imageAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F382C]/88 via-[#0F382C]/22 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h2 className="text-xl font-bold leading-tight">{currentTab.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{currentTab.description}</p>
                  {currentTab.cta.quote ? (
                    <button type="button" onClick={() => setQuoteOpen(true)} className="group mt-5 inline-flex items-center gap-2 rounded-md bg-[#52D49B] px-4 py-3 text-sm font-bold text-[#0F382C] transition-colors hover:bg-[#3db882]">
                      {currentTab.cta.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  ) : (
                    <Link to={currentTab.cta.to!} className="group mt-5 inline-flex items-center gap-2 rounded-md bg-[#52D49B] px-4 py-3 text-sm font-bold text-[#0F382C] transition-colors hover:bg-[#3db882]">
                      {currentTab.cta.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22 }} className="max-h-[85vh] overflow-y-auto border-t border-gray-100 bg-white shadow-lg lg:hidden">
            <div className="space-y-1 px-6 py-4">
              {navItems.map((item) => <MobileNavItem key={item.label} item={item} onNavigate={() => setMobileOpen(false)} />)}
              <button type="button" onClick={() => { setMobileOpen(false); setQuoteOpen(true); }} className="mt-3 w-full rounded-md bg-[#0F382C] px-5 py-3 text-sm font-semibold text-white">
                Request Samples &amp; Specs
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </header>
  );
}

function MenuColumn({ column }: { column: MenuTab["columns"][number] }) {
  return (
    <div>
      <h2 className="border-b border-gray-100 pb-2 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#0F382C]">{column.heading}</h2>
      <ul className="mt-4 space-y-1.5">
        {column.links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className="group flex items-start gap-1.5 rounded-md px-2 py-1.5 text-sm text-[#4A5568] transition-colors hover:bg-[#E8EFE9] hover:text-[#0F382C]">
              <ChevronRight className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#0F382C]/35 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F382C]" />
              <span>{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileNavItem({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setOpen((state) => !state)} className="flex w-full items-center justify-between rounded-md px-3 py-3 text-sm font-semibold text-[#2D3748] hover:bg-[#E8EFE9] hover:text-[#0F382C]" aria-expanded={open}>
        {item.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="space-y-4 px-3 pb-3 pt-1">
              {item.tabs.map((tab) => (
                <div key={tab.label}>
                  <p className="px-2 py-1 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-[#0F382C]/55">{tab.label}</p>
                  {tab.columns.flatMap((column) => column.links).map((link) => (
                    <Link key={`${tab.label}-${link.label}`} to={link.to} onClick={onNavigate} className="flex items-center gap-2 rounded-md px-2 py-2 text-xs text-[#4A5568] hover:bg-[#E8EFE9] hover:text-[#0F382C]">
                      <ChevronRight className="h-3 w-3 text-[#0F382C]/40" />
                      {link.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}