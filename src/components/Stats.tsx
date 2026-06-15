import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 20, suffix: "+", label: "Years Experience" },
  { value: 80, suffix: "+", label: "Expert Barbers" },
  { value: 20, suffix: "K+", label: "Happy Customers" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="heading-display text-4xl md:text-5xl lg:text-6xl">
      {count}{suffix}
    </span>
  );
};

const Stats = () => (
  <section className="section-padding py-20 mt-16">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, duration: 0.6 }}
          className={`text-center py-8 ${i < stats.length - 1 ? "md:border-r border-border" : ""}`}
        >
          <Counter target={stat.value} suffix={stat.suffix} />
          <p className="font-body text-muted-foreground mt-2 text-sm tracking-wide uppercase">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Stats;
