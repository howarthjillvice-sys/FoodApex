import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Clock, Tag } from "lucide-react";

const articles = [
  {
    tag: "Clean Label Trends",
    tagColor: "text-[#2D9B6F] bg-[#E8EFE9]",
    date: "May 2025",
    readTime: "6 min read",
    title: "Replacing DATEM & SSL in Industrial Bread: A Performance-Validated Clean Label Approach",
    excerpt:
      "As EU and North American retailers mandate cleaner ingredient decks, bakery manufacturers face a formulation pivot. This whitepaper documents head-to-head trials comparing our CleanMix™ CL-50 system against standard DATEM/SSL-based dough conditioners across 5 key performance metrics.",
    href: "#",
    featured: true,
  },
  {
    tag: "Market Intelligence",
    tagColor: "text-amber-700 bg-amber-50",
    date: "April 2025",
    readTime: "4 min read",
    title: "US Clean Label Market 2025: Procurement Trends Every Food Manufacturer Must Know",
    excerpt:
      "A deep-dive into procurement pattern shifts across major US food manufacturers — from Tier 1 CPG brands to regional private label producers — and how ingredient sourcing strategies are being redefined.",
    href: "#",
    featured: false,
  },
  {
    tag: "Technical Whitepaper",
    tagColor: "text-blue-700 bg-blue-50",
    date: "March 2025",
    readTime: "8 min read",
    title: "Enzyme Dosage Optimization for Industrial Bread Production: A Systematic Trial Protocol",
    excerpt:
      "Comprehensive dosage-response data from 12-month industrial trials covering xylanase, amylase, and lipase interactions across different flour protein profiles and baking temperature ranges.",
    href: "#",
    featured: false,
  },
];

export default function Insights() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="insights"
      ref={ref}
      className="py-24 lg:py-32 bg-white"
      aria-labelledby="insights-heading"
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-[#0F382C] mb-3 block">
              Technical Insights & Formulation Intelligence
            </span>
            <h2
              id="insights-heading"
              className="text-3xl lg:text-4xl font-bold text-[#1A202C] leading-tight"
            >
              R&D Insights &{" "}
              <span className="text-[#0F382C]">Industry Analysis</span>
            </h2>
          </div>
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-[#0F382C] text-sm font-semibold hover:text-[#1a5c45] flex-shrink-0"
          >
            All Insights & Whitepapers
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group flex flex-col rounded-lg border transition-all duration-250 hover:shadow-lg hover:-translate-y-0.5 overflow-hidden ${
                article.featured
                  ? "border-[#0F382C]/20 bg-[#E8EFE9] lg:col-span-1"
                  : "border-gray-100 bg-white"
              }`}
            >
              {/* Visual placeholder */}
              <div
                className={`h-44 flex items-center justify-center ${
                  article.featured ? "bg-[#0F382C]" : "bg-[#F8F9FA]"
                }`}
              >
                {article.featured ? (
                  <div className="text-center px-6">
                    <div className="text-[#52D49B] text-4xl font-bold font-serif mb-2">"</div>
                    <p className="text-white/80 text-sm italic leading-relaxed">
                      "Clean label isn't a trend — it's the new baseline for global food manufacturing compliance."
                    </p>
                    <p className="text-white/40 text-xs mt-3">— FoodApex R&D, 2025</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-[#CBD5E0]">
                    <div className="w-16 h-16 rounded-lg bg-[#E8EFE9] flex items-center justify-center">
                      <Tag className="w-7 h-7 text-[#0F382C]/40" />
                    </div>
                    <span className="text-xs">{article.tag}</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${article.tagColor}`}>
                    {article.tag}
                  </span>
                  <div className="flex items-center gap-1 text-[#718096] text-xs">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </div>
                </div>

                <h3 className="text-[#1A202C] font-bold text-base leading-snug mb-3 group-hover:text-[#0F382C] transition-colors">
                  {article.title}
                </h3>
                <p className="text-[#718096] text-sm leading-relaxed flex-1 mb-5">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-[#718096] text-xs">{article.date}</span>
                  <a
                    href={article.href}
                    className="inline-flex items-center gap-1.5 text-[#0F382C] text-xs font-semibold hover:gap-2.5 transition-all"
                  >
                    Read More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Whitepaper CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-10 p-7 rounded-lg bg-[#0F382C] flex flex-col md:flex-row items-center justify-between gap-5"
        >
          <div>
            <h4 className="text-white font-bold text-lg mb-1">
              Download the 2025 Clean Label Formulation Whitepaper
            </h4>
            <p className="text-white/60 text-sm">
              A 28-page technical guide on clean label reformulation strategies for bakery, dairy, and beverage applications.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#52D49B] text-[#0F382C] font-bold text-sm rounded-md hover:bg-[#3db882] transition-all flex-shrink-0 whitespace-nowrap"
          >
            Get Free Whitepaper
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
