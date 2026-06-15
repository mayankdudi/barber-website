import { motion } from "framer-motion";
import { Shield, Gem, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import heroImg1 from "@/assets/barber-hero-1.jpg";
import heroImg2 from "@/assets/barber-hero-2.jpg";
import heroImg3 from "@/assets/barber-hero-3.jpg";
import heroImg4 from "@/assets/barber-hero-4.jpg";

const team = [
  { name: "Marcus Rivera", role: "Master Barber & Founder", image: heroImg1 },
  { name: "James Mitchell", role: "Senior Stylist", image: heroImg3 },
  { name: "Andre Williams", role: "Beard Specialist", image: heroImg2 },
  { name: "Kai Nakamura", role: "Color Expert", image: heroImg4 },
];

const values = [
  { icon: Shield, title: "Quality First", desc: "We never compromise on the quality of our craft or the products we use." },
  { icon: Gem, title: "Premium Experience", desc: "Every detail is curated to make your visit feel exceptional." },
  { icon: Users, title: "Community", desc: "We've built more than a shop — we've built a community of gentlemen." },
];

const About = () => (
  <PageTransition>
    <Navbar />
    <main className="pt-28 pb-20 section-padding">
      {/* Hero */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="heading-display text-5xl md:text-6xl mb-4"
      >
        About Us
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-body text-muted-foreground max-w-2xl mb-8 leading-relaxed"
      >
        Founded in 2004, Echo Barber has been the cornerstone of premium men's grooming. Our philosophy is simple — every gentleman deserves to look and feel exceptional.
      </motion.p>

      {/* Story section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden aspect-[4/3]"
        >
          <img src={heroImg1} alt="Echo Barber interior" className="w-full h-full object-cover" width={640} height={480} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center"
        >
          <p className="text-sm font-body font-medium tracking-widest uppercase text-muted-foreground mb-4">Our Story</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Two Decades of Craft</h2>
          <p className="font-body text-muted-foreground leading-relaxed mb-4">
            What started as a single chair in a small Brooklyn storefront has grown into one of New York's most respected grooming destinations. Our founder Marcus Rivera believed that a great haircut could change how a man carries himself through the world.
          </p>
          <p className="font-body text-muted-foreground leading-relaxed">
            Today, with over 80 expert barbers across our locations, we continue that mission — blending timeless barbering traditions with contemporary style, one client at a time.
          </p>
        </motion.div>
      </div>

      {/* Values */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-24"
      >
        <p className="text-sm font-body font-medium tracking-widest uppercase text-muted-foreground mb-4">Our Values</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">What Drives Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl border border-border/50 bg-card"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                <v.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-2">{v.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Team */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <p className="text-sm font-body font-medium tracking-widest uppercase text-muted-foreground mb-4">The Team</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">Meet Our Barbers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="rounded-2xl overflow-hidden mb-4 aspect-[3/4]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  width={640}
                  height={800}
                />
              </div>
              <h3 className="font-heading text-xl font-semibold">{member.name}</h3>
              <p className="font-body text-sm text-muted-foreground">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </main>
    <Footer />
  </PageTransition>
);

export default About;
