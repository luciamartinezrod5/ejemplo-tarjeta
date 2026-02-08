import { useState, useEffect } from 'react';
import AnimateOnScroll from './AnimateOnScroll';

const targetDate = new Date('2026-03-23T21:30:00-03:00').getTime();

interface TimeLeft {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

const SaveTheDateSection = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ dias: 0, horas: 0, minutos: 0, segundos: 0 });

  useEffect(() => {
    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, targetDate - now);
      setTimeLeft({
        dias: Math.floor(diff / (1000 * 60 * 60 * 24)),
        horas: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutos: Math.floor((diff / (1000 * 60)) % 60),
        segundos: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const units: { label: string; value: number }[] = [
    { label: 'Días', value: timeLeft.dias },
    { label: 'Horas', value: timeLeft.horas },
    { label: 'Min', value: timeLeft.minutos },
    { label: 'Seg', value: timeLeft.segundos },
  ];

  return (
    <section className="section-gradient py-16 px-6 flex flex-col items-center gap-8 relative">
      <AnimateOnScroll className="text-center relative z-10">
        <h2 className="font-title text-3xl text-foreground">
          Save <span className="font-script text-4xl text-primary">the</span> Date
        </h2>
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.15} className="relative z-10">
        <p className="font-body text-sm text-muted-foreground tracking-wide">
          23 de marzo de 2026
        </p>
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.3} className="relative z-10">
        <div className="flex gap-3">
          {units.map((u, i) => (
            <div
              key={u.label}
              className="bg-card rounded-xl shadow-md w-[72px] py-4 flex flex-col items-center hover-glow"
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <span className="font-title text-2xl font-bold text-foreground leading-none">
                {String(u.value).padStart(2, '0')}
              </span>
              <span className="font-body text-[10px] text-muted-foreground mt-1 uppercase tracking-wider">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      </AnimateOnScroll>
    </section>
  );
};

export default SaveTheDateSection;
