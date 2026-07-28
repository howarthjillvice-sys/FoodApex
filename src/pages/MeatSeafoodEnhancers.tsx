import { useRef } from "react";
import { motion } from "framer-motion";
import { Fish, Droplets, ShieldCheck, Thermometer } from "lucide-react";
import { Breadcrumb, ProductCard, SampleCTABox } from "../components/shared/PageComponents";

const products = [
  {
    name: "ApexMarine™ 8020A Moisture Retention Agent",
    type: "Phospho-Protein Complex",
    description: "Patented marine phospho-protein complex for Pangasius and Sea Bass fillet processing. Delivers up to 12% yield improvement through superior water-binding capacity in low-salt immersion environments.",
    dosage: "0.3–0.8% on fish weight",
    shelfLife: "18 months",
    targets: ["Pangasius/Basa", "Sea Bass", "Tilapia", "Catfish"],
    badge: "Bestseller",
    badgeColor: "bg-[#0F382C]",
  },
  {
    name: "ApexMarine™ 6000S Surimi Gel Strengthener",
    type: "Transglutaminase Complex",
    description: "Advanced TGase system for surimi gelation enhancement. Improves gel strength by 25–40%, delivering firmer texture in kamaboko, crab sticks, and imitation products.",
    dosage: "0.1–0.4% on raw material",
    shelfLife: "24 months",
    targets: ["Surimi", "Imitation Crab", "Fish Ball", "Kamaboko"],
    badge: "High Demand",
    badgeColor: "bg-amber-700",
  },
  {
    name: "ApexMarine™ 6700 Tenderizing Enzyme",
    type: "Protease Blend",
    description: "Controlled protease system for squid ring and shellfish tenderization. Reduces toughness by breaking connective tissue while preserving structural integrity during high-temperature cooking.",
    dosage: "0.05–0.2% on weight",
    shelfLife: "12 months",
    targets: ["Squid Rings", "Shellfish", "Octopus", "Snails"],
    badge: "Specialty",
    badgeColor: "bg-[#2D6A4F]",
  },
  {
    name: "ApexMarine™ 7050 Freeze-Thaw Stabilizer",
    type: "Polysaccharide-Cryoprotectant",
    description: "Composite cryoprotectant and polysaccharide blend designed to prevent ice crystal formation and texture degradation in frozen seafood products. Extends frozen shelf-life by 2× without quality loss.",
    dosage: "0.5–1.5% on product weight",
    shelfLife: "24 months",
    targets: ["Frozen Fillets", "Surimi", "Shrimp", "Frozen Seafood Mix"],
    badge: "New",
    badgeColor: "bg-blue-700",
  },
  {
    name: "ApexMeat™ 4005 Poultry Tenderizer",
    type: "Plant Protease System",
    description: "Targeted plant-derived protease complex for chicken feet (paw), skewer meats, and BBQ applications. Achieves consistent tenderness within 2–6 hours of marinade soak at 0–8°C.",
    dosage: "0.1–0.5% on meat weight",
    shelfLife: "18 months",
    targets: ["Chicken Feet", "Skewers", "BBQ Meats", "Wings"],
    badge: "Popular",
    badgeColor: "bg-[#B8860B]",
  },
  {
    name: "ApexMeat™ NC-2 Compound Marinade Base",
    type: "Functional Marinade System",
    description: "All-in-one compound marinade base integrating moisture retention, flavor-binding, and texture optimization for mass-market meat processing. Compatible with both vacuum-tumbling and brine injection equipment.",
    dosage: "Custom per application",
    shelfLife: "12 months",
    targets: ["Processed Pork", "Beef Roast", "Mutton", "Prepared Meals"],
    badge: "OEM Ready",
    badgeColor: "bg-[#0F382C]",
  },
];

export default function MeatSeafoodEnhancers() {
  const ref = useRef(null);

  return (
    <main className="pt-28 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Breadcrumb items={[{ label: "Products" }, { label: "Meat & Seafood Processing Enhancers" }]} />

          <div className="grid lg:grid-cols-3 gap-10 mb-14 items-start">
            <div className="lg:col-span-2">
              <span className="text-xs font-bold tracking-widest uppercase text-[#52D49B] mb-2 block">Product Catalog</span>
              <h1 className="text-3xl lg:text-4xl font-bold text-[#1A202C] leading-tight mb-4">
                Meat &amp; Seafood <span className="text-[#0F382C]">Processing Enhancers</span>
              </h1>
              <p className="text-[#718096] text-base leading-relaxed mb-8 max-w-2xl">
                Comprehensive portfolio of marine phospho-protein complexes, protease tenderizers, and freeze-thaw stabilizers for seafood processing plants, frozen fillet manufacturers, and prepared-meat processors. Engineered for maximum yield improvement and cost reduction.
              </p>

              {/* Key metrics */}
              <div className="flex flex-wrap gap-6 mb-8 p-5 bg-white rounded-lg border border-gray-100">
                {[
                  { icon: Droplets, value: "66→78%", label: "Yield Boost (Typical)" },
                  { icon: Fish, value: "8+", label: "SKU References" },
                  { icon: Thermometer, value: "-20~+8°C", label: "Process Range" },
                  { icon: ShieldCheck, value: "Halal · FDA", label: "Certifications" },
                ].map((m) => (
                  <div key={m.label} className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-lg bg-[#E8EFE9] flex items-center justify-center"><m.icon className="w-4 h-4 text-[#0F382C]" /></div>
                    <div><div className="text-[#0F382C] font-bold text-sm">{m.value}</div><div className="text-[#718096] text-[10px]">{m.label}</div></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Side callout card */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              className="rounded-lg bg-[#0F382C] text-white p-6 shadow-lg h-fit sticky top-28"
            >
              <h3 className="font-bold text-lg mb-2">Need a Custom Marine Processing Solution?</h3>
              <p className="text-white/60 text-sm mb-4">Our marine ingredient specialists can develop tailored formulations for your specific species, equipment, and target market regulations.</p>
              <a href="#contact-form" className="block w-full text-center py-2.5 bg-[#52D49B] text-[#0F382C] font-bold text-sm rounded-md hover:bg-[#3db882] transition-all">Get Technical Trial →</a>
            </motion.div>
          </div>
        </motion.div>

        {/* Product Grid */}
        <section ref={ref} aria-label="Product catalog">
          <h2 className="text-xl font-bold text-[#1A202C] mb-6">Complete Product Line</h2>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
            {products.map((p) => (
              <ProductCard key={p.name} {...p} />
            ))}
          </div>
        </section>

        {/* Soaking & Tumbling Technology Guide */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          <div className="bg-white rounded-lg border border-gray-100 p-7">
            <h3 className="font-bold text-lg text-[#0F382C] mb-3">Soaking &amp; Tumbling Technology Guide</h3>
            <ul className="space-y-2.5 text-sm text-[#4A5568]">
              <li className="flex gap-2"><ShieldCheck className="w-4 h-4 text-[#2D9B6F] mt-0.5 flex-shrink-0" /> Pangasius/Basa fillet yield optimization protocol</li>
              <li className="flex gap-2"><ShieldCheck className="w-4 h-4 text-[#2D9B6F] mt-0.5 flex-shrink-0" /> Sea Bass processing — salt reduction while retaining moisture</li>
              <li className="flex gap-2"><ShieldCheck className="w-4 h-4 text-[#2D9B6F] mt-0.5 flex-shrink-0" /> Vacuum tumbling parameter calibration table</li>
              <li className="flex gap-2"><ShieldCheck className="w-4 h-4 text-[#2D9B6F] mt-0.5 flex-shrink-0" /> Injection marinade formulation guidelines</li>
              <li className="flex gap-2"><ShieldCheck className="w-4 h-4 text-[#2D9B6F] mt-0.5 flex-shrink-0" /> Post-freeze-thaw quality assessment methods</li>
            </ul>
          </div>

          <div className="bg-[#E8EFE9] rounded-lg border border-[#d0ddd1] p-7">
            <h3 className="font-bold text-lg text-[#0F382C] mb-3">Species-Specific Reference Data</h3>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 font-semibold text-[#1A202C]">Species</th>
                  <th className="text-left py-2 font-semibold text-[#1A202C]">Recommended SKU</th>
                  <th className="text-right py-2 font-semibold text-[#1A202C]">Typical Yield Δ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ["Pangasius / Basa", "8020A", "+10 ~ +15%"],
                  ["Sea Bass / Grouper", "8020A", "+8 ~ +12%"],
                  ["Tilapia (Fillet)", "6000S", "+6 ~ +10%"],
                  ["Squid / Cuttlefish", "6700", "Texture ++"],
                  ["Chicken Feet / Paw", "4005", "Softness ++"],
                  ["Prepared BBQ Meats", "NC-2", "Yield +8%"],
                ].map((row) => (
                  <tr key={row[0]} className="hover:bg-white/50">
                    <td className="py-2 text-[#2D3748] font-medium">{row[0]}</td>
                    <td className="py-2 text-[#0F382C] font-semibold">{row[1]}</td>
                    <td className="py-2 text-right text-[#2D9B6F] font-bold">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>

        <SampleCTABox />
      </div>
    </main>
  );
}
