import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FlaskConical, Microscope, Package, Ship, ArrowRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: FlaskConical,
    title: "R&D Consultation",
    subtitle: "Technical Discovery Call",
    description:
      "Our application scientists analyze your formulation brief, target market requirements, and regulatory constraints. We map ingredient functionality gaps and propose an optimized solution framework.",
    deliverables: ["Formulation Brief Review", "Regulatory Gap Analysis", "Custom Ingredient Proposal"],
    duration: "Week 1–2",
  },
  {
    step: "02",
    icon: Microscope,
    title: "Lab Testing & Custom Formulation",
    subtitle: "Precision R&D Development",
    description:
      "Our certified food scientists develop targeted ingredient blends in our ISO22000-certified pilot lab, validated against your specified performance benchmarks and application testing protocols.",
    deliverables: ["Pilot-Scale Development", "Analytical Testing Report", "Comparative Benchmarking"],
    duration: "Week 2–4",
  },
  {
    step: "03",
    icon: Package,
    title: "Pilot Batch & Sample Audit",
    subtitle: "Pre-Commercial Validation",
    description:
      "We produce audited pilot batches with full documentation packages: COA, MSDS, Nutritional Profiles, and shelf-life stability data. Samples dispatched to your production facility for validation.",
    deliverables: ["Full Sample Kit Dispatch", "COA & MSDS Package", "Shelf-Life Stability Data"],
    duration: "Week 4–6",
  },
  {
    step: "04",
    icon: Ship,
    title: "Scaled Export & Logistics",
    subtitle: "Commercial Production & Delivery",
    description:
      "Upon approval, we transition to commercial-scale production with full QC batch release protocols, custom OEM packaging, and direct-to-factory export via established freight lanes to 50+ countries.",
    deliverables: ["Commercial Batch Production", "Custom OEM Packaging", "Direct Export Logistics"],
    duration: "Week 6–10",
  },
];

export default function OemProcess() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="oemodm"
      ref={ref}
      className="py-24 lg:py-32 bg-[#0F382C]"
      aria-labelledby="process-heading"
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <span className="text-xs font-bold tracking-widest uppercase text-[#52D49B] mb-3 block">
            OEM/ODM Capability & Value Chain
          </span>
          <h2
            id="process-heading"
            className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-4"
          >
            From Formulation Brief to{" "}
            <span className="text-[#52D49B]">Factory-Ready Export</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            A proven 4-stage custom development process refined over 10+ years of global OEM/ODM partnerships — designed for speed, precision, and commercial scalability.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line - desktop only */}
          <div className="hidden lg:block absolute top-16 left-[calc(12.5%-4px)] right-[calc(12.5%-4px)] h-0.5 bg-white/10 z-0" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="group relative"
                >
                  {/* Step card */}
                  <div className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 h-full">
                    {/* Step number + icon */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-lg bg-[#52D49B]/10 border border-[#52D49B]/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-[#52D49B]" />
                      </div>
                      <span className="text-4xl font-bold text-white/8 leading-none select-none">
                        {step.step}
                      </span>
                    </div>

                    <div className="mb-1">
                      <span className="text-[#52D49B] text-xs font-bold tracking-widest uppercase">
                        Step {step.step}
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-base mb-1">{step.title}</h3>
                    <p className="text-white/50 text-xs mb-4">{step.subtitle}</p>
                    <p className="text-white/60 text-sm leading-relaxed mb-5">{step.description}</p>

                    {/* Deliverables */}
                    <ul className="space-y-1.5 mb-5">
                      {step.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs text-white/70">
                          <span className="w-1 h-1 rounded-full bg-[#52D49B] mt-1.5 flex-shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>

                    {/* Duration badge */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#52D49B]" />
                      <span className="text-white/60 text-xs font-medium">{step.duration}</span>
                    </div>
                  </div>

                  {/* Arrow connector - mobile/tablet */}
                  {i < steps.length - 1 && (
                    <div className="hidden md:flex lg:hidden absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                      <div className="w-6 h-6 bg-[#0F382C] border border-white/10 rounded-full flex items-center justify-center">
                        <ArrowRight className="w-3 h-3 text-[#52D49B]" />
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mt-14 flex flex-col sm:flex-row items-center gap-5 pt-10 border-t border-white/10"
        >
          <div className="flex-1">
            <h4 className="text-white font-bold text-lg mb-1">
              Ready to Start Your Custom Formulation?
            </h4>
            <p className="text-white/50 text-sm">
              Average project kickoff: 72 hours from initial inquiry to assigned R&D lead.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#52D49B] text-[#0F382C] font-bold text-sm rounded-md hover:bg-[#3db882] transition-all shadow-lg"
            >
              Start OEM Inquiry
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white text-sm font-semibold rounded-md hover:bg-white/5 transition-all"
            >
              Download OEM Guide
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
