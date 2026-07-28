import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download, ChevronRight, Filter } from "lucide-react";

const filters = ["All", "Bakery", "Beverage", "Dairy", "Confectionery"];

const products = [
  {
    name: "ApexZyme™ BX-300",
    category: "Bakery",
    type: "Enzyme Complex",
    functionality: "Volume Enhancement + Softness",
    dosage: "0.1–0.3% on flour weight",
    shelfLife: "24 months",
    quality: "Food Grade, Non-GMO",
    badge: "Bestseller",
    badgeColor: "bg-[#0F382C] text-white",
    highlight: true,
  },
  {
    name: "CleanMix™ CL-50",
    category: "Bakery",
    type: "Clean Label Emulsifier Replacer",
    functionality: "DATEM/SSL Replacement",
    dosage: "0.3–0.5% bakers weight",
    shelfLife: "18 months",
    quality: "E-Number Free, Vegan",
    badge: "Clean Label",
    badgeColor: "bg-emerald-700 text-white",
    highlight: false,
  },
  {
    name: "ApexStab™ DX-12",
    category: "Dairy",
    type: "Hydrocolloid Stabilizer Blend",
    functionality: "Texture + Suspension Stability",
    dosage: "0.2–0.5% on product weight",
    shelfLife: "24 months",
    quality: "Food Grade, Kosher, Halal",
    badge: "OEM Ready",
    badgeColor: "bg-amber-700 text-white",
    highlight: false,
  },
  {
    name: "ClariDrink™ BV-7",
    category: "Beverage",
    type: "Clarity & Stability Enzyme System",
    functionality: "Haze Prevention + Clarity",
    dosage: "0.05–0.1% on volume",
    shelfLife: "18 months",
    quality: "Non-GMO, Kosher, Halal",
    badge: "New",
    badgeColor: "bg-blue-700 text-white",
    highlight: false,
  },
  {
    name: "ApexGlaze™ CF-8",
    category: "Confectionery",
    type: "Confectionery Binder & Glazing",
    functionality: "Binding + Gloss Enhancement",
    dosage: "0.5–1.2% on product weight",
    shelfLife: "12 months",
    quality: "Food Grade, Halal",
    badge: "OEM Ready",
    badgeColor: "bg-amber-700 text-white",
    highlight: false,
  },
  {
    name: "FortPreMix™ VM-20",
    category: "Beverage",
    type: "Vitamin & Mineral Premix",
    functionality: "Nutrient Fortification",
    dosage: "Custom per application",
    shelfLife: "24 months",
    quality: "USP Grade, Halal, Kosher",
    badge: "Custom Formula",
    badgeColor: "bg-[#0F382C] text-white",
    highlight: false,
  },
];

export default function ProductShowcase() {
  const [activeFilter, setActiveFilter] = useState("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered =
    activeFilter === "All"
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <section
      id="products"
      ref={ref}
      className="py-24 lg:py-32 bg-white"
      aria-labelledby="products-heading"
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-[#0F382C] mb-3 block">
              Product Portfolio
            </span>
            <h2
              id="products-heading"
              className="text-3xl lg:text-4xl font-bold text-[#1A202C] leading-tight mb-3"
            >
              Technical Ingredient{" "}
              <span className="text-[#0F382C]">Data Reference</span>
            </h2>
            <p className="text-[#718096] text-base max-w-lg">
              Explore our core product lines with key technical parameters. Full COA and detailed specifications available on request.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 border border-[#0F382C] text-[#0F382C] text-sm font-semibold rounded-md hover:bg-[#E8EFE9] transition-all flex-shrink-0"
          >
            <Download className="w-4 h-4" />
            Full Catalog PDF
          </a>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-2 mb-8 flex-wrap"
          role="group"
          aria-label="Filter by application"
        >
          <Filter className="w-4 h-4 text-[#718096] mr-1 flex-shrink-0" />
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              aria-pressed={activeFilter === f}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                activeFilter === f
                  ? "bg-[#0F382C] text-white border-[#0F382C]"
                  : "bg-white text-[#718096] border-gray-200 hover:border-[#0F382C]/30 hover:text-[#0F382C]"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Product Cards Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((product, i) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`group relative rounded-lg border transition-all duration-250 hover:shadow-lg hover:-translate-y-0.5 overflow-hidden ${
                product.highlight
                  ? "border-[#0F382C]/30 bg-[#E8EFE9]"
                  : "border-gray-100 bg-white hover:border-[#0F382C]/20"
              }`}
            >
              {/* Top bar */}
              <div className="flex items-start justify-between p-5 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${product.badgeColor}`}>
                      {product.badge}
                    </span>
                    <span className="text-xs text-[#718096] bg-gray-100 px-2.5 py-0.5 rounded-full">
                      {product.category}
                    </span>
                  </div>
                  <h3 className="text-[#1A202C] font-bold text-base">{product.name}</h3>
                  <p className="text-[#718096] text-xs mt-0.5">{product.type}</p>
                </div>
              </div>

              {/* Data Table */}
              <div className="px-5 pb-5 space-y-2.5">
                <div className="grid grid-cols-1 gap-2 p-4 bg-white/70 rounded-md border border-gray-100">
                  {[
                    { key: "Functionality", val: product.functionality },
                    { key: "Dosage", val: product.dosage },
                    { key: "Shelf-Life", val: product.shelfLife },
                    { key: "Quality", val: product.quality },
                  ].map(({ key, val }) => (
                    <div key={key} className="flex items-start gap-2 text-xs">
                      <span className="text-[#718096] w-24 flex-shrink-0 font-medium">{key}</span>
                      <span className="text-[#1A202C] font-semibold">{val}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 pt-1">
                  <a
                    href="#contact"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#0F382C] text-white text-xs font-semibold rounded-md hover:bg-[#1a5c45] transition-colors"
                  >
                    Request Sample
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                  <button className="px-3 py-2.5 border border-gray-200 text-[#0F382C] rounded-md hover:bg-[#E8EFE9] transition-colors">
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Highlight accent */}
              {product.highlight && (
                <div className="absolute top-0 right-0 w-1 h-full bg-[#0F382C] rounded-r-lg" />
              )}
            </motion.article>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center text-sm text-[#718096] mt-10"
        >
          All technical parameters subject to final specification confirmation. Full COA, MSDS, and regulatory dossiers available upon signed NDA.
        </motion.p>
      </div>
    </section>
  );
}
