import { motion } from "framer-motion";
import { Breadcrumb, ProductCard, SampleCTABox } from "../components/shared/PageComponents";

const products = [
  {
    name: "ApexBread™ BB-400 Bread Improver Complex",
    type: "Bread Premix",
    description: "Multi-functional enzyme + emulsifier complex for industrial sliced bread. Delivers 15–25% volume increase, improved crumb softness, and 30+ day anti-staling performance.",
    dosage: "0.3–0.8% on flour weight",
    shelfLife: "18 months",
    targets: ["Sliced Bread", "Tin Loaf", "Artisan"],
    badge: "Bestseller",
    badgeColor: "bg-[#0F382C]",
  },
  {
    name: "ApexCake™ CA-200 Cake & Sponge System",
    type: "Cake Premix",
    description: "Complete aeration and crumb structure system for high-ratio cakes, sponge cakes, and chiffon products. Enables stable batter at low mixing speed with reduced egg/leavening costs.",
    dosage: "1.5–4% on flour weight",
    shelfLife: "12 months",
    targets: ["Layer Cake", "Sponge", "Chiffon", "Muffin"],
    badge: "Popular",
  },
  {
    name: "ApexMochi™ MO-100 Mochi Specialty Premix",
    type: "Specialty / Gluten-Free",
    description: "Rice flour and gluten-free optimized premix for mochi, rice cake, and Japanese-style confections. Provides elastic chew, freeze-thaw stability, and clean label compatibility.",
    dosage: "2–6% on total formula",
    shelfLife: "12 months",
    targets: ["Mochi", "Rice Cake", "Gluten-Free", "Asian Confectionery"],
    badge: "New",
    badgeColor: "bg-blue-700",
  },
  {
    name: "ApexSteam™ ST-300 Steamed Bun Conditioner",
    type: "Asian Bakery",
    description: "Softening and staling inhibitor system for Chinese steamed buns (mantou), baozi, and dim sum. Compatible with both traditional yeast-based and alkaline dough systems.",
    dosage: "0.2–0.5% on flour",
    shelfLife: "18 months",
    targets: ["Steamed Bun", "Dim Sum", "Mantou", "Baozi"],
    badge: "Asia-Focused",
    badgeColor: "bg-amber-700",
  },
  {
    name: "ApexEmul™ EM-50 Compound Emulsifier Blend",
    type: "Functional Ingredient",
    description: "Non-EU-evaluated emulsifier replacement system for dairy analogues, confectionery fillings, and sauce thickening. Clean-label compatible with no synthetic E-numbers.",
    dosage: "0.2–1.0% on product",
    shelfLife: "12 months",
    targets: ["Dairy Alternative", "Confectionery", "Sauces", "Emulsions"],
    badge: "Clean Label",
    badgeColor: "bg-[#52D49B]",
  },
];

export default function BakeryPremixes() {
  return (
    <main className="pt-28 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Breadcrumb items={[{ label: "Products" }, { label: "Bakery Premixes & Ingredients" }]} />
          <span className="text-xs font-bold tracking-widest uppercase text-[#52D49B] mb-2 block">Product Catalog</span>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#1A202C] leading-tight mb-4">
            Bakery Premixes &amp; <span className="text-[#0F382C]">Ingredients</span>
          </h1>
          <p className="text-[#718096] text-base leading-relaxed mb-10 max-w-2xl">
            From bread improvers to cake systems, mochi specialty blends, and Asian bakery conditioners — our bakery ingredient portfolio covers every segment of modern baking operations with OEM/ODM customization available.
          </p>
        </motion.div>

        <div>
          <h2 className="text-xl font-bold text-[#1A202C] mb-6">Bakery Product Line</h2>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">{products.map((p) => <ProductCard key={p.name} {...p} />)}</div>
        </div>

        <SampleCTABox />
      </div>
    </main>
  );
}
