import { MapPin } from 'lucide-react';
import AnimateOnScroll from './AnimateOnScroll';

const LocationSection = () => {
  return (
    <section className="section-gradient py-16 px-6 flex flex-col items-center gap-8 relative">
      <AnimateOnScroll className="relative z-10">
        <h2 className="font-title text-2xl text-foreground text-center">Ubicación</h2>
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.2} className="w-full max-w-sm relative z-10">
        <div className="bg-card rounded-2xl shadow-lg overflow-hidden hover-glow">
          <div className="p-6 flex flex-col items-center gap-3 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <p className="font-title text-base font-bold text-foreground">
              La Cayetana – Espacio Martina
            </p>
            <p className="font-body text-sm text-muted-foreground">
              Río Negro 4000, Córdoba
            </p>
          </div>

          <div className="w-full h-48">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.5!2d-64.18!3d-31.42!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI1JzEyLjAiUyA2NMKwMTAnNDguMCJX!5e0!3m2!1ses!2sar!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación del evento"
            />
          </div>

          <div className="p-4 flex justify-center">
            <a
              href="https://www.google.com/maps/search/Rio+Negro+4000+Cordoba+Argentina"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground font-body text-sm px-6 py-2.5 rounded-full hover:bg-primary/90 transition-colors shadow-md"
            >
              Cómo llegar
            </a>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
};

export default LocationSection;
