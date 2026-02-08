import { Gift, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import AnimateOnScroll from './AnimateOnScroll';

const aliases = [
  { name: 'Antonella', alias: 'antonella.xv.2026' },
  { name: 'Sofía', alias: 'sofia.xv.2026' },
];

const GiftsSection = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <section className="section-gradient py-16 px-6 flex flex-col items-center gap-8 relative">
      <AnimateOnScroll className="relative z-10">
        <h2 className="font-title text-2xl text-foreground text-center">Regalos</h2>
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.2} className="w-full max-w-sm relative z-10">
        <div className="bg-card rounded-2xl shadow-lg p-6 flex flex-col items-center gap-5 hover-glow">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Gift className="w-6 h-6 text-primary" />
          </div>

          <div className="bg-card rounded-xl border border-border p-4">
            <p className="font-body text-sm text-muted-foreground text-center leading-relaxed">
              Nuestro mayor regalo es que estés con nosotras en este día tan especial.
              <br />
              Si deseás hacernos otro presente, te dejamos nuestros alias para transferencias.
            </p>
          </div>

          <div className="w-full flex flex-col gap-3">
            {aliases.map((a, i) => (
              <AnimateOnScroll key={a.alias} delay={0.3 + i * 0.1}>
                <div className="bg-card-secondary rounded-xl p-4 flex items-center justify-between hover-glow">
                  <div>
                    <p className="font-body text-sm font-semibold text-foreground">{a.name}</p>
                    <p className="font-body text-xs text-muted-foreground">{a.alias}</p>
                  </div>
                  <button
                    onClick={() => handleCopy(a.alias, i)}
                    className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                  >
                    {copiedIndex === i ? (
                      <Check className="w-4 h-4 text-primary" />
                    ) : (
                      <Copy className="w-4 h-4 text-primary" />
                    )}
                  </button>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
};

export default GiftsSection;
