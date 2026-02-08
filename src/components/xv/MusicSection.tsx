import { Music, Play, Pause } from 'lucide-react';
import { useState, useRef } from 'react';
import AnimateOnScroll from './AnimateOnScroll';

const MusicSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="section-gradient py-12 px-6 flex justify-center relative">
      <audio ref={audioRef} src="/music.mp3" onEnded={() => setIsPlaying(false)} />

      <AnimateOnScroll className="w-full max-w-sm">
        <div className="bg-card rounded-2xl shadow-lg p-5 flex items-center gap-4 hover-glow relative z-10">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Music className="w-5 h-5 text-primary" />
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-body text-sm font-semibold text-foreground truncate">Perfect</p>
            <p className="font-body text-xs text-muted-foreground truncate">Ed Sheeran</p>
          </div>

          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 hover:bg-primary/90 transition-colors shadow-md"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-primary-foreground" />
            ) : (
              <Play className="w-4 h-4 text-primary-foreground ml-0.5" />
            )}
          </button>
        </div>
      </AnimateOnScroll>
    </section>
  );
};

export default MusicSection;
