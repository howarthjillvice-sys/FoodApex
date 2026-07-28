import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CertificationStrip from "./components/CertificationStrip";
import Solutions from "./components/Solutions";
import ProductShowcase from "./components/ProductShowcase";
import StatsBar from "./components/StatsBar";
import OemProcess from "./components/OemProcess";
import LabCapability from "./components/LabCapability";
import Insights from "./components/Insights";
import ContactForm from "./components/ContactForm";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import CategoryLanding from "./pages/CategoryLanding";
import { bakeryPremix, cleanLabel, labRd, manufacturing } from "./assets";

/* New route pages */
import MeatSeafoodEnhancers from "./pages/MeatSeafoodEnhancers";
import BioEnzymes from "./pages/BioEnzymes";
import MeatYieldOptimization from "./pages/MeatYieldOptimization";
import BakeryPreservation from "./pages/BakeryPreservation";

const categoryPages = {
  foodBeverage: {
    kind: "solution" as const,
    eyebrow: "Unified solution hub",
    title: "Food & Beverage Solutions",
    description: "Market-driven food ingredient systems connecting application challenges with FoodApex enzyme, premix, retention, and natural preservation technologies for global manufacturers.",
    image: bakeryPremix,
    imageAlt: "FoodApex food and beverage solution applications with bakery premixes and natural ingredient systems",
    highlights: ["Application-first navigation for R&D teams", "Product-backed formulation options for procurement", "Clean-label, yield, stability, and cost-reduction support", "Technical documents, COA, and sample request workflow"],
    groups: [
      { heading: "Application Sectors", items: ["Bakery and pastry systems", "Culinary and dairy applications", "Beverage and liquid premixes", "Confectionery, bars, and snacks"] },
      { heading: "Value Drivers", items: ["Clean label solutions", "Health and wellness positioning", "Yield optimization and cost reduction", "Affordability and processing stability"] },
      { heading: "Material Offerings", items: ["Food-grade bio-enzymes", "Functional additives and retention agents", "Industrial bakery premixes and powders", "Fermented natural preservation ingredients"] },
    ],
    categoryCards: [
      {
        title: "Beverage",
        description: "Clarity, extraction yield, liquid premix stability, and natural flavor protection for beverage manufacturers.",
        href: "/solutions/food-beverage",
        image: "https://images.pexels.com/photos/9996448/pexels-photo-9996448.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        imageAlt: "Fresh citrus beverage with lime slices representing FoodApex beverage and liquid premix solutions",
      },
      {
        title: "Culinary & Dairy",
        description: "Texture, fermentation stability, and clean-label functionality for culinary sauces, dairy, and prepared foods.",
        href: "/solutions/food-beverage",
        image: "https://images.pexels.com/photos/6111932/pexels-photo-6111932.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        imageAlt: "Gourmet culinary dish on white plate representing FoodApex culinary and dairy application systems",
      },
      {
        title: "Bakery & Pastry",
        description: "Enzyme-powered volume, softness, shelf-life, and flour-quality adaptation for industrial bakery lines.",
        href: "/solutions/bakery",
        image: "https://images.pexels.com/photos/6701947/pexels-photo-6701947.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        imageAlt: "Fresh artisan breads and flour representing FoodApex bakery and pastry ingredient solutions",
      },
      {
        title: "Meat & Seafood",
        description: "Moisture retention, freeze-thaw stability, yield optimization, and texture control for seafood and prepared meats.",
        href: "/solutions/meat-seafood",
        image: "https://images.pexels.com/photos/8112429/pexels-photo-8112429.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        imageAlt: "Fresh fish fillet texture representing FoodApex meat and seafood yield optimization solutions",
      },
      {
        title: "Confectionery & Snacks",
        description: "Texture, freshness, and process stability for bars, chocolate systems, fillings, and snack applications.",
        href: "/solutions/food-beverage",
        image: "https://images.pexels.com/photos/15940399/pexels-photo-15940399.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        imageAlt: "Chocolate, nuts and confectionery textures representing FoodApex snack and bar ingredient solutions",
      },
      {
        title: "Clean Label Preservation",
        description: "Natural fermented preservation ingredients for lower spoilage risk and longer sensory shelf-life.",
        href: "/solutions/bakery-preservation",
        image: "https://images.pexels.com/photos/6694149/pexels-photo-6694149.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        imageAlt: "Natural dried herbs and botanical food ingredients representing FoodApex clean label preservation systems",
      },
    ],
  },
  bakerySolution: {
    kind: "solution" as const,
    eyebrow: "Application solution",
    title: "Bakery & Pastry Solutions",
    description: "Enzyme-led and clean-label systems engineered for industrial bread, cakes, steamed buns, and frozen bakery lines that need reliable volume, softness, and shelf-life performance.",
    image: bakeryPremix,
    imageAlt: "Professional bakery premix powders and commercial bread application for FoodApex bakery solutions",
    highlights: ["Volume and crumb optimization for commercial production", "Clean-label replacements for conventional dough systems", "Validated support for frozen and par-baked lines", "Export-ready specifications and COA support"],
    groups: [
      { heading: "Bread & Dough Systems", items: ["Amylase and xylanase combinations for volume and machinability", "Softness retention systems for sliced bread and rolls", "Freeze-thaw protection for frozen dough applications"] },
      { heading: "Cake & Specialty Bakery", items: ["Aeration support for sponge and high-ratio cakes", "Mochi and rice-based specialty premixes", "Steamed bun and dim sum conditioning systems"] },
      { heading: "Clean Label Preservation", items: ["Natural fermentation preservation strategies", "DATEM and SSL replacement pathways", "Shelf-life validation support for retailer-ready products"] },
    ],
  },
  meatSolution: {
    kind: "solution" as const,
    eyebrow: "Application solution",
    title: "Meat & Seafood Processing Solutions",
    description: "Yield-focused ingredient systems for seafood, poultry, and prepared meat processors seeking stronger moisture retention, controlled texture, freeze-thaw stability, and lower raw material loss.",
    image: manufacturing,
    imageAlt: "Food-grade industrial processing environment for FoodApex meat and seafood yield optimization solutions",
    highlights: ["Typical processed-yield improvement from 66% to 78%+", "Soaking, tumbling, and injection protocol guidance", "Species-specific support for Basa, Sea Bass, poultry, and surimi", "Freeze-thaw stability engineered for export supply chains"],
    groups: [
      { heading: "Seafood Yield Systems", items: ["Moisture retention for Pangasius, Basa, Sea Bass, and Tilapia", "Surimi gel strength and texture enhancement", "Freeze-thaw stabilization for IQF and frozen fillet lines"] },
      { heading: "Meat & Poultry Processing", items: ["Tenderization for poultry, skewers, and BBQ products", "Compound marinades for brine injection and tumbling", "Texture and yield support for pork, mutton, and beef"] },
      { heading: "Process Validation", items: ["Pilot protocol setup for your equipment", "Dosage and yield benchmarking", "Application data package for procurement approval"] },
    ],
  },
  animalSolution: {
    kind: "solution" as const,
    eyebrow: "Application solution",
    title: "Animal Nutrition & Health Solutions",
    description: "Bio-enzyme and probiotic programs developed for swine, poultry, ruminant, aquaculture, and companion animal nutrition applications with demanding pelleting and feed-performance conditions.",
    image: labRd,
    imageAlt: "FoodApex laboratory analysis supporting animal nutrition enzyme and feed additive solutions",
    highlights: ["High-temperature stable systems for feed pelleting", "Digestibility and feed conversion support", "Gut-health and probiotic integration options", "Technical guidance for feed mill trials"],
    groups: [
      { heading: "Swine & Poultry", items: ["EW200 high-temperature complex enzyme systems", "Xylanase, phytase, and protease combinations", "Feed conversion and nutrient-release support"] },
      { heading: "Aquaculture & Ruminant", items: ["Aquaculture feed digestibility programs", "Ruminant enzyme support for fiber utilization", "Species-specific enzyme blend development"] },
      { heading: "Gut Health", items: ["Bacillus and Lactobacillus probiotic options", "Mycotoxin degradation support", "Synbiotic approaches for resilience and performance"] },
    ],
  },
  grainBioMaterial: {
    kind: "solution" as const,
    eyebrow: "Process solution",
    title: "Grain & Biomaterial Processing",
    description: "Enzyme-powered processing support for grain treatment, starch conversion, plant extraction, fermentation substrates, and industrial biomaterial efficiency projects.",
    image: labRd,
    imageAlt: "FoodApex biotechnology laboratory supporting grain processing and biomaterial enzyme applications",
    highlights: ["Improved extraction yield and filtration efficiency", "Starch and flour treatment enzyme systems", "Process time, energy, and water optimization", "Custom enzyme blends for variable raw materials"],
    groups: [
      { heading: "Grain Treatment", items: ["Amylase and glucoamylase systems for starch conversion", "Xylanase and cellulase for fiber modification", "Consistent raw material performance support"] },
      { heading: "Extraction & Fermentation", items: ["Pectinase and protease support for plant extraction", "Fermentation substrate conditioning", "Improved filtration and liquid clarity"] },
      { heading: "Industrial Efficiency", items: ["Reduced process time and thermal load", "Lower water and energy intensity", "Pilot protocol setup for production validation"] },
    ],
  },
  foodEnzymes: {
    kind: "product" as const,
    eyebrow: "Ingredient catalog",
    title: "Food-Grade Bio-Enzymes",
    description: "A procurement-ready food enzyme portfolio covering baking, flour treatment, brewing, extraction, protein modification, and natural preservation applications.",
    image: labRd,
    imageAlt: "FoodApex scientists performing precise food enzyme testing in an advanced biotechnology laboratory",
    highlights: ["Food-grade enzyme systems with batch documentation", "Available as powder or liquid formats", "Application guidance for bakery, beverage, and protein processing", "HALAL, KOSHER, and ISO22000 documentation support"],
    groups: [
      { heading: "Baking & Flour Enzymes", items: ["Amylase and maltogenic amylase", "Xylanase and lipase systems", "Glucose oxidase for dough strength"] },
      { heading: "Brewing & Extraction Enzymes", items: ["Pectinase for juice yield and clarity", "Beta-glucanase for filtration support", "Protease systems for protein processing"] },
      { heading: "Texture & Functionality", items: ["Transglutaminase for protein cross-linking", "Lipase for crumb and dough performance", "Custom multi-enzyme blends"] },
    ],
  },
  meatAdditives: {
    kind: "product" as const,
    eyebrow: "Ingredient catalog",
    title: "Meat & Seafood Retention Agents",
    description: "Functional retention agents, tenderizers, freeze-thaw stabilizers, and compound marinades for commercial seafood and prepared meat operations.",
    image: manufacturing,
    imageAlt: "GMP food ingredient manufacturing for seafood retention agents and prepared meat processing additives",
    highlights: ["ApexMarine and ApexMeat series for commercial processing", "Compatible with soaking, tumbling, and injection equipment", "Controlled moisture retention and texture performance", "Documentation for global food manufacturing supply chains"],
    groups: [
      { heading: "Seafood Retention", items: ["8020A moisture retention for Basa, white fish, and Sea Bass", "6000S surimi gel strengthening system", "7050 freeze-thaw stabilization for frozen products"] },
      { heading: "Meat & Poultry", items: ["4005 poultry tenderization system", "NC-2 compound marinade base", "Protease systems for controlled texture development"] },
      { heading: "Processing Support", items: ["Species-specific dosage ranges", "Tumbling and injection guidance", "Yield, drip loss, and quality validation"] },
    ],
  },
  bakeryPremixes: {
    kind: "product" as const,
    eyebrow: "Ingredient catalog",
    title: "Bakery Premixes & Powders",
    description: "Commercial premixes, bread improvers, cake systems, and natural preservation ingredients for reliable, scalable industrial bakery production.",
    image: bakeryPremix,
    imageAlt: "Fine bakery premix powders and professional bread improver ingredients for commercial food manufacturing",
    highlights: ["Bread, cake, mochi, and steamed bun product systems", "Clean-label and natural preservation pathways", "Flexible OEM/ODM blend development", "Export-ready packaging and documentation"],
    groups: [
      { heading: "Bakery Premix Series", items: ["BB-400 bread improver complex", "CA-200 cake and sponge system", "MO-100 mochi specialty premix", "ST-300 steamed bun conditioner"] },
      { heading: "Functional Ingredients", items: ["Food emulsifiers and texturizers", "Natural shelf-life ingredients", "Antioxidant and freshness systems"] },
      { heading: "Custom Development", items: ["Formula adaptation to local flour quality", "Private-label premix projects", "Pilot batches for production verification"] },
    ],
  },
  feedEnzymes: {
    kind: "product" as const,
    eyebrow: "Ingredient catalog",
    title: "Animal Nutrition & Feed Enzymes",
    description: "High-temperature complex enzymes, probiotics, and targeted feed additives for feed manufacturers serving swine, poultry, ruminant, and aquaculture markets.",
    image: cleanLabel,
    imageAlt: "Natural bio-ingredient systems for high-performance animal nutrition and feed enzyme applications",
    highlights: ["EW200 series developed for high-temperature pelleting", "Multi-enzyme programs for swine and poultry feed", "Probiotic and mycotoxin degradation options", "Technical support for feed mill validation"],
    groups: [
      { heading: "Swine Feed Enzymes", items: ["EW200 high-temperature complex enzymes", "Phytase and carbohydrase systems", "Protease for nutrient utilization"] },
      { heading: "Poultry & Aquaculture", items: ["Poultry complex enzyme programs", "Xylanase and beta-glucanase blends", "Aquaculture digestibility support"] },
      { heading: "Probiotics & Mycotoxin Support", items: ["Bacillus probiotic systems", "Mycotoxin degradation technologies", "Integrated gut-health additive programs"] },
    ],
  },
};

/* ── Landing page (all sections) ── */
function HomePage() {
  return (
    <main>
      <Hero />
      <CertificationStrip />
      <Solutions />
      <ProductShowcase />
      <StatsBar />
      <OemProcess />
      <LabCapability />
      <Insights />
      <ContactForm />
      <FAQ />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Global: Header, Footer, BackToTop render on every route */}
      <Header />

      <Routes>
        {/* Home / landing */}
        <Route path="/" element={<HomePage />} />

        {/* Dual-path application routes: for R&D and pain-point discovery */}
        <Route path="/solutions/food-beverage" element={<CategoryLanding {...categoryPages.foodBeverage} />} />
        <Route path="/solutions/bakery" element={<CategoryLanding {...categoryPages.bakerySolution} />} />
        <Route path="/solutions/meat-seafood" element={<CategoryLanding {...categoryPages.meatSolution} />} />
        <Route path="/solutions/animal-nutrition" element={<CategoryLanding {...categoryPages.animalSolution} />} />
        <Route path="/solutions/grain-biomaterial-processing" element={<CategoryLanding {...categoryPages.grainBioMaterial} />} />

        {/* Ingredient routes: for procurement and material/SKU discovery */}
        <Route path="/products/food-enzymes" element={<CategoryLanding {...categoryPages.foodEnzymes} />} />
        <Route path="/products/meat-seafood-additives" element={<CategoryLanding {...categoryPages.meatAdditives} />} />
        <Route path="/products/bakery-premixes" element={<CategoryLanding {...categoryPages.bakeryPremixes} />} />
        <Route path="/products/animal-nutrition-enzymes" element={<CategoryLanding {...categoryPages.feedEnzymes} />} />

        {/* Existing routes retained as valid legacy destinations */}
        <Route path="/products/meat-seafood-enhancers" element={<MeatSeafoodEnhancers />} />
        <Route path="/products/bio-enzymes" element={<BioEnzymes />} />
        <Route path="/solutions/meat-yield-optimization" element={<MeatYieldOptimization />} />
        <Route path="/solutions/bakery-preservation" element={<BakeryPreservation />} />

        {/* Contact anchor on home - scrolls to contact section */}
        <Route path="/#contact" element={<HomePage />} />
      </Routes>

      <Footer />
      <BackToTop />
    </BrowserRouter>
  );
}
