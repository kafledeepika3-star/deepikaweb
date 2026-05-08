import { Coffee, Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export function CafeFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center">
                <Coffee className="w-5 h-5 text-background" />
              </div>
              <span className="font-semibold text-lg">The Roasted Bean</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed max-w-sm">
              Since 2018, we&apos;ve been serving carefully sourced, expertly roasted coffee to our community. Every cup is a celebration of craft and connection.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>123 Barista Lane<br />Downtown, CA 90210</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <span>hello@roastedbean.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li className="flex justify-between">
                <span>Monday – Friday</span>
                <span>7am – 7pm</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>8am – 6pm</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>8am – 6pm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 text-center text-sm text-background/50">
          <p>&copy; {new Date().getFullYear()} The Roasted Bean. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
