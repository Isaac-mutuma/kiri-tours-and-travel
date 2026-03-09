import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-24 bg-accent">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-accent-foreground mb-6">
            Start Your Adventure Today
          </h2>
          <p className="text-accent-foreground/80 text-lg max-w-xl mx-auto mb-10">
            Let us craft the perfect East African journey for you. Book now and create memories that last a lifetime.
          </p>
          <Button variant="hero" size="lg" className="text-base px-10 py-6">
            Book Your Tour
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
