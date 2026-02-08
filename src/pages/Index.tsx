import { useEffect } from 'react';
import HeroSection from '@/components/xv/HeroSection';
import MusicSection from '@/components/xv/MusicSection';
import SaveTheDateSection from '@/components/xv/SaveTheDateSection';
import GallerySection from '@/components/xv/GallerySection';
import EventDetailsSection from '@/components/xv/EventDetailsSection';
import LocationSection from '@/components/xv/LocationSection';
import GiftsSection from '@/components/xv/GiftsSection';
import RSVPSection from '@/components/xv/RSVPSection';
import FooterSection from '@/components/xv/FooterSection';

const Index = () => {
  useEffect(() => {
    document.title = 'XV Años – Antonella y Sofía';
  }, []);

  return (
    <main className="w-full min-h-screen overflow-x-hidden">
      <HeroSection />
      <MusicSection />
      <SaveTheDateSection />
      <GallerySection />
      <EventDetailsSection />
      <LocationSection />
      <GiftsSection />
      <RSVPSection />
      <FooterSection />
    </main>
  );
};

export default Index;
