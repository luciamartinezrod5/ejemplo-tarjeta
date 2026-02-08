import AnimateOnScroll from './AnimateOnScroll';
import photo1 from '@/assets/photo1.jpg';
import photo2 from '@/assets/photo2.jpg';
import photo3 from '@/assets/photo3.jpg';

const photos = [photo1, photo2, photo3];

const GallerySection = () => {
  return (
    <section className="section-gradient py-16 px-6 flex flex-col items-center gap-8 relative">
      <AnimateOnScroll className="relative z-10">
        <h2 className="font-title text-3xl text-foreground text-center">
          Antonella <span className="font-script text-4xl text-primary">y</span> Sofía
        </h2>
      </AnimateOnScroll>

      <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
        {photos.map((src, i) => (
          <AnimateOnScroll
            key={i}
            delay={0.15 * (i + 1)}
            className={i === 0 ? 'sm:col-span-2' : ''}
          >
            <img
              src={src}
              alt={`Antonella y Sofía ${i + 1}`}
              className="w-full h-auto rounded-xl shadow-md gallery-image object-cover"
              loading="lazy"
            />
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
