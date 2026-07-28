import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight, HelpCircle, FileText, Download, Beaker, Newspaper, Award, Settings } from "lucide-react";
import { searchableData, CONTENT_TYPES, getContentTypeCount } from "../data/searchData";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/* ── Icon mapping for content types ── */
const typeIcons: Record<string, React.ElementType> = {
  "Products": Beaker,
  "Technical Documents": FileText,
  "Whitepapers": Download,
  "News & Insights": Newspaper,
  "Applications": Settings,
  "Certifications": Award,
};

/* ── Color coding for types ── */
const typeColors: Record<string, string> = {
  "Products": "bg-[#E8EFE9] text-[#0F382C]",
  "Technical Documents": "bg-blue-50 text-blue-700",
  "Whitepapers": "bg-amber-50 text-amber-700",
  "News & Insights": "bg-purple-50 text-purple-700",
  "Applications": "bg-emerald-50 text-emerald-700",
  "Certifications": "bg-gray-100 text-gray-700",
};

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("All Categories");
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Filter logic
  const filteredResults = useMemo(() => {
    let list = searchableData;

    if (selectedType !== "All Categories") {
      list = list.filter((item) => item.type === selectedType);
    }

    if (query.trim() !== "") {
      const lowerQuery = query.toLowerCase();
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(lowerQuery) ||
          item.description.toLowerCase().includes(lowerQuery) ||
          item.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)) ||
          item.category.toLowerCase().includes(lowerQuery) ||
          item.type.toLowerCase().includes(lowerQuery)
      );
    }

    return list;
  }, [query, selectedType]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0a2a20]/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative w-full h-full sm:h-[88vh] max-w-7xl bg-white sm:rounded-xl shadow-2xl flex flex-col overflow-hidden border border-gray-100"
          >
            {/* ── HEADER SEARCH INPUT ── */}
            <div className="flex items-center gap-4 px-6 py-5 border-b border-gray-100 bg-white sticky top-0 z-10">
              <Search className="w-5 h-5 text-[#0F382C]/70 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products (enzymes, 8020A), documents (COA, MSDS), whitepapers, news, applications..."
                className="w-full bg-transparent border-none text-[#1A202C] placeholder-[#718096] text-base font-medium focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="p-1 rounded-full hover:bg-gray-100 text-[#718096] hover:text-[#1A202C] transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <div className="w-px h-6 bg-gray-200 hidden sm:block" />
              <button
                onClick={onClose}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-md text-xs font-semibold text-[#718096] hover:text-[#1A202C] transition-all"
              >
                ESC to Close
              </button>
              <button
                onClick={onClose}
                className="sm:hidden p-1 text-[#718096] hover:text-[#1A202C]"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* ── MAIN LAYOUT: SIDEBAR + RESULTS ── */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-[18rem_1fr] overflow-hidden min-h-0">
              {/* Left Sidebar: Content Type Filters */}
              <div className="border-r border-gray-100 bg-[#F8F9FA] py-6 px-4 md:block hidden overflow-y-auto">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#0F382C]/50 px-3 block mb-4">
                  Filter by Topic
                </span>
                <nav className="space-y-1">
                  {CONTENT_TYPES.map((type) => {
                    const count = getContentTypeCount(type);
                    const Icon = typeIcons[type] || Search;

                    return (
                      <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-semibold text-left transition-all ${
                          selectedType === type
                            ? "bg-[#E8EFE9] text-[#0F382C]"
                            : "text-[#4A5568] hover:text-[#0F382C] hover:bg-gray-200/50"
                        }`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="flex-1">{type}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                          selectedType === type
                            ? "bg-[#0F382C]/10 text-[#0F382C]"
                            : "bg-gray-200/50 text-[#718096]"
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                {/* Quick tags */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#0F382C]/50 px-3 block mb-3">
                    Popular Searches
                  </span>
                  <div className="flex flex-wrap gap-1.5 px-2">
                    {["enzyme", "Pangasius", "COA", "clean label", "yield", "bakery"].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setQuery(tag)}
                        className="px-2.5 py-1 bg-white border border-gray-200 hover:border-[#0F382C]/30 hover:bg-[#E8EFE9] text-[10px] text-[#4A5568] hover:text-[#0F382C] rounded-full transition-all"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile horizontal filter bar */}
              <div className="md:hidden border-b border-gray-100 bg-[#F8F9FA] p-3 overflow-x-auto flex gap-2 scrollbar-none whitespace-nowrap">
                {CONTENT_TYPES.map((type) => {
                  const Icon = typeIcons[type] || Search;
                  return (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        selectedType === type
                          ? "bg-[#0F382C] text-white"
                          : "bg-white border border-gray-200 text-[#4A5568]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {type}
                    </button>
                  );
                })}
              </div>

              {/* Right panel: Results */}
              <div className="flex-1 overflow-y-auto p-6 lg:p-8 bg-white min-h-0">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-semibold text-[#718096]">
                    {query.trim() !== "" ? (
                      <>
                        Search Results for <span className="text-[#0F382C] font-bold">"{query}"</span>
                      </>
                    ) : (
                      <>
                        Showing <span className="text-[#0F382C] font-bold">{selectedType}</span>
                      </>
                    )}
                  </h3>
                  <span className="text-xs text-[#718096]">
                    {filteredResults.length} {filteredResults.length === 1 ? "item" : "items"} found
                  </span>
                </div>

                {/* Empty State */}
                {filteredResults.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-14 h-14 rounded-full bg-[#E8EFE9] flex items-center justify-center text-[#0F382C] mb-4">
                      <HelpCircle className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-[#1A202C] text-base mb-1">No matching results found</h4>
                    <p className="text-sm text-[#718096] max-w-sm">
                      Try searching for "enzyme", "Pangasius", "8020A", "COA", "clean label", "yield", or "bakery".
                    </p>
                  </div>
                )}

                {/* Results Listing */}
                <div className="space-y-4">
                  {filteredResults.map((item, i) => {
                    const TypeIcon = typeIcons[item.type] || Search;
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04, duration: 0.2 }}
                        className="group p-5 rounded-lg border border-gray-100 hover:border-[#0F382C]/15 hover:shadow-md transition-all duration-200 bg-white"
                      >
                        <div className="grid sm:grid-cols-[1fr_9rem] gap-5 items-start">
                          <div className="space-y-2.5">
                            {/* Type badge + Category */}
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded ${typeColors[item.type]}`}>
                                <TypeIcon className="w-3 h-3" />
                                {item.type}
                              </span>
                              <span className="text-xs text-[#718096]">{item.category}</span>
                              {item.downloadType && (
                                <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                                  {item.downloadType}
                                </span>
                              )}
                            </div>

                            {/* Title */}
                            <h4 className="font-bold text-base text-[#1A202C] group-hover:text-[#0F382C] transition-colors leading-snug">
                              {item.title}
                            </h4>

                            {/* Description */}
                            <p className="text-xs text-[#718096] leading-relaxed line-clamp-2">
                              {item.description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {item.tags.slice(0, 5).map((tag) => (
                                <button
                                  key={tag}
                                  onClick={() => setQuery(tag)}
                                  className="text-[10px] px-2 py-0.5 bg-gray-50 hover:bg-[#E8EFE9] text-[#718096] hover:text-[#0F382C] rounded transition-colors"
                                >
                                  #{tag}
                                </button>
                              ))}
                            </div>

                            {/* Technical specs if available */}
                            {item.specs && (
                              <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-2 border-t border-gray-50">
                                {item.specs.map((spec) => (
                                  <div key={spec.label} className="text-[10px] text-[#718096]">
                                    <span className="font-semibold text-[#1A202C]">{spec.label}:</span> {spec.value}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Thumbnail / Action Block */}
                          <div className="flex sm:flex-col gap-3 justify-between items-stretch sm:text-right">
                            {item.image && (
                              <div className="hidden sm:block w-36 h-20 rounded-md overflow-hidden relative border border-gray-100">
                                <img
                                  src={item.image}
                                  alt={`${item.title} - FoodApex Bio ${item.type}`}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  loading="lazy"
                                />
                              </div>
                            )}
                            <a
                              href={item.href}
                              onClick={onClose}
                              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                                item.downloadType
                                  ? "bg-[#F8F9FA] text-[#0F382C] border border-gray-200 hover:bg-[#E8EFE9]"
                                  : "bg-[#0F382C] text-white hover:bg-[#1a5c45]"
                              }`}
                            >
                              {item.downloadType ? (
                                <>
                                  <Download className="w-3.5 h-3.5" />
                                  Download
                                </>
                              ) : (
                                <>
                                  <span>Learn More</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </>
                              )}
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
