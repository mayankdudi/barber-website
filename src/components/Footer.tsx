import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="section-padding py-16 border-t border-border">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
      <div className="md:col-span-1">
        <h3 className="font-heading text-2xl font-bold mb-4">
          Echo <span className="text-primary">✦</span> Barber
        </h3>
        <p className="font-body text-muted-foreground max-w-sm leading-relaxed text-sm mb-6">
          Where tradition meets modern style. Experience premium grooming crafted by master barbers.
        </p>
        <div className="flex gap-3">
          {[
            { icon: Instagram, label: "Instagram" },
            { icon: Facebook, label: "Facebook" },
            { icon: Twitter, label: "Twitter" },
          ].map(({ icon: Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
        <div className="flex flex-col gap-2">
          {[
            { label: "Home", path: "/" },
            { label: "Services", path: "/services" },
            { label: "Gallery", path: "/gallery" },
            { label: "About", path: "/about" },
            { label: "Contact", path: "/contact" },
          ].map((l) => (
            <Link key={l.path} to={l.path} className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-4">Opening Hours</h4>
        <div className="flex flex-col gap-2 font-body text-sm text-muted-foreground">
          <div className="flex justify-between gap-4">
            <span>Mon – Fri</span>
            <span className="text-foreground font-medium">9:00 – 20:00</span>
          </div>
          <div className="flex justify-between gap-4">
            <span>Saturday</span>
            <span className="text-foreground font-medium">9:00 – 18:00</span>
          </div>
          <div className="flex justify-between gap-4">
            <span>Sunday</span>
            <span className="text-foreground font-medium">10:00 – 16:00</span>
          </div>
        </div>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-4">Contact</h4>
        <div className="flex flex-col gap-2 font-body text-sm text-muted-foreground">
          <span>123 Barber Street, NYC</span>
          <span>+1 (555) 123-4567</span>
          <span>hello@echobarber.com</span>
        </div>
      </div>
    </div>
    <div className="border-t border-border mt-12 pt-8 text-center">
      <p className="font-body text-xs text-muted-foreground">
        © 2026 Echo Barber. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
