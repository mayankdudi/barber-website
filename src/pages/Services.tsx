import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import heroImg1 from "@/assets/barber-hero-1.jpg";
import heroImg2 from "@/assets/barber-hero-2.jpg";
import heroImg3 from "@/assets/barber-hero-3.jpg";
import heroImg4 from "@/assets/barber-hero-4.jpg";

const services = [
  { title: "Classic Haircut", price: "$35", desc: "Precision cut with consultation, shampoo, and style.", image: heroImg1 },
  { title: "Beard Sculpting", price: "$25", desc: "Expert shaping and grooming for the perfect beard.", image: heroImg2 },
  { title: "Hot Towel Shave", price: "$40", desc: "Luxurious straight razor shave with hot towel treatment.", image: heroImg4 },
  { title: "Hair Coloring", price: "$60", desc: "Professional coloring to refresh or transform your look.", image: heroImg3 },
  { title: "Spa & Massage", price: "$55", desc: "Relaxing scalp and shoulder massage experience.", image: heroImg4 },
  { title: "Manicure & Pedicure", price: "$45", desc: "Premium nail care for the modern gentleman.", image: heroImg2 },
];

const Services = () => (
  <PageTransition>
    <Navbar />
    <main className="pt-28 pb-20 section-padding">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="heading-display text-5xl md:text-6xl mb-4"
      >
        Our Services
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-body text-muted-foreground max-w-lg mb-16"
      >
        Crafted experiences for the modern gentleman. Every service delivered with precision and care.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)" }}
            className="bg-card rounded-2xl overflow-hidden group cursor-pointer border border-border/50"
          >
            <div className="h-52 overflow-hidden">
              <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" width={640} height={800} />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-heading text-xl font-semibold">{s.title}</h3>
                <span className="text-primary font-heading font-bold text-lg">{s.price}</span>
              </div>
              <p className="font-body text-sm text-muted-foreground">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
    <Footer />
  </PageTransition>
);

export default Services;
