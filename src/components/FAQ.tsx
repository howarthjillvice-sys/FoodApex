import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What is the Minimum Order Quantity (MOQ) for your food additives and premixes?",
    a: "MOQ varies by product category. For standard catalog products (e.g., enzyme complexes, hydrocolloid blends), the MOQ is typically 25–100 kg. For custom OEM/ODM formulations, the commercial MOQ is 500 kg per SKU. Sample quantities (< 10 kg) are available for qualified buyers prior to commercial commitment, subject to a nominal handling and shipping fee.",
  },
  {
    q: "Do you offer custom packaging and white-label OEM services?",
    a: "Yes. We provide full OEM/ODM co-manufacturing services including custom formulation development, private-label packaging design, and export-compliant labeling in English, French, Spanish, Arabic, and other languages. Packaging options include 25 kg kraft paper bags, 500g–5kg retail packs, and bulk supersacks. Minimum OEM packaging run is 500 kg.",
  },
  {
    q: "What regulatory documentation and quality certificates do you provide?",
    a: "Every commercial order ships with a full documentation package including: Certificate of Analysis (COA), Material Safety Data Sheet (MSDS/SDS), Product Specification Sheet, HACCP Plan Reference, Halal/Kosher/Organic certificates (where applicable), US FDA Facility Registration Number, and EU Food Ingredient Regulatory Compliance Statement. Additional documentation (e.g., Non-GMO declaration, Allergen Statement, Country of Origin Certificate) is available on request.",
  },
  {
    q: "What are the typical lead times from order confirmation to export delivery?",
    a: "For in-stock standard products: 7–14 business days from order confirmation to factory-gate dispatch. Custom OEM formulations require 4–6 weeks from approved pilot sample to commercial batch dispatch. Air freight samples arrive within 5–7 days globally. Sea freight LCL/FCL shipments to major ports (LA, Rotterdam, Singapore) typically take 18–35 days depending on destination.",
  },
  {
    q: "Can you support US FDA, EU Novel Food, or FSMA-compliant ingredient sourcing?",
    a: "Absolutely. Our regulatory affairs team has supported ingredient dossiers for GRAS affirmation (US), Article 10 Novel Food notifications (EU), and Halal certifications for GCC markets. We maintain an active US FDA Facility Registration and can provide detailed traceability documentation meeting FSMA Preventive Controls and Foreign Supplier Verification Program (FSVP) requirements.",
  },
  {
    q: "Do you offer technical formulation support and R&D collaboration?",
    a: "Yes — this is a core service differentiator. Every B2B partner is assigned a dedicated Application Scientist who provides: initial formulation consultation, dosage optimization guidance, in-house application trials, and ongoing technical support post-launch. We also offer co-development NDA agreements for novel ingredient systems where joint IP is created.",
  },
  {
    q: "What quality control processes are in place for export batches?",
    a: "Each export batch undergoes a multi-point QC protocol including: in-process analytical testing (HPLC, NIR spectroscopy, moisture analysis, microbiological screening), pre-shipment COA generation, and batch-specific retention sample storage (36 months). We operate a continuous improvement system under ISO22000:2018 and conduct bi-annual third-party audits.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="faq"
      ref={ref}
      className="py-24 lg:py-32 bg-[#F8F9FA]"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-3 gap-14 items-start">
          {/* Left Heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-32"
          >
            <span className="text-xs font-bold tracking-widest uppercase text-[#0F382C] mb-3 block">
              B2B Export FAQ
            </span>
            <h2
              id="faq-heading"
              className="text-3xl lg:text-4xl font-bold text-[#1A202C] leading-tight mb-5"
            >
              Common Export &{" "}
              <span className="text-[#0F382C]">Partnership Questions</span>
            </h2>
            <p className="text-[#718096] text-base leading-relaxed mb-8">
              Answers to the most critical questions from procurement executives, R&D directors, and regional distributors exploring partnership with FoodApex Bio.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#0F382C] text-white text-sm font-semibold rounded-md hover:bg-[#1a5c45] transition-all"
            >
              Ask a Technical Question
            </a>
          </motion.div>

          {/* Right: Accordion */}
          <div className="lg:col-span-2 space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className={`rounded-lg border transition-all duration-200 overflow-hidden ${
                  openIndex === i
                    ? "border-[#0F382C]/25 bg-white shadow-md"
                    : "border-gray-100 bg-white hover:border-[#0F382C]/15"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="text-[#1A202C] font-semibold text-sm leading-snug flex-1">
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                      openIndex === i
                        ? "bg-[#0F382C] text-white"
                        : "bg-[#E8EFE9] text-[#0F382C]"
                    }`}
                  >
                    {openIndex === i ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6">
                        <div className="w-full h-px bg-gray-100 mb-4" />
                        <p className="text-[#4A5568] text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
