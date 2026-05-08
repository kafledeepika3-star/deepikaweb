import { MapPin, Clock } from "lucide-react";

export function CafeHero() {
  return (
    <section className="relative bg-primary/5 border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            Est. 2018
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
            Crafted with Care, Served with Love
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-lg">
            From our beans to your cup, every sip tells a story of passion and dedication to quality.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              <span>123 Barista Lane, Downtown</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" />
              <span>Mon–Fri 7am–7pm · Sat–Sun 8am–6pm</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
