import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CTABanner = () => (
  <section className="section-padding py-24">
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-foreground text-background rounded-3xl p-12 md:p-20 text-center relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-[200px] font-heading font-bold leading-none select-none">✦</div>
        <div className="absolute bottom-10 right-10 text-[150px] font-heading font-bold leading-none select-none">✦</div>
      </div>

      <div className="relative z-10">
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          Ready For Your <br />
          <span className="text-script text-primary text-5xl md:text-6xl">Best Look?</span>
        </h2>
        <p className="font-body text-background/60 max-w-md mx-auto mb-10 leading-relaxed">
          Book your appointment today and experience the Echo Barber difference. Walk in confident, walk out exceptional.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="bg-primary text-primary-foreground px-10 py-4 rounded-full font-body font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
          >
            Book Appointment
          </Link>
          <Link
            to="/services"
            className="border border-background/20 text-background px-10 py-4 rounded-full font-body font-medium text-sm tracking-wide uppercase transition-all duration-300 hover:bg-background hover:text-foreground"
          >
            View Services
          </Link>
        </div>
      </div>
    </motion.div>
  </section>
);

export default CTABanner;
