import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const Contact = () => (
  <PageTransition>
    <Navbar />
    <main className="pt-28 pb-20 section-padding">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="heading-display text-5xl md:text-6xl mb-4"
      >
        Get In Touch
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-body text-muted-foreground max-w-lg mb-16"
      >
        Book your appointment or reach out with any questions. We'd love to hear from you.
      </motion.p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Form */}
        <motion.form
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { label: "Name", type: "text", placeholder: "Your full name" },
              { label: "Phone", type: "tel", placeholder: "+1 (555) 000-0000" },
            ].map((field) => (
              <div key={field.label}>
                <label className="font-body text-sm font-medium mb-2 block">{field.label}</label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  className="w-full bg-secondary/50 border border-border rounded-xl px-5 py-3.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
            ))}
          </div>
          <div>
            <label className="font-body text-sm font-medium mb-2 block">Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full bg-secondary/50 border border-border rounded-xl px-5 py-3.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
            />
          </div>
          <div>
            <label className="font-body text-sm font-medium mb-2 block">Service</label>
            <select className="w-full bg-secondary/50 border border-border rounded-xl px-5 py-3.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-muted-foreground">
              <option>Select a service</option>
              <option>Classic Haircut</option>
              <option>Beard Sculpting</option>
              <option>Hot Towel Shave</option>
              <option>Hair Coloring</option>
              <option>Spa & Massage</option>
              <option>Manicure & Pedicure</option>
            </select>
          </div>
          <div>
            <label className="font-body text-sm font-medium mb-2 block">Message</label>
            <textarea
              rows={4}
              placeholder="Tell us what you need..."
              className="w-full bg-secondary/50 border border-border rounded-xl px-5 py-3.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
            />
          </div>
          <button type="submit" className="btn-primary">Send Message</button>
        </motion.form>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-8"
        >
          {[
            { icon: MapPin, label: "Visit Us", value: "123 Barber Street, New York, NY 10001" },
            { icon: Phone, label: "Call Us", value: "+1 (555) 123-4567" },
            { icon: Mail, label: "Email Us", value: "hello@echobarber.com" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="font-heading font-semibold mb-1">{label}</h4>
                <p className="font-body text-sm text-muted-foreground">{value}</p>
              </div>
            </div>
          ))}

          {/* Opening Hours */}
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Clock size={20} className="text-primary" />
            </div>
            <div>
              <h4 className="font-heading font-semibold mb-2">Opening Hours</h4>
              <div className="font-body text-sm text-muted-foreground space-y-1">
                <p>Mon – Fri: <span className="text-foreground">9:00 – 20:00</span></p>
                <p>Saturday: <span className="text-foreground">9:00 – 18:00</span></p>
                <p>Sunday: <span className="text-foreground">10:00 – 16:00</span></p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden h-64 bg-muted mt-4">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215!2d-73.987!3d40.748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzUyLjgiTiA3M8KwNTknMTMuMiJX!5e0!3m2!1sen!2sus!4v1"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              title="Map"
            />
          </div>
        </motion.div>
      </div>
    </main>
    <Footer />
  </PageTransition>
);

export default Contact;
