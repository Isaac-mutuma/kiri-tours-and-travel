import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

import dianiBeach from "@/assets/diani-beach.jpg";
import maasaiMara from "@/assets/maasai-mara.jpg";
import wasiniIsland from "@/assets/wasini-island.jpg";
import zanzibar from "@/assets/zanzibar.jpg";
import mountKenya from "@/assets/mount-kenya.jpg";

const destinations = [
  { name: "Diani Beach", description: "Pristine white sands and turquoise waters on Kenya's south coast.", image: dianiBeach },
  { name: "Maasai Mara", description: "Witness the great migration and Africa's iconic Big Five.", image: maasaiMara },
  { name: "Wasini Island", description: "A hidden gem with coral gardens and dolphin encounters.", image: wasiniIsland },
  { name: "Zanzibar", description: "Spice island charm with stone town history and beach bliss.", image: zanzibar },
  { name: "Mount Kenya", description: "Trek Africa's second-highest peak through alpine wonderlands.", image: mountKenya },
];

const DestinationsSection = () => {
  return (
    <section id="destinations" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">Destinations</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3">
            Popular Destinations
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading font-semibold text-lg text-foreground mb-1">{dest.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{dest.description}</p>
                <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80 p-0 h-auto">
                  View Tour <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
