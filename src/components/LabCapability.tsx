import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import { labRd } from "../assets";

const capabilities = [
  "5,000+ sqm GMP-Certified Manufacturing Facility",
  "Dedicated Pilot-Scale R&D Laboratory",
  "In-House Analytical Testing (HPLC, NIR, Rheology)",
  "ISO22000 & HACCP Quality Management System",
  "Rapid Custom Formulation (3–4 week turnaround)",
  "Export-Compliant Packaging & Labeling",
  "Full Regulatory Documentation Support",
  "Dedicated Key Account Manager per Region",
];

export default function LabCapability() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-24 lg:py-32 bg-[#F8F9FA]"
      aria-label="Manufacturing and R&D capabilities"
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-lg overflow-hidden aspect-[4/3] shadow-2xl">
              <img
                src={labRd}
                alt="FoodApex Bio R&D laboratory with scientists conducting enzyme activity testing and quality control analysis - ISO22000 certified food ingredient manufacturing"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0F382C]/30 to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-xl p-5 border border-gray-100 w-52"
            >
              <div className="text-[#0F382C] font-bold text-3xl mb-0.5">15+</div>
              <div className="text-[#718096] text-sm">Years of OEM/ODM Export Excellence</div>
              <div className="mt-3 w-full h-1 bg-[#E8EFE9] rounded-full">
                <div className="h-1 bg-[#0F382C] rounded-full" style={{ width: "85%" }} />
              </div>
              <div className="flex justify-between text-[10px] text-[#718096] mt-1">
                <span>Export Maturity</span>
                <span>85%</span>
              </div>
            </motion.div>

            {/* Floating cert badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="absolute -top-5 -left-5 bg-[#0F382C] rounded-lg p-4 shadow-lg"
            >
              <div className="text-[#52D49B] font-bold text-lg leading-none">ISO</div>
              <div className="text-white text-xs font-bold">22000</div>
              <div className="text-white/50 text-[9px] mt-0.5">Certified</div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-bold tracking-widest uppercase text-[#0F382C] mb-3 block">
              Manufacturing & R&D Infrastructure
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1A202C] leading-tight mb-5">
              World-Class Facilities,{" "}
              <span className="text-[#0F382C]">Export-Grade Quality</span>
            </h2>
            <p className="text-[#718096] text-base leading-relaxed mb-8">
              Zhejiang Apex Biotechnology operates a fully integrated food ingredient manufacturing campus — from raw material sourcing and analytical quality control through to export-ready finished product. Every formulation is developed and validated in our ISO22000-certified R&D center before commercial scale-up.
            </p>

            <ul className="space-y-3 mb-10">
              {capabilities.map((cap, i) => (
                <motion.li
                  key={cap}
                  initial={{ opacity: 0, x: 16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.35, delay: 0.1 + i * 0.05 }}
                  className="flex items-start gap-3 text-sm text-[#2D3748]"
                >
                  <CheckCircle className="w-4.5 h-4.5 text-[#2D9B6F] flex-shrink-0 mt-0.5" />
                  {cap}
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0F382C] text-white text-sm font-semibold rounded-md hover:bg-[#1a5c45] transition-all shadow-sm"
              >
                Request Facility Audit Package
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#0F382C]/25 text-[#0F382C] text-sm font-semibold rounded-md hover:bg-[#E8EFE9] transition-all">
                Download Quality Dossier
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
