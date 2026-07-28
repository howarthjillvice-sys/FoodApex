import { useRef } from "react";
import { motion } from "framer-motion";
import { Breadcrumb, ProductCard, SampleCTABox } from "../components/shared/PageComponents";

const products = [
  {
    name: "ApexZyme™ Amylase AM-300 (Fungal α-Amylase)",
    type: "Starch Modification",
    description: "High-purity fungal alpha-amylase for starch liquefaction in bread, cake, and syrup production. Reduces dough viscosity while enabling controlled sugar release.",
    dosage: "0.01–0.05% on flour weight",
    shelfLife: "24 months",
    targets: ["Bakery", "Syrup", "Maltodextrin"],
    badge: "Core SKU",
  },
  {
    name: "ApexZyme™ Maltogenic Amylase MA-200",
    type: "Anti-Staling",
    description: "Produces maltooligosaccharides that retard staling by interfering with amylopectin recrystallization. Extends bread freshness to 45+ days without affecting flavor.",
    dosage: "0.002–0.008% on flour",
    shelfLife: "18 months",
    targets: ["Industrial Bread", "Retail Bread", "Par-Baked"],
    badge: "Bestseller",
    badgeColor: "bg-[#0F382C]",
  },
  {
    name: "ApexZyme™ Xylanase XY-500",
    type: "Arabinoxylan Hydrolysis",
    description: "Endo-1,4-beta-D-xylanase system targeting water-unextractable arabinoxylans in wheat and rye. Improves volume by 10–20%, reduces crumb firmness.",
    dosage: "0.01–0.04% on flour",
    shelfLife: "24 months",
    targets: ["Whole Wheat", "Rye Bread", "Multigrain"],
    badge: "High Demand",
    badgeColor: "bg-emerald-700",
  },
  {
    name: "ApexZyme™ Lipase LP-100",
    type: "Lipid Functionality",
    description: "Food-grade lipase system for emulsifying crumb improvement in yeast-leavened bakery products. Works synergistically with DATEM-type emulsifiers.",
    dosage: "0.001–0.003% on flour",
    shelfLife: "12 months",
    targets: ["Sandwich", "Roll", "Soft Bun"],
    badge: "Specialty",
  },
  {
    name: "ApexZyme™ TGase TG-50 (Transglutaminase)",
    type: "Protein Crosslinking",
    description: "Microbial transglutaminase for protein cross-linking — improves gluten network strength, dough elasticity, and sliceability in bread and noodle applications.",
    dosage: "0.5–10 ppm on flour/protein",
    shelfLife: "18 months",
    targets: ["Noodles", "Bread", "Meat Analogues"],
    badge: "Premium",
    badgeColor: "bg-blue-700",
  },
  {
    name: "ApexZyme™ Glucose Oxidase GOX-200",
    type: "Dough Strengthening / Preservative",
    description: "Oxidizes glucose to hydrogen peroxide and gluconic acid for dough strengthening and natural antimicrobial preservative effect in clean-label applications.",
    dosage: "2–15 ppm on flour",
    shelfLife: "12 months",
    targets: ["Clean Label", "Organic", "Shelf-Life Extension"],
    badge: "New Product Line",
    badgeColor: "bg-[#52D49B]",
  },
];

export default function BioEnzymes() {
  const ref = useRef(null);

  return (
    <main className="pt-28 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Breadcrumb items={[{ label: "Products" }, { label: "Food-Grade Bio-Enzymes" }]} />
          <span className="text-xs font-bold tracking-widest uppercase text-[#52D49B] mb-2 block">Product Catalog</span>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#1A202C] leading-tight mb-4">
            Food-Grade <span className="text-[#0F382C]">Bio-Enzymes</span> Catalog
          </h1>
          <p className="text-[#718096] text-base leading-relaxed mb-10 max-w-2xl">
            Our comprehensive enzyme portfolio covers every stage of modern food manufacturing — from starch modification through anti-staling, lipid functionality, and natural preservation. Each enzyme is produced under ISO22000-certified conditions with full traceability.
          </p>
        </motion.div>

        <section ref={ref} aria-label="Bio-enzyme products">
          <h2 className="text-xl font-bold text-[#1A202C] mb-6">Complete Enzyme Portfolio</h2>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">{products.map((p) => <ProductCard key={p.name} {...p} />)}</div>
        </section>

        <SampleCTABox />
      </div>
    </main>
  );
}
