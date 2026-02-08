import { Heart, ChevronDown } from 'lucide-react';
import GlitterEffect from './GlitterEffect';
import AnimateOnScroll from './AnimateOnScroll';

const HeroSection = () => {
  const scrollToNext = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="section-gradient min-h-screen flex flex-col justify-center items-center px-8 py-16 text-center relative">
      <GlitterEffect />

      <div className="relative z-20 flex flex-col items-center gap-4">
        <AnimateOnScroll delay={0.1}>
          <p className="font-script text-lg text-muted-foreground tracking-wide">
            Te invitamos a celebrar
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.3}>
          <h1 className="font-title text-8xl md:text-9xl font-bold text-foreground leading-none">
            XV
          </h1>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.5}>
          <h2 className="font-title text-2xl md:text-3xl text-foreground tracking-wider">
            Antonella <span className="font-script text-3xl md:text-4xl text-primary">y</span> Sofía
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.7}>
          <p className="font-body text-sm text-muted-foreground max-w-xs mt-2 tracking-wide">
            Formá parte de nuestra noche inolvidable
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.9}>
          <Heart className="w-5 h-5 text-primary mt-4" strokeWidth={1.5} />
        </AnimateOnScroll>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 cursor-pointer opacity-50 hover:opacity-80 transition-opacity"
        onClick={scrollToNext}
      >
        <span className="font-body text-xs text-muted-foreground tracking-widest uppercase">
          Deslizá
        </span>
        <ChevronDown className="w-4 h-4 text-muted-foreground animate-bounce-down" />
      </div>
    </section>
  );
};

export default HeroSection;
