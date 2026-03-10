import { Plane, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Logo */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Plane className="h-5 w-5 text-accent" />
              <span className="font-heading font-bold text-lg text-background">
                Kiri Tours
              </span>
            </div>
            <p className="text-background/60 text-sm leading-relaxed">
              Creating unforgettable travel experiences across East Africa since 2015.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4 text-sm">Quick Links</h4>
            <div className="space-y-2">
              {["Home", "About", "Destinations", "Packages", "Gallery"].map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="block text-background/60 text-sm hover:text-accent transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4 text-sm">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-background/60 text-sm">
                <Mail className="h-4 w-4 text-accent" /> info@kiritours.co.ke
              </div>
              <div className="flex items-center gap-2 text-background/60 text-sm">
                <Phone className="h-4 w-4 text-accent" /> +254 707 760 345
              </div>
              <div className="flex items-center gap-2 text-background/60 text-sm">
                <MapPin className="h-4 w-4 text-accent" /> Nairobi, Kenya
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4 text-sm">Newsletter</h4>
            <p className="text-background/60 text-sm mb-3">Get travel tips and deals in your inbox.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-background/10 border border-background/20 rounded-l-lg px-3 py-2 text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-accent"
              />
              <button type="submit" className="bg-accent text-accent-foreground px-4 py-2 rounded-r-lg text-sm font-medium hover:bg-accent/90 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 text-center text-background/40 text-sm">
          © {new Date().getFullYear()} Kiri Tours & Travel. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
