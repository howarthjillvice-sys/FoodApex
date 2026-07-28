import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download, ArrowRight, ChevronRight } from "lucide-react";
import { bakeryPremix, cleanLabel, manufacturing } from "../assets";

const solutions = [
  {
    id: "bakery",
    label: "Bakery Premixes & Enzymes",
    tag: "Most Popular",
    tagColor: "bg-[#0F382C] text-white",
    image: bakeryPremix,
    headline: "Custom Bakery Premixes & Enzyme Systems",
    description:
      "Precision-engineered enzyme complexes and multi-function premix systems that deliver consistent volume enhancement, crumb structure improvement, and extended shelf-life across industrial bread, bun, and pastry production.",
    features: [
      "Xylanase & Amylase Enzyme Blends",
      "Dough Conditioner Systems",
      "Volume Enhancers (15–25% lift improvement)",
      "Shelf-Life Extension Solutions",
      "Gluten Optimization Complexes",
      "Toll-Processed Custom Premixes",
    ],
    metrics: [
      { label: "Shelf-Life Extension", value: "Up to 45 days" },
      { label: "Bread Volume Increase", value: "15–25%" },
      { label: "Min. Order Quantity", value: "500 kg" },
    ],
    spec: "Bakery_Enzyme_Complex_Spec.pdf",
    color: "#0F382C",
    accent: "#52D49B",
  },
  {
    id: "clean-label",
    label: "Clean Label Replacers",
    tag: "High Demand",
    tagColor: "bg-amber-700 text-white",
    image: cleanLabel,
    headline: "Natural Clean Label Ingredient Solutions",
    description:
      "Drop-in replacements for synthetic E-numbers that satisfy today's transparency-driven consumer demands. Our plant-based emulsifier systems and natural stabilizer complexes perform at par with conventional additives.",
    features: [
      "DATEM & SSL Natural Replacers",
      "Clean Label Emulsifier Systems",
      "Natural Shelf-Life Agents",
      "E-Number Free Texturizers",
      "Plant-Based Stabilizer Blends",
      "Consumer-Transparent Label Solutions",
    ],
    metrics: [
      { label: "Functional Parity", value: "≥98% match" },
      { label: "E-Number Free", value: "100%" },
      { label: "Markets Validated", value: "EU / US / SEA" },
    ],
    spec: "CleanLabel_Solutions_Whitepaper.pdf",
    color: "#1a5c45",
    accent: "#2D9B6F",
  },
  {
    id: "functional",
    label: "Functional Food Additives",
    tag: "OEM/ODM Ready",
    tagColor: "bg-[#2D6A4F] text-white",
    image: manufacturing,
    headline: "Functional Additives & Tailored Blends",
    description:
      "Custom-formulated functional ingredient systems for beverage fortification, dairy enhancement, and confectionery performance. Full OEM packaging and white-label co-manufacturing available with flexible MOQs.",
    features: [
      "Hydrocolloid Stabilizer Systems",
      "Beverage Clarity & Stability Agents",
      "Dairy Texture Optimization",
      "Confectionery Binding Systems",
      "Fortification Premixes (Vit/Min)",
      "White-Label Co-Manufacturing",
    ],
    metrics: [
      { label: "Custom Lead Time", value: "3–4 weeks" },
      { label: "Applications", value: "4+ segments" },
      { label: "Packaging Options", value: "Flexible MOQ" },
    ],
    spec: "Functional_Additives_Catalog.pdf",
    color: "#2D6A4F",
    accent: "#52D49B",
  },
];

export default function Solutions() {
  const [active, setActive] = useState("bakery");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const current = solutions.find((s) => s.id === active)!;

  return (
    <section
      id="solutions"
      ref={ref}
      className="py-24 lg:py-32 bg-[#F8F9FA]"
      aria-labelledby="solutions-heading"
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <span className="text-xs font-bold tracking-widest uppercase text-[#0F382C] mb-3 block">
            Unified Solutions Hub
          </span>
          <h2
            id="solutions-heading"
            className="text-3xl lg:text-4xl font-bold text-[#1A202C] leading-tight mb-4"
          >
            Application Challenges Backed by{" "}
            <span className="text-[#0F382C]">Industrial Performance</span>
          </h2>
          <p className="text-[#718096] text-lg leading-relaxed">
            Navigate by market, processing challenge, and material system so R&D teams and procurement teams arrive at the same validated formulation pathway.
          </p>
        </motion.div>

        {/* Tab Selectors */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-3 mb-10"
          role="tablist"
          aria-label="Solution categories"
        >
          {solutions.map((sol) => (
            <button
              key={sol.id}
              role="tab"
              aria-selected={active === sol.id}
              aria-controls={`panel-${sol.id}`}
              onClick={() => setActive(sol.id)}
              className={`flex items-center gap-3 px-5 py-3.5 rounded-lg border text-left transition-all duration-200 font-medium text-sm ${
                active === sol.id
                  ? "bg-[#0F382C] text-white border-[#0F382C] shadow-md"
                  : "bg-white text-[#2D3748] border-gray-200 hover:border-[#0F382C]/30 hover:bg-[#E8EFE9]"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  active === sol.id ? "bg-[#52D49B]" : "bg-gray-300"
                }`}
              />
              {sol.label}
            </button>
          ))}
        </motion.div>

        {/* Active Panel */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          id={`panel-${active}`}
          role="tabpanel"
          className="grid lg:grid-cols-2 gap-8 items-start"
        >
          {/* Image */}
          <div className="relative rounded-lg overflow-hidden aspect-[4/3] shadow-xl">
            <img
              src={current.image}
              alt={`${current.headline} - FoodApex Bio B2B food ingredient solutions for global manufacturers`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F382C]/60 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${current.tagColor}`}>
                {current.tag}
              </span>
              <h3 className="text-white font-bold text-xl">{current.headline}</h3>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <p className="text-[#4A5568] text-base leading-relaxed">{current.description}</p>

            {/* Features */}
            <div>
              <h4 className="text-xs font-bold tracking-widest uppercase text-[#0F382C] mb-3">
                Key Capabilities
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {current.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[#2D3748]">
                    <ChevronRight className="w-4 h-4 text-[#0F382C] flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 p-5 bg-[#E8EFE9] rounded-lg">
              {current.metrics.map((m) => (
                <div key={m.label} className="text-center">
                  <div className="text-[#0F382C] font-bold text-lg leading-tight">{m.value}</div>
                  <div className="text-[#718096] text-xs mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0F382C] text-white text-sm font-semibold rounded-md hover:bg-[#1a5c45] transition-all shadow-sm"
              >
                Request Formulation Support
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#0F382C]/30 text-[#0F382C] text-sm font-semibold rounded-md hover:bg-[#E8EFE9] transition-all">
                <Download className="w-4 h-4" />
                Download Spec Sheet
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
