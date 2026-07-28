import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Send, CheckCircle, Loader2, ChevronDown } from "lucide-react";

const applications = [
  "Industrial Bread & Rolls",
  "Pastry & Laminated Dough",
  "Cakes & Muffins",
  "Biscuits & Crackers",
  "Dairy Products",
  "Beverages & Juices",
  "Confectionery",
  "Noodles & Pasta",
  "Other / Not Listed",
];

const quantities = [
  "Sample (<10 kg)",
  "Trial (10–100 kg)",
  "Small Commercial (100–500 kg)",
  "Commercial (500 kg – 5 MT)",
  "Large Scale (5 MT+)",
];

type FormState = "idle" | "loading" | "success";

export default function ContactForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [formState, setFormState] = useState<FormState>("idle");
  const [sampleRequest, setSampleRequest] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    need: "",
    application: "",
    quantity: "",
  });
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  const validate = () => {
    const newErrors: Partial<typeof form> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = "Valid work email required";
    if (!form.company.trim()) newErrors.company = "Company name is required";
    if (!form.need.trim()) newErrors.need = "Please describe your need";
    if (!form.application) newErrors.application = "Select an application";
    if (!form.quantity) newErrors.quantity = "Select quantity range";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    setErrors({});
    setFormState("loading");
    setTimeout(() => setFormState("success"), 2000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const inputBase =
    "w-full px-4 py-3 rounded-md border text-sm text-[#1A202C] bg-white placeholder-[#A0AEC0] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#0F382C]/30 focus:border-[#0F382C]";
  const inputError = "border-red-300 focus:ring-red-200 focus:border-red-400";
  const inputNormal = "border-gray-200";

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 lg:py-32 bg-[#E8EFE9]"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold tracking-widest uppercase text-[#0F382C] mb-3 block">
              B2B Inquiry & Sample Request
            </span>
            <h2
              id="contact-heading"
              className="text-3xl lg:text-4xl font-bold text-[#1A202C] leading-tight mb-5"
            >
              Let's Build Your{" "}
              <span className="text-[#0F382C]">Custom Ingredient Solution</span>
            </h2>
            <p className="text-[#4A5568] text-base leading-relaxed mb-10">
              Whether you need an off-the-shelf ingredient spec, a custom OEM premix formulation, or regulatory documentation for market entry — our technical team responds within 24 hours.
            </p>

            {/* Response Promise */}
            <div className="space-y-4 mb-10">
              {[
                {
                  icon: "⚡",
                  title: "24-Hour Technical Response",
                  desc: "Every inquiry assigned to a dedicated application scientist",
                },
                {
                  icon: "📋",
                  title: "Full Documentation Package",
                  desc: "COA, MSDS, Spec Sheets, and Regulatory Dossiers on request",
                },
                {
                  icon: "🚚",
                  title: "Rapid Sample Dispatch",
                  desc: "Physical samples dispatched within 3–5 business days",
                },
                {
                  icon: "🔒",
                  title: "NDA-Protected Inquiry",
                  desc: "All formulation details held under strict confidentiality",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-gray-100 flex items-center justify-center text-base flex-shrink-0 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-[#1A202C] font-semibold text-sm">{item.title}</h4>
                    <p className="text-[#718096] text-xs mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Contact */}
            <div className="p-5 bg-[#0F382C] rounded-lg">
              <h4 className="text-white font-semibold text-sm mb-3">Direct Export Contact</h4>
              <div className="space-y-1.5 text-xs text-white/70">
                <p>📧 <a href="mailto:export@foodapexbio.com" className="hover:text-white transition-colors">export@foodapexbio.com</a></p>
                <p>📞 <a href="tel:+8657500000000" className="hover:text-white transition-colors">+86 575-0000-0000</a></p>
                <p>🏭 Zhejiang Apex Biotechnology Co., Ltd., Zhejiang, China</p>
                <p>🌐 www.foodapexbio.com</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-white rounded-lg border border-gray-100 shadow-xl p-8">
              {formState === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-10"
                >
                  <div className="w-16 h-16 rounded-full bg-[#E8EFE9] flex items-center justify-center mb-5">
                    <CheckCircle className="w-8 h-8 text-[#0F382C]" />
                  </div>
                  <h3 className="text-[#1A202C] font-bold text-xl mb-2">Inquiry Received!</h3>
                  <p className="text-[#718096] text-sm leading-relaxed max-w-xs">
                    Your request has been submitted. A technical specialist will contact you within 24 business hours with a tailored response.
                  </p>
                  <button
                    onClick={() => { setFormState("idle"); setForm({ name: "", email: "", company: "", need: "", application: "", quantity: "" }); }}
                    className="mt-6 px-6 py-2.5 border border-[#0F382C]/25 text-[#0F382C] text-sm font-semibold rounded-md hover:bg-[#E8EFE9] transition-all"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="B2B inquiry form">
                  <h3 className="text-[#1A202C] font-bold text-lg mb-6">
                    Request Samples & Technical Specs
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-[#2D3748] mb-1.5" htmlFor="name">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Dr. Jane Smith"
                        className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                      {errors.name && (
                        <p id="name-error" className="text-red-500 text-xs mt-1">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-[#2D3748] mb-1.5" htmlFor="email">
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@company.com"
                        className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email && (
                        <p id="email-error" className="text-red-500 text-xs mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Company */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-[#2D3748] mb-1.5" htmlFor="company">
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="e.g. Premier Foods International Ltd."
                      className={`${inputBase} ${errors.company ? inputError : inputNormal}`}
                    />
                    {errors.company && (
                      <p className="text-red-500 text-xs mt-1">{errors.company}</p>
                    )}
                  </div>

                  {/* Product Need */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-[#2D3748] mb-1.5" htmlFor="need">
                      Product / Formulation Need <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="need"
                      name="need"
                      rows={3}
                      value={form.need}
                      onChange={handleChange}
                      placeholder="e.g. We need a clean-label dough conditioner replacement for DATEM in our industrial sandwich bread line (30,000 loaves/day)."
                      className={`${inputBase} resize-none ${errors.need ? inputError : inputNormal}`}
                    />
                    {errors.need && (
                      <p className="text-red-500 text-xs mt-1">{errors.need}</p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    {/* Application */}
                    <div>
                      <label className="block text-xs font-semibold text-[#2D3748] mb-1.5" htmlFor="application">
                        Target Application <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="application"
                          name="application"
                          value={form.application}
                          onChange={handleChange}
                          className={`${inputBase} appearance-none pr-10 ${errors.application ? inputError : inputNormal}`}
                        >
                          <option value="">Select application...</option>
                          {applications.map((a) => (
                            <option key={a} value={a}>{a}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096] pointer-events-none" />
                      </div>
                      {errors.application && (
                        <p className="text-red-500 text-xs mt-1">{errors.application}</p>
                      )}
                    </div>

                    {/* Quantity */}
                    <div>
                      <label className="block text-xs font-semibold text-[#2D3748] mb-1.5" htmlFor="quantity">
                        Estimated Quantity <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="quantity"
                          name="quantity"
                          value={form.quantity}
                          onChange={handleChange}
                          className={`${inputBase} appearance-none pr-10 ${errors.quantity ? inputError : inputNormal}`}
                        >
                          <option value="">Select range...</option>
                          {quantities.map((q) => (
                            <option key={q} value={q}>{q}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096] pointer-events-none" />
                      </div>
                      {errors.quantity && (
                        <p className="text-red-500 text-xs mt-1">{errors.quantity}</p>
                      )}
                    </div>
                  </div>

                  {/* Sample Request Checkbox */}
                  <div className="mb-6">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div
                        onClick={() => setSampleRequest(!sampleRequest)}
                        role="checkbox"
                        aria-checked={sampleRequest}
                        tabIndex={0}
                        onKeyDown={(e) => e.key === " " && setSampleRequest(!sampleRequest)}
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all cursor-pointer ${
                          sampleRequest
                            ? "bg-[#0F382C] border-[#0F382C]"
                            : "border-gray-300 group-hover:border-[#0F382C]/50"
                        }`}
                      >
                        {sampleRequest && (
                          <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <span className="text-sm font-medium text-[#2D3748]">
                          Request Physical Sample Kit
                        </span>
                        <p className="text-xs text-[#718096] mt-0.5">
                          I would like to receive physical product samples for evaluation (Dispatched within 3–5 business days)
                        </p>
                      </div>
                    </label>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-[#0F382C] text-white font-semibold rounded-md hover:bg-[#1a5c45] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit B2B Inquiry
                      </>
                    )}
                  </button>

                  <p className="text-center text-[#718096] text-xs mt-4">
                    🔒 All information is treated as confidential and protected under NDA upon request.
                    No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
