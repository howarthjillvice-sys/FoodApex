import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Globe, ShieldCheck, Clock, Award, Pause, Play } from "lucide-react";
import { heroBg } from "../assets";

const HERO_VIDEO =
  "https://videos.pexels.com/video-files/31801703/13548704_3840_2160_24fps.mp4";

const trustStats = [
  { icon: Globe, value: "50+", label: "Export Countries" },
  { icon: ShieldCheck, value: "100%", label: "Traceable Quality" },
  { icon: Clock, value: "24h", label: "Technical Response" },
  { icon: Award, value: "15+ Yrs", label: "OEM Expertise" },
];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const constrainedNetwork =
      connection?.saveData || connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g";

    if (reducedMotion || constrainedNetwork) return;

    const timer = window.setTimeout(() => setVideoEnabled(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleVideo = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      await video.play();
    } else {
      video.pause();
    }
  };

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="FoodApex Bio - Premium Food Additives & Custom Premix Solutions for Global B2B Food Manufacturers"
    >
      {/* The optimized poster paints first; video is attached after initial rendering. */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Premium food-grade enzyme powders and natural botanical extracts in professional food laboratory setting - FoodApex Bio B2B food ingredients"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        {videoEnabled && (
          <motion.video
            ref={videoRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 h-full w-full object-cover [filter:saturate(1.22)_contrast(1.08)_brightness(1.06)]"
            poster={heroBg}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Seafood processing with white protective gloves handling fresh fish fillets, expressing Apex 8020A moisture retention treatment, hygienic processing, and premium sea bass quality preservation"
            onPlay={() => setVideoPlaying(true)}
            onPause={() => setVideoPlaying(false)}
            onError={() => setVideoEnabled(false)}
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </motion.video>
        )}
      </div>

      {/* Decorative geometry */}
      <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-white/30 rounded-full hidden lg:block" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10 pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-8 shadow-[0_0.25rem_1rem_rgba(0,0,0,0.18)]"
          >
            <span className="w-2 h-2 bg-[#2D9B6F] rounded-full animate-pulse" />
            <span className="text-white/90 text-xs font-semibold tracking-widest uppercase">
              ISO22000 & HALAL Certified | Global B2B OEM/ODM Partner
            </span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.12] tracking-tight mb-6 [text-shadow:0_0.1875rem_1.125rem_rgba(0,0,0,0.28)]"
          >
            Innovative Food Ingredients &{" "}
            <span className="text-[#52D49B]">Custom Biocatalytic Solutions</span>{" "}
            for Global Manufacturers.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/90 text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl [text-shadow:0_0.125rem_0.875rem_rgba(0,0,0,0.22)]"
          >
            Empowering international food brands with advanced bio-enzymes,
            precision meat/seafood retention agents, and industrial-grade bakery
            premixes backed by 100,000+ sqm GMP manufacturing.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#0F382C] hover:bg-[#1a5c45] text-white font-semibold rounded-md transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Get Custom Formulation Quote
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/solutions/food-beverage"
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 text-white font-semibold rounded-md transition-all duration-200"
            >
              Explore Our Solutions Hub
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Trust Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 max-w-3xl"
          >
            {trustStats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#52D49B]" />
                </div>
                <div>
                  <div className="text-white font-bold text-xl leading-tight">{value}</div>
                  <div className="text-white/60 text-xs font-medium">{label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {videoEnabled && (
        <button
          type="button"
          onClick={toggleVideo}
          className="absolute bottom-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-[#0F382C]/70 text-white transition-colors hover:bg-[#0F382C]"
          aria-label={videoPlaying ? "Pause hero video" : "Play hero video"}
        >
          {videoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      )}
    </section>
  );
}
