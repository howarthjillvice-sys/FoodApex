import { motion } from "framer-motion";
import { ShieldCheck, Clock, Leaf, CheckCircle } from "lucide-react";
import { Breadcrumb, SampleCTABox } from "../components/shared/PageComponents";

export default function BakeryPreservation() {
  return (
    <main className="pt-28 pb-20 bg-[#F8F9FA] min-h-screen">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Breadcrumb items={[{ label: "Solutions" }, { label: "Bakery & Clean Label Preservation" }]} />
          <span className="text-xs font-bold tracking-widest uppercase text-[#52D49B] mb-2 block">Application Solution</span>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#1A202C] leading-tight mb-4">
            Bakery &amp; Clean Label <span className="text-[#0F382C]">Preservation Solutions</span>
          </h1>
          <p className="text-[#718096] text-base leading-relaxed mb-12 max-w-3xl">
            Natural fermentation-based preservative systems and clean-label shelf-life extension technologies for bakery manufacturers seeking to eliminate synthetic preservatives while maintaining 30–45 day freshness targets.
          </p>
        </motion.div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: Leaf, title: "E-Number Free", desc: "Replace calcium propionate (E282), sodium benzoate (E211), and potassium sorbate with our glucose oxidase-based preservation system.", benefits: ["100% E-number free labeling compatible", "Works in pH range 5.0–7.0", "Non-GMO & organic-friendly"] },
            { icon: Clock, title: "45-Day Freshness Target", desc: "Our multi-enzyme anti-staling combined with natural antimicrobial agents delivers validated freshness retention across ambient retail conditions for up to 45 days post-bake.", benefits: ["Crumb firmness <15% increase at day 30", "No off-flavor development", "Compatible with par-baked systems"] },
            { icon: ShieldCheck, title: "Cost Neutral or Better", desc: "Natural preservative blends cost comparable to or below conventional synthetic alternatives when factoring in premium positioning and regulatory compliance savings.", benefits: ["Premium labeling command higher margin", "Simplified global compliance", "Reduced quality reject rate"] },
          ].map((s) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4 }}
              className="bg-white rounded-lg border border-gray-100 p-7"
            >
              <div className="w-10 h-10 rounded-lg bg-[#E8EFE9] flex items-center justify-center mb-4"><s.icon className="w-5 h-5 text-[#0F382C]" /></div>
              <h3 className="font-bold text-lg text-[#1A202C] mb-2">{s.title}</h3>
              <p className="text-sm text-[#718096] leading-relaxed mb-4">{s.desc}</p>
              <ul className="space-y-1.5">
                {s.benefits.map((b) => (<li key={b} className="flex gap-2 text-xs text-[#4A5568]"><CheckCircle className="w-3.5 h-3.5 text-[#2D9B6F] mt-0.3 flex-shrink-0" />{b}</li>))}
              </ul>
            </motion.div>
          ))}
        </div>

        <SampleCTABox />
      </div>
    </main>
  );
}
