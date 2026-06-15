import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import heroImg1 from "@/assets/barber-hero-1.jpg";
import heroImg2 from "@/assets/barber-hero-2.jpg";
import heroImg3 from "@/assets/barber-hero-3.jpg";
import heroImg4 from "@/assets/barber-hero-4.jpg";

const galleryImages = [heroImg1, heroImg2, heroImg3, heroImg4, heroImg1, heroImg3, heroImg2, heroImg4];

const Gallery = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <PageTransition>
      <Navbar />
      <main className="pt-28 pb-20 section-padding">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="heading-display text-5xl md:text-6xl mb-4"
        >
          Gallery
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-body text-muted-foreground max-w-lg mb-16"
        >
          A showcase of our craft. Every cut tells a story.
        </motion.p>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="break-inside-avoid cursor-pointer rounded-xl overflow-hidden group"
              onClick={() => setSelected(img)}
            >
              <img
                src={img}
                alt={`Gallery ${i + 1}`}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
                width={640}
                height={800}
              />
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-6"
              onClick={() => setSelected(null)}
            >
              <button className="absolute top-6 right-6 text-background" onClick={() => setSelected(null)}>
                <X size={28} />
              </button>
              <motion.img
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                src={selected}
                alt="Gallery zoom"
                className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </PageTransition>
  );
};

export default Gallery;
