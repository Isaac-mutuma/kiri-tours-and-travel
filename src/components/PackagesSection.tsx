import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Binoculars, Umbrella, Users, Mountain } from "lucide-react";

const packages = [
  { icon: Binoculars, title: "Safari Tours", description: "Explore Kenya's world-renowned national parks and reserves.", price: "From $850", duration: "3-7 Days" },
  { icon: Umbrella, title: "Beach Holidays", description: "Relax on the stunning beaches of the East African coast.", price: "From $600", duration: "4-10 Days" },
  { icon: Users, title: "Cultural Tours", description: "Immerse yourself in vibrant Maasai and Swahili traditions.", price: "From $450", duration: "2-5 Days" },
  { icon: Mountain, title: "Adventure Tours", description: "Climb mountains, raft rivers, and explore the wild.", price: "From $700", duration: "3-8 Days" },
];

const PackagesSection = () => {
  return (
    <section id="packages" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">Packages</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3">
            Tour Packages
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-secondary mx-auto flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                <pkg.icon className="h-7 w-7 text-primary group-hover:text-accent transition-colors" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{pkg.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{pkg.description}</p>
              <p className="text-xs text-muted-foreground mb-1">{pkg.duration}</p>
              <p className="font-heading font-bold text-xl text-accent mb-5">{pkg.price}</p>
              <Button variant="default" size="sm" className="w-full">
                Book Now
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
