import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Plane, Sun } from "lucide-react";
import heroImage from "@/assets/hero-safari.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="African safari landscape at golden hour" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/50" />
      </div>

      {/* Decorative elements */}
      <Sun className="absolute top-24 right-12 h-16 w-16 text-golden opacity-30 hidden lg:block" />
      
      {/* Curved travel path SVG */}
      <svg className="absolute bottom-0 left-0 w-full h-24 opacity-20" viewBox="0 0 1440 96" fill="none">
        <path d="M0 96L60 80C120 64 240 32 360 21.3C480 11 600 21 720 37.3C840 53 960 75 1080 74.7C1200 75 1320 53 1380 42.7L1440 32V96H0Z" fill="hsl(var(--primary))" />
      </svg>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
            <Plane className="h-4 w-4 text-golden" />
            <span className="text-sm font-medium text-primary-foreground/90">East Africa's Premier Travel Experience</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl text-primary-foreground leading-tight mb-6 max-w-4xl mx-auto">
            Explore East Africa with{" "}
            <span className="text-golden">Kiri Tours & Travel</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 font-body">
            Discover unforgettable safaris, beaches, and cultural adventures across Kenya, Tanzania, and beyond.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="accent" size="lg" className="text-base px-8 py-6">
              Explore Tours
            </Button>
            <Button variant="heroOutline" size="lg" className="text-base px-8 py-6">
              Plan Your Trip
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
