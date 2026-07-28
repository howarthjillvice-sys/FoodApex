import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Send, X } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  const handleClose = () => {
    setSubmitted(false);
    setSubmitting(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Request samples and technical specifications">
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 cursor-default bg-[#0a2a20]/70 backdrop-blur-sm"
            aria-label="Close quote request modal"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative w-full max-w-xl overflow-hidden rounded-lg bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#0F382C]">B2B technical inquiry</p>
                <h2 className="mt-1 text-xl font-bold text-[#1A202C]">Request Samples &amp; Specs</h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-md p-2 text-[#718096] transition-colors hover:bg-[#E8EFE9] hover:text-[#0F382C]"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="px-6 py-12 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E8EFE9]">
                  <CheckCircle2 className="h-7 w-7 text-[#0F382C]" />
                </div>
                <h3 className="text-lg font-bold text-[#1A202C]">Your inquiry is received</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#718096]">
                  A FoodApex application specialist will respond within 24 business hours with relevant specifications, COA availability, and sample guidance.
                </p>
                <button type="button" onClick={handleClose} className="mt-6 rounded-md bg-[#0F382C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a5c45]">
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 px-6 py-6">
                <p className="text-sm leading-relaxed text-[#718096]">
                  Tell us what you are developing. We will match you with the appropriate ingredient team and technical documentation.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-semibold text-[#2D3748]">
                    Full name
                    <input required name="name" autoComplete="name" className="mt-1.5 w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[#0F382C] focus:ring-2 focus:ring-[#0F382C]/15" placeholder="Your name" />
                  </label>
                  <label className="block text-xs font-semibold text-[#2D3748]">
                    Work email
                    <input required type="email" name="email" autoComplete="email" className="mt-1.5 w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[#0F382C] focus:ring-2 focus:ring-[#0F382C]/15" placeholder="name@company.com" />
                  </label>
                </div>

                <label className="block text-xs font-semibold text-[#2D3748]">
                  Company name
                  <input required name="company" autoComplete="organization" className="mt-1.5 w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[#0F382C] focus:ring-2 focus:ring-[#0F382C]/15" placeholder="Your organization" />
                </label>

                <label className="block text-xs font-semibold text-[#2D3748]">
                  Product or application requirement
                  <textarea required name="requirement" rows={3} className="mt-1.5 w-full resize-none rounded-md border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[#0F382C] focus:ring-2 focus:ring-[#0F382C]/15" placeholder="For example: bakery enzyme sample for industrial sliced bread, 20 MT/month." />
                </label>

                <button type="submit" disabled={submitting} className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0F382C] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1a5c45] disabled:cursor-wait disabled:opacity-75">
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {submitting ? "Sending Inquiry..." : "Request Sample & Technical Specs"}
                </button>
                <p className="text-center text-[0.6875rem] text-[#718096]">Your formulation details are handled as confidential B2B information.</p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}