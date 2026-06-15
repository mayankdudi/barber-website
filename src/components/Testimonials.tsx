import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "David Chen",
    role: "Regular Client",
    text: "Echo Barber transformed my grooming routine. The attention to detail is unmatched — every visit feels like a premium experience.",
    rating: 5,
  },
  {
    name: "Michael Torres",
    role: "5-Year Client",
    text: "I've been coming here for five years and the consistency is remarkable. Marcus always knows exactly what I need before I say a word.",
    rating: 5,
  },
  {
    name: "James Wright",
    role: "New Client",
    text: "Found this place on a friend's recommendation and I'm never going anywhere else. The hot towel shave alone is worth the visit.",
    rating: 5,
  },
  {
    name: "Robert Kim",
    role: "Monthly Regular",
    text: "The ambiance, the skill, the service — everything here screams quality. It's not just a haircut, it's an experience.",
    rating: 5,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((i) => (i + 1) % testimonials.length);
  const prev = () => setCurrent((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding py-24 bg-card">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-body font-medium tracking-widest uppercase text-muted-foreground mb-4">
            Testimonials
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="relative">
          <Quote size={48} className="text-primary/10 absolute -top-4 left-0" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="text-center px-8 md:px-16"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 italic">
                "{testimonials[current].text}"
              </p>

              <h4 className="font-heading text-xl font-semibold">
                {testimonials[current].name}
              </h4>
              <p className="font-body text-sm text-muted-foreground">
                {testimonials[current].role}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-foreground hover:text-background transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current ? "bg-primary w-6" : "bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-foreground hover:text-background transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
