import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, FileText, Send, ShieldCheck } from "lucide-react";
import { Breadcrumb } from "../components/shared/PageComponents";

export interface CategoryLandingProps {
  kind: "solution" | "product";
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  groups: { heading: string; items: string[] }[];
  categoryCards?: {
    title: string;
    description: string;
    href: string;
    image: string;
    imageAlt: string;
  }[];
}

export default function CategoryLanding({
  kind,
  title,
  eyebrow,
  description,
  image,
  imageAlt,
  highlights,
  groups,
  categoryCards,
}: CategoryLandingProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-[#F8F9FA] pb-20 pt-28">
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto grid max-w-screen-xl gap-10 px-6 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-16">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <Breadcrumb items={[{ label: kind === "solution" ? "Solutions" : "Products" }, { label: title }]} />
            <span className="block text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#0F382C]">{eyebrow}</span>
            <h1 className="mt-3 max-w-2xl text-3xl font-bold leading-tight text-[#1A202C] lg:text-4xl">{title}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#718096]">{description}</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {highlights.map((highlight) => (
                <div key={highlight} className="flex items-start gap-2 text-sm text-[#4A5568]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#2D9B6F]" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
            <a href="#sample-request" className="group mt-8 inline-flex items-center gap-2 rounded-md bg-[#0F382C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a5c45]">
              Request Sample &amp; Technical Specs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.08 }} className="relative min-h-64 overflow-hidden rounded-lg shadow-xl lg:min-h-full">
            <img src={image} alt={imageAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0F382C]/45 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <ShieldCheck className="mb-2 h-5 w-5 text-[#52D49B]" />
              <p className="max-w-xs text-sm font-semibold">ISO22000-controlled development and export documentation support.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {categoryCards && categoryCards.length > 0 && (
        <section className="border-b border-gray-100 bg-white">
          <div className="mx-auto grid max-w-screen-xl gap-10 px-6 py-16 lg:grid-cols-[0.72fr_1.65fr] lg:px-10 lg:py-20">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="lg:sticky lg:top-28 lg:self-start"
            >
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[#0F382C]">Food & Beverage</span>
              <h2 className="mt-3 text-4xl font-bold leading-tight text-[#0F382C] lg:text-5xl">
                Our Categories
              </h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-[#4A5568]">
                Explore FoodApex application sectors across food manufacturing, from bakery softness and beverage clarity to seafood yield and clean-label shelf-life systems.
              </p>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {categoryCards.map((card, index) => (
                <motion.a
                  key={card.title}
                  href={card.href}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.35 }}
                  className="group relative flex flex-col overflow-hidden rounded-lg bg-[#E8EFE9] transition-all duration-500 hover:shadow-xl h-72"
                >
                  {/* Top Header Box */}
                  <div className="relative z-10 flex h-[32%] flex-col justify-center bg-[#E8EFE9] px-5 py-3 transition-all duration-500 ease-in-out group-hover:h-[22%]">
                    <h3 className="text-xl font-bold text-[#0F382C] transition-transform duration-500 ease-in-out">{card.title}</h3>

                    {/* Green progress line at the bottom boundary (red line position) expanding symmetrically from center to both edges */}
                    <div className="absolute bottom-0 inset-x-0 h-[3px] bg-[#2D9B6F] transition-transform duration-500 ease-in-out origin-center scale-x-20 group-hover:scale-x-100" />
                  </div>

                  {/* Bottom Image Box */}
                  <div className="relative h-[68%] w-full overflow-hidden bg-white transition-all duration-500 ease-in-out group-hover:h-[78%]">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F382C]/90 via-[#0F382C]/40 to-transparent p-5 opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
                      <p className="text-sm font-medium leading-relaxed text-white drop-shadow-md translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">{card.description}</p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-screen-xl px-6 py-16 lg:px-10">
        <div className="mb-8 max-w-2xl">
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#0F382C]">Portfolio overview</span>
          <h2 className="mt-2 text-2xl font-bold text-[#1A202C]">Relevant systems and technical options</h2>
        </div>
        <div className={`grid gap-5 ${groups.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {groups.map((group, index) => (
            <motion.article key={group.heading} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06, duration: 0.35 }} className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
              <FileText className="mb-4 h-5 w-5 text-[#0F382C]" />
              <h3 className="text-base font-bold text-[#1A202C]">{group.heading}</h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed text-[#718096]">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#52D49B]" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <section id="sample-request" className="mt-16 rounded-lg bg-[#0F382C] p-6 shadow-xl lg:p-8">
          {submitted ? (
            <div className="flex flex-col items-center py-6 text-center">
              <CheckCircle2 className="h-9 w-9 text-[#52D49B]" />
              <h2 className="mt-3 text-xl font-bold text-white">Sample request received</h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70">A technical specialist will review your application and respond within 24 business hours.</p>
            </div>
          ) : (
            <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <span className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#52D49B]">B2B sample request</span>
                <h2 className="mt-2 text-2xl font-bold text-white">Need Custom Formulation or Technical Trial?</h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">Get precise dosage guidance, specification support, and free sample dispatch planning within 24 hours.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input required aria-label="Full name" placeholder="Full name" className="rounded-md border border-white/15 bg-white/10 px-3 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#52D49B] sm:col-span-1" />
                <input required type="email" aria-label="Work email" placeholder="Work email" className="rounded-md border border-white/15 bg-white/10 px-3 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#52D49B] sm:col-span-1" />
                <input required aria-label="Company" placeholder="Company name" className="rounded-md border border-white/15 bg-white/10 px-3 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#52D49B] sm:col-span-2" />
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-[#52D49B] px-5 py-3 text-sm font-bold text-[#0F382C] transition-colors hover:bg-[#3db882] sm:col-span-2">
                  <Send className="h-4 w-4" />
                  Request Sample &amp; Technical Specs
                </button>
              </div>
            </form>
          )}
        </section>
      </section>
    </main>
  );
}