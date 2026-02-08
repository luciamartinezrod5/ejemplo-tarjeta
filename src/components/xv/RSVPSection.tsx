import { CheckCircle, Sparkles } from 'lucide-react';
import { useState } from 'react';
import AnimateOnScroll from './AnimateOnScroll';

const restrictions = ['Celíaco', 'Vegetariano', 'Vegano', 'Diabético', 'Hipertenso', 'Otro'];

const RSVPSection = () => {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'no' | null>(null);
  const [selectedRestrictions, setSelectedRestrictions] = useState<string[]>([]);
  const [otherText, setOtherText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleRestriction = (r: string) => {
    setSelectedRestrictions((prev) =>
      prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]
    );
  };

  const handleSubmit = () => {
    if (name.trim() && attendance) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <section className="section-gradient py-16 px-6 flex flex-col items-center gap-6 relative">
        <div className="animate-success flex flex-col items-center gap-4 relative z-10">
          <Sparkles className="w-8 h-8 text-primary animate-sparkle" />
          <p className="font-body text-sm text-muted-foreground text-center">
            ¡Gracias por confirmar, {name}!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="section-gradient py-16 px-6 flex flex-col items-center gap-8 relative">
      <AnimateOnScroll className="flex items-center gap-2 relative z-10">
        <CheckCircle className="w-5 h-5 text-primary" />
        <h2 className="font-title text-2xl text-foreground">Confirmar asistencia</h2>
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.2} className="w-full max-w-sm relative z-10">
        <div className="bg-card rounded-2xl shadow-lg p-6 flex flex-col gap-5 hover-glow">
          <p className="font-body text-sm text-muted-foreground text-center leading-relaxed">
            Por favor confirmá
            <br />
            tu asistencia antes del 5 de marzo
          </p>

          {/* Name */}
          <input
            type="text"
            placeholder="Nombre y apellido"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-secondary/50 rounded-xl px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
          />

          {/* Attendance */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setAttendance('yes')}
              className={`py-3 rounded-xl font-body text-sm font-medium transition-all ${
                attendance === 'yes'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              Sí, asistiré
            </button>
            <button
              onClick={() => setAttendance('no')}
              className={`py-3 rounded-xl font-body text-sm font-medium transition-all ${
                attendance === 'no'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              No asistiré
            </button>
          </div>

          {/* Restrictions */}
          {attendance === 'yes' && (
            <div className="flex flex-col gap-3">
              <p className="font-body text-xs text-muted-foreground text-center">
                ¿Tenés alguna restricción alimentaria?
              </p>
              <div className="grid grid-cols-2 gap-3">
                {restrictions.map((r) => (
                  <button
                    key={r}
                    onClick={() => toggleRestriction(r)}
                    className={`py-3 rounded-xl font-body text-sm font-medium transition-all ${
                      selectedRestrictions.includes(r)
                        ? 'bg-primary text-primary-foreground shadow-md'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              {selectedRestrictions.includes('Otro') && (
                <input
                  type="text"
                  placeholder="Especificá tu restricción"
                  value={otherText}
                  onChange={(e) => setOtherText(e.target.value)}
                  className="w-full bg-secondary/50 rounded-xl px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                />
              )}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!name.trim() || !attendance}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-body text-sm font-semibold hover:bg-primary/90 transition-colors shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Confirmar
          </button>
        </div>
      </AnimateOnScroll>
    </section>
  );
};

export default RSVPSection;
