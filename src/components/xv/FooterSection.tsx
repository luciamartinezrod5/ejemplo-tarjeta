import { Sparkles } from 'lucide-react';
import AnimateOnScroll from './AnimateOnScroll';
import logoJl from '@/assets/logo-jl.png';

const FooterSection = () => {
  return (
    <section className="section-gradient py-16 px-6 flex flex-col items-center gap-6 relative">
      <AnimateOnScroll className="relative z-10 w-full max-w-xs flex flex-col items-center gap-5">
        {/* Separator */}
        <div className="separator-sparkle w-full">
          <Sparkles className="w-3 h-3 text-foreground animate-sparkle flex-shrink-0" />
        </div>

        <h2 className="font-title text-5xl text-foreground">XV</h2>

        <p className="font-title text-lg text-foreground">
          Antonella <span className="font-script text-2xl text-primary">y</span> Sofía
        </p>

        <p className="font-body text-sm text-muted-foreground">
          Los esperamos ♡
        </p>

        <p className="font-body text-xs text-muted-foreground tracking-[0.3em]">
          23·03·26
        </p>

        <img
          src={logoJl}
          alt="JL Tarjetas Web"
          className="w-16 h-16 rounded-full object-cover mt-4 opacity-70 hover:opacity-100 transition-opacity"
        />

        <a
          href="#"
          className="font-body text-[10px] text-muted-foreground hover:text-foreground transition-colors tracking-wider uppercase"
        >
          JL Tarjetas Web
        </a>
      </AnimateOnScroll>
    </section>
  );
};

export default FooterSection;
