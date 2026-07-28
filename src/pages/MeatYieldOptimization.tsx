import { motion } from "framer-motion";
import { Fish, Beef, ShieldCheck, TrendingUp, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumb, SampleCTABox } from "../components/shared/PageComponents";

const caseStudies = [
  {
    title: "Pangasius Fillet Processing Plant (Vietnam)",
    before: "66%",
    after: "78%+",
    product: "ApexMarine™ 8020A + 6000S",
    savings: "$1.2M/year yield improvement on 10k MT output",
  },
  {
    title: "Mutton Pre-Brine Injection Line (China)",
    before: "68%",
    after: "79%",
    product: "ApexMeat™ NC-2 Compound Marinade Base",
    savings: "18% reduction in brine cost per kg processed meat",
  },
  {
    title: "Sea Bass IQF Export Facility (Thailand)",
    before: "62%",
    after: "74%",
    product: "ApexMarine™ 8020A Moisture Retention Agent",
    savings: "Grade-A ratio improved from 55% to 82%",
  },
];

export default function MeatYieldOptimization() {
  return (
    <main className="pt-28 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Breadcrumb items={[{ label: "Solutions" }, { label: "Meat & Seafood Yield Optimization" }]} />
          <span className="text-xs font-bold tracking-widest uppercase text-[#52D49B] mb-2 block">Application Solution</span>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#1A202C] leading-tight mb-4">
            Meat &amp; Seafood <span className="text-[#0F382C]">Yield Optimization</span> Solutions
          </h1>
          <p className="text-[#718096] text-base leading-relaxed mb-12 max-w-3xl">
            Our targeted moisture-retention and tenderization technologies deliver measurable yield improvements for meat and seafood processors. From Pangasius fillet processing lines to pre-brine injection systems — we provide the formulation science, technical support, and pilot validation to transform your processing economics.
          </p>
        </motion.div>

        {/* Yield Hero Numbers */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#E5E7EB] rounded-lg overflow-hidden mb-16 border border-gray-200"
        >
          {[
            { value: "+12%", label: "Avg. Yield Improvement", icon: TrendingUp },
            { value: "66→78%", label: "Typical Fillet Yield Range", icon: Fish },
            { value: "-20°C to +8°C", label: "Full Process Temperature Range", icon: Beef },
            { value: "<24h", label: "Sample-to-Quote Response", icon: ShieldCheck },
          ].map((m) => (
            <div key={m.label} className="bg-white p-6 text-center hover:bg-[#E8EFE9] transition-colors">
              <m.icon className="w-6 h-6 text-[#52D49B] mx-auto mb-2" />
              <div className="text-2xl lg:text-3xl font-bold text-[#0F382C]">{m.value}</div>
              <div className="text-xs text-[#718096] mt-1">{m.label}</div>
            </div>
          ))}
        </motion.div>

        {/* How It Works */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#1A202C] mb-8">How We Improve Your Processing Yield</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Freeze-Thaw Lock Technology",
                desc: "Our marine phospho-protein complexes form a protective matrix around muscle fibers during freezing, preventing ice crystal damage and retaining water within the tissue matrix upon thawing.",
                benefits: ["Reduced drip loss by up to 40%", "Consistent texture post-thaw", "Extended frozen shelf-life"],
              },
              {
                step: "02",
                title: "Soaking & Tumbling Protocol Engineering",
                desc: "We develop custom soaking formulas and tumbling parameters optimized for your specific species, equipment type, and target retention time. Includes brine viscosity adjustment.",
                benefits: ["Species-specific calibration", "Compatible with all major tumbler brands", "Real-time process monitoring guidance"],
              },
              {
                step: "03",
                title: "Cost Reduction Through Higher Yield",
                desc: "Every percentage point of yield improvement translates directly into raw material cost savings and higher-margin finished products. Our ROI analysis shows typical payback in under 60 days.",
                benefits: ["Payback typically < 60 days", "No capital equipment required", "Fully scalable across production volumes"],
              },
            ].map((s) => (
              <motion.div key={s.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.45 }}
                className="bg-white rounded-lg border border-gray-100 p-7 hover:border-[#0F382C]/25 hover:shadow-md transition-all"
              >
                <span className="inline-block w-8 h-8 rounded-full bg-[#E8EFE9] text-[#0F382C] font-bold text-sm flex items-center justify-center mb-4">{s.step}</span>
                <h3 className="font-bold text-lg text-[#1A202C] mb-2">{s.title}</h3>
                <p className="text-sm text-[#718096] leading-relaxed mb-4">{s.desc}</p>
                <ul className="space-y-1.5">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex gap-2 text-xs text-[#4A5568]"><CheckCircle className="w-3.5 h-3.5 text-[#2D9B6F] mt-0.3 flex-shrink-0" />{b}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Case Studies */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#1A202C] mb-8">Proven Results Across Global Facilities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((cs) => (
              <motion.div key={cs.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.35 }}
                className="bg-white rounded-lg border border-gray-100 p-6 hover:shadow-md transition-shadow"
              >
                <h4 className="font-semibold text-sm text-[#1A202C] mb-3 leading-snug">{cs.title}</h4>
                <div className="flex items-center justify-between mb-3 p-3 bg-[#E8EFE9] rounded-md">
                  <div><span className="text-[10px] text-[#718096] block">Before</span><span className="text-lg font-bold text-gray-400 line-through">{cs.before}</span></div>
                  <ArrowRight className="w-4 h-4 text-[#52D49B]" />
                  <div className="text-right"><span className="text-[10px] text-[#718096] block">After</span><span className="text-lg font-bold text-[#2D9B6F]">{cs.after}</span></div>
                </div>
                <div className="text-xs text-[#718096] space-y-1">
                  <p><span className="font-semibold text-[#1A202C]">Product:</span> {cs.product}</p>
                  <p><span className="font-semibold text-[#1A202C]">Annual Savings:</span> {cs.savings}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Product CTA */}
        <div className="bg-[#0F382C] rounded-lg p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white font-bold text-xl mb-2">Explore Our Full Meat & Seafood Product Catalog</h3>
            <p className="text-white/60 text-sm">Complete SKU reference, technical spec sheets, and species-specific dosage guides.</p>
          </div>
          <Link
            to="/products/meat-seafood-enhancers"
            className="group inline-flex items-center gap-2 px-6 py-3 bg-[#52D49B] text-[#0F382C] font-bold text-sm rounded-md hover:bg-[#3db882] transition-all whitespace-nowrap"
          >
            View Product Catalog
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <SampleCTABox />
      </div>
    </main>
  );
}
