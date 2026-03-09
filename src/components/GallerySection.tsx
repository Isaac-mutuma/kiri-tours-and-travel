import { motion } from "framer-motion";

import heroSafari from "@/assets/hero-safari.jpg";
import dianiBeach from "@/assets/diani-beach.jpg";
import maasaiMara from "@/assets/maasai-mara.jpg";
import mountKenya from "@/assets/mount-kenya.jpg";
import galleryCulture from "@/assets/gallery-culture.jpg";
import galleryBalloon from "@/assets/gallery-balloon.jpg";

const images = [
  { src: heroSafari, alt: "Safari sunset in Kenya" },
  { src: dianiBeach, alt: "Diani Beach paradise" },
  { src: maasaiMara, alt: "Lions in Maasai Mara" },
  { src: mountKenya, alt: "Mount Kenya peak" },
  { src: galleryCulture, alt: "Maasai cultural dance" },
  { src: galleryBalloon, alt: "Hot air balloon over savanna" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">Gallery</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3">
            Travel Moments
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative rounded-lg overflow-hidden aspect-[4/3] group"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
