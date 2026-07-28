import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Download, Link as LinkIcon } from "lucide-react";
import { Link } from "react-router-dom";

/* ── CTA Box Component (reusable) ── */
export function SampleCTABox() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-14 p-7 rounded-lg bg-[#E8EFE9] border border-[#d0ddd1] flex flex-col sm:flex-row items-start justify-between gap-5"
    >
      <div>
        <h4 className="text-[#0F382C] font-bold text-lg mb-1">
          Need Custom Formulation or Technical Trial?
        </h4>
        <p className="text-[#718096] text-sm leading-relaxed">
          Get expert R&D consultation, precise dosage guidelines, and free sample dispatch within 24 hours.
        </p>
      </div>
      <div className="flex flex-col gap-2 flex-shrink-0 w-full sm:w-auto">
        <Link
          to="/#contact"
          className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0F382C] text-white text-sm font-semibold rounded-md hover:bg-[#1a5c45] transition-all shadow-sm whitespace-nowrap"
        >
          Request Sample & Technical Spec Sheet
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
        <span className="text-[10px] text-[#718096] text-center">Free 500g dispatch · COA included</span>
      </div>
    </motion.div>
  );
}

/* ── Shared Product Card (for catalog grids) ── */
export function ProductCard({
  name,
  type,
  description,
  dosage,
  shelfLife,
  targets,
  badge,
  badgeColor = "bg-[#0F382C]",
}: {
  name: string;
  type: string;
  description: string;
  dosage: string;
  shelfLife: string;
  targets: string[];
  badge: string;
  badgeColor?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y : 0 } : {}}
      transition={{ duration: 0.45 }}
      className="group bg-white rounded-lg border border-gray-100 hover:border-[#0F382C]/20 hover:shadow-lg hover:-translate-y-0.5 overflow-hidden transition-all duration-250"
    >
      <div className="flex items-start justify-between p-5 pb-3 gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full ${badgeColor} text-white`}>
              {badge}
            </span>
            <span className="text-xs text-[#718096] bg-gray-50 px-2 py-0.5 rounded-full">{type}</span>
          </div>
          <h3 className="text-[#1A202C] font-bold text-base leading-snug">{name}</h3>
        </div>
      </div>

      <div className="px-5 pb-4 space-y-2.5">
        <p className="text-[#718096] text-xs leading-relaxed">{description}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-[#F8F9FA] rounded-md border border-gray-100">
          <div><span className="text-[#718096] text-[10px] block">Dosage</span><span className="text-[#1A202C] text-xs font-semibold">{dosage}</span></div>
          <div><span className="text-[#718096] text-[10px] block">Shelf-Life</span><span className="text-[#1A202C] text-xs font-semibold">{shelfLife}</span></div>
          <div className="col-span-2"><span className="text-[#718096] text-[10px] block">Target Applications</span><span className="text-[#1A202C] text-xs font-semibold">{targets.join(", ")}</span></div>
        </div>

        <div className="flex gap-2 pt-1">
          <Link to="/#contact" className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 bg-[#0F382C] text-white text-xs font-semibold rounded-md hover:bg-[#1a5c45] transition-colors">Request Sample <ArrowRight className="w-3.5 h-3.5" /></Link>
          <button className="px-3 py-2.5 border border-gray-200 text-[#0F382C] rounded-md hover:bg-[#E8EFE9] transition-colors"><Download className="w-3.5 h-3.5" /></button>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Breadcrumb Navigation ── */
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center gap-1.5 text-xs text-[#718096]">
        <li><Link to="/" className="hover:text-[#0F382C] transition-colors">Home</Link></li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <LinkIcon className="w-3 h-3 text-gray-300" />
            {item.href ? (
              <Link to={item.href} className="hover:text-[#0F382C] transition-colors">{item.label}</Link>
            ) : (
              <span className="text-[#1A202C] font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
