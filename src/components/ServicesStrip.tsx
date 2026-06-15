import { motion } from "framer-motion";

const services = ["Barbering", "Spa & Massage", "Manicure & Pedicure", "Hair Coloring", "Beard Grooming", "Hot Towel Shave"];

const ServicesStrip = () => (
  <section className="py-16 overflow-hidden border-t border-b border-border">
    <motion.div
      className="flex gap-16 whitespace-nowrap"
      animate={{ x: ["0%", "-50%"] }}
      transition={{ duration: 20, ease: "linear", repeat: Infinity }}
    >
      {[...services, ...services].map((s, i) => (
        <span
          key={i}
          className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground/15 hover:text-primary transition-colors duration-500 cursor-default select-none flex items-center gap-8"
        >
          {s}
          <span className="text-primary/30 text-lg">✦</span>
        </span>
      ))}
    </motion.div>
  </section>
);

export default ServicesStrip;
