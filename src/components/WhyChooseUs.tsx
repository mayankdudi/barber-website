import { motion } from "framer-motion";
import { Award, Clock, Scissors, Heart } from "lucide-react";

const features = [
  {
    icon: Scissors,
    title: "Master Craftsmen",
    desc: "Our barbers train for years mastering both classic and contemporary techniques.",
  },
  {
    icon: Award,
    title: "Premium Products",
    desc: "We use only the finest grooming products from trusted luxury brands.",
  },
  {
    icon: Clock,
    title: "Your Time Matters",
    desc: "Efficient scheduling ensures you're in and out without compromising quality.",
  },
  {
    icon: Heart,
    title: "Personal Touch",
    desc: "Every service is tailored to your unique style and preferences.",
  },
];

const WhyChooseUs = () => (
  <section className="section-padding py-24">
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-sm font-body font-medium tracking-widest uppercase text-muted-foreground mb-4">
          Why Echo Barber
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
          Crafted For Excellence
        </h2>
        <p className="font-body text-muted-foreground max-w-lg mx-auto">
          More than a barbershop — a destination where craftsmanship meets comfort.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="text-center p-8 rounded-2xl border border-border/50 bg-card hover:shadow-xl transition-shadow duration-500 cursor-default"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <f.icon size={24} className="text-primary" />
            </div>
            <h3 className="font-heading text-lg font-semibold mb-2">{f.title}</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
