import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroImg1 from "@/assets/barber-hero-1.jpg";
import heroImg2 from "@/assets/barber-hero-2.jpg";
import heroImg3 from "@/assets/barber-hero-3.jpg";
import heroImg4 from "@/assets/barber-hero-4.jpg";

const images = [heroImg1, heroImg2, heroImg3, heroImg4];
const rotations = [-6, 3, -2, 5];
const offsets = [0, 30, 60, 20];

const Hero = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setTilt({ x: -y, y: x });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const nextSlide = () => setActiveIdx((i) => (i + 1) % images.length);
  const prevSlide = () => setActiveIdx((i) => (i - 1 + images.length) % images.length);

  return (
    <section ref={containerRef} className="min-h-screen pt-20 section-padding overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0 min-h-[calc(100vh-5rem)]">
        {/* Left */}
        <div className="flex-1 flex flex-col justify-center py-12 lg:py-0 lg:pr-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm font-body font-medium tracking-widest uppercase text-muted-foreground mb-6"
          >
            Premium Grooming Experience
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="heading-display mb-2"
          >
            Find The Best
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="heading-display"
          >
            Barber Shop
          </motion.h1>

          <motion.span
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-script text-4xl md:text-5xl text-primary -mt-3 ml-4 block"
          >
            For you
          </motion.span>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="font-body text-muted-foreground max-w-md mt-6 leading-relaxed"
          >
            Experience the art of grooming at its finest. Our master barbers combine traditional techniques with modern style to deliver your perfect look.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap gap-4 mt-10"
          >
            <Link to="/contact" className="btn-primary">Book Now</Link>
            <button className="btn-secondary flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Play size={14} className="text-primary ml-0.5" />
              </span>
              Watch Video
            </button>
          </motion.div>
        </div>

        {/* Right - Stacked Image Cards */}
        <motion.div
          style={{ y: parallaxY }}
          className="flex-1 relative flex items-center justify-center min-h-[400px] lg:min-h-[550px]"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {images.map((src, i) => {
            const isActive = i === activeIdx;
            const stackOrder = (i - activeIdx + images.length) % images.length;
            return (
              <motion.div
                key={i}
                animate={{
                  rotateZ: rotations[i] + (isActive ? 0 : rotations[i] * 0.5),
                  rotateX: isActive ? tilt.x : 0,
                  rotateY: isActive ? tilt.y : 0,
                  scale: isActive ? 1 : 0.9 - stackOrder * 0.04,
                  x: offsets[stackOrder] || 0,
                  y: isActive ? 0 : stackOrder * 15,
                  zIndex: images.length - stackOrder,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className="absolute w-56 md:w-64 lg:w-72 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl"
                style={{ perspective: 1000, zIndex: images.length - stackOrder }}
              >
                <img
                  src={src}
                  alt={`Barber style ${i + 1}`}
                  className="w-full h-full object-cover"
                  width={640}
                  height={800}
                  loading={i === 0 ? undefined : "lazy"}
                />
                {isActive && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur-sm text-foreground text-xs font-body font-medium px-5 py-2 rounded-full shadow-lg"
                  >
                    Show More
                  </motion.button>
                )}
              </motion.div>
            );
          })}

          {/* Slider controls */}
          <div className="absolute -bottom-16 flex items-center gap-4">
            <button onClick={prevSlide} className="w-10 h-10 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/60 hover:bg-foreground hover:text-background transition-all">
              ←
            </button>
            <span className="font-body text-sm text-muted-foreground">
              {String(activeIdx + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
            <button onClick={nextSlide} className="w-10 h-10 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/60 hover:bg-foreground hover:text-background transition-all">
              →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
