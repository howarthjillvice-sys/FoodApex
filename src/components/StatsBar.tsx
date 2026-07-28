import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "50+", label: "Countries Served", desc: "Active export markets across 6 continents" },
  { value: "200+", label: "Product SKUs", desc: "Catalog and custom formulation options" },
  { value: "10+", label: "Years Export Excellence", desc: "Proven global supply chain reliability" },
  { value: "< 24h", label: "Technical Response SLA", desc: "Assigned application scientist per inquiry" },
  { value: "500kg", label: "Commercial MOQ", desc: "OEM/ODM with flexible pilot quantities" },
  { value: "3-4wk", label: "Custom Dev Lead Time", desc: "From brief to validated pilot sample" },
];

export default function StatsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 bg-[#0F382C]"
      aria-label="Key performance metrics"
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-bold tracking-widest uppercase text-[#52D49B] mb-2 block">
            Why Global Manufacturers Choose FoodApex Bio
          </span>
          <h2 className="text-2xl lg:text-3xl font-bold text-white">
            Numbers That Define Our Global Impact
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 rounded-lg overflow-hidden">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-[#0F382C] hover:bg-[#1a5c45] transition-colors duration-250 p-6 text-center group"
            >
              <div className="text-[#52D49B] font-bold text-2xl lg:text-3xl mb-1 leading-none">
                {stat.value}
              </div>
              <div className="text-white font-semibold text-xs mb-1.5">{stat.label}</div>
              <div className="text-white/40 text-[10px] leading-tight">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
