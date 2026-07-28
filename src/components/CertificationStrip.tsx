import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Award, CheckCircle } from "lucide-react";

const certs = [
  { label: "FDA Registered", icon: "🇺🇸", desc: "US FDA Facility Registration" },
  { label: "HALAL Certified", icon: "☪", desc: "JAKIM & MUI Recognized" },
  { label: "KOSHER Certified", icon: "✡", desc: "Star-K Kosher Supervision" },
  { label: "ISO 22000", icon: "🏆", desc: "Food Safety Management System" },
  { label: "HACCP", icon: "⚙️", desc: "Hazard Analysis Critical Control" },
  { label: "Clean Label", icon: "🌿", desc: "E-Number Free Compliant" },
];

export default function CertificationStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-white border-y border-gray-100 py-14"
      aria-label="Certifications and compliance"
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <ShieldCheck className="w-5 h-5 text-[#0F382C]" />
            <span className="text-xs font-bold tracking-widest uppercase text-[#0F382C]">
              Global Compliance & Quality Standards
            </span>
          </div>
          <p className="text-[#718096] text-sm max-w-xl mx-auto">
            Every product shipment is backed by internationally recognized certifications — ensuring your supply chain compliance across all major markets.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group flex flex-col items-center text-center p-5 rounded-lg border border-gray-100 hover:border-[#0F382C]/20 hover:bg-[#E8EFE9] hover:shadow-md transition-all duration-250 cursor-default"
            >
              <span className="text-3xl mb-2">{cert.icon}</span>
              <span className="text-[#0F382C] font-bold text-sm mb-1">{cert.label}</span>
              <span className="text-[#718096] text-xs leading-tight">{cert.desc}</span>
              <div className="mt-3 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-[#2D9B6F]" />
                <span className="text-[10px] text-[#2D9B6F] font-semibold">Verified</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Export Market badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2 text-sm text-[#718096]">
            <Award className="w-4 h-4 text-[#0F382C]" />
            <span>Serving food manufacturers across</span>
            <span className="font-semibold text-[#0F382C]">North America · Europe · Southeast Asia · Middle East</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-[#E8EFE9] rounded-md">
            <span className="w-2 h-2 bg-[#2D9B6F] rounded-full animate-pulse" />
            <span className="text-xs font-semibold text-[#0F382C]">Currently accepting new B2B inquiries</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
