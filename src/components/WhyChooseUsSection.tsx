import { motion } from "framer-motion";
import { Shield, DollarSign, Pen, Headphones } from "lucide-react";

const reasons = [
  { icon: Shield, title: "Experienced Local Guides", text: "Our guides know every trail, village, and hidden gem across East Africa." },
  { icon: DollarSign, title: "Affordable Packages", text: "Premium experiences at prices that respect your budget." },
  { icon: Pen, title: "Custom Travel Plans", text: "Every itinerary is tailored to your interests and schedule." },
  { icon: Headphones, title: "24/7 Support", text: "Round-the-clock assistance from departure to return." },
];

const WhyChooseUsSection = () => {
  return (
    <section className="py-24 bg-primary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-golden font-semibold text-sm uppercase tracking-widest">Why Us</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary-foreground mt-3">
            Why Choose Kiri Tours
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary-foreground/10 mx-auto flex items-center justify-center mb-4">
                <item.icon className="h-6 w-6 text-golden" />
              </div>
              <h3 className="font-heading font-semibold text-primary-foreground mb-2">{item.title}</h3>
              <p className="text-primary-foreground/70 text-sm">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
