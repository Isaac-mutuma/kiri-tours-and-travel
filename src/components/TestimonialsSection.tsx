import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  { name: "Sarah M.", location: "London, UK", text: "Our Maasai Mara safari with Kiri Tours was the trip of a lifetime. The guides were incredibly knowledgeable and we saw all the Big Five!", rating: 5 },
  { name: "James K.", location: "New York, USA", text: "Zanzibar was absolutely magical. Kiri arranged everything perfectly — from the spice tour to the sunset dhow cruise. Unforgettable!", rating: 5 },
  { name: "Amina R.", location: "Nairobi, Kenya", text: "As a local, I was blown away by the Wasini Island trip. The dolphin watching and snorkeling were world-class. Highly recommend!", rating: 5 },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">Testimonials</span>
        <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-12">
          What Travelers Say
        </h2>

        <div className="relative min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-golden text-golden" />
                ))}
              </div>
              <p className="text-lg text-foreground italic mb-6 leading-relaxed">"{t.text}"</p>
              <p className="font-heading font-semibold text-foreground">{t.name}</p>
              <p className="text-muted-foreground text-sm">{t.location}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button onClick={prev} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors">
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>
          <button onClick={next} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors">
            <ChevronRight className="h-5 w-5 text-foreground" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
