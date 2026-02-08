import { Calendar, Clock, Sparkles, Crown } from 'lucide-react';
import AnimateOnScroll from './AnimateOnScroll';

const details = [
  { icon: Calendar, label: 'Sábado 23 de marzo' },
  { icon: Clock, label: '21:30 hs a 5:00 hs' },
  { icon: Crown, label: 'Elegante' },
];

const EventDetailsSection = () => {
  return (
    <section className="section-gradient py-16 px-6 flex flex-col items-center gap-8 relative">
      <AnimateOnScroll className="flex items-center gap-3 relative z-10">
        <Sparkles className="w-4 h-4 text-primary animate-sparkle" />
        <h2 className="font-title text-2xl text-foreground">
          Detalles <span className="font-script text-3xl text-primary">del</span> evento
        </h2>
        <Sparkles className="w-4 h-4 text-primary animate-sparkle" />
      </AnimateOnScroll>

      <div className="w-full max-w-sm flex flex-col gap-4 relative z-10">
        {details.map((d, i) => (
          <AnimateOnScroll key={d.label} delay={0.15 * (i + 1)}>
            <div className="bg-card rounded-xl shadow-md p-5 flex flex-col items-center gap-2 hover-glow text-center">
              <d.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              <p className="font-body text-sm font-medium text-foreground">{d.label}</p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
};

export default EventDetailsSection;
