import { motion } from "framer-motion";
import { Compass, Heart, MapPin } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-6">
              Your Gateway to East Africa
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-12">
              Kiri Tours & Travel creates memorable travel experiences across East Africa. From wildlife safaris to coastal getaways, we design journeys that connect travelers with nature, culture, and adventure.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Compass, title: "Expert Guided", text: "Local guides with deep knowledge of the land" },
              { icon: Heart, title: "Curated Journeys", text: "Handcrafted itineraries for every traveler" },
              { icon: MapPin, title: "Authentic Experiences", text: "Connect with real culture and nature" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex flex-col items-center p-6"
              >
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
