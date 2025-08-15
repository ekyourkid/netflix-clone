import { useEffect, useRef, useState } from 'react';
import { HeroProps } from '../interface/type';
import Image from 'next/image';
import { Play, Volume2, VolumeX, Info } from 'lucide-react';

const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

export const HeroSection = ({
  movie,
  onInfoClick,
  heroTrailerKey,
}: HeroProps) => {
  const [showPlayer, setShowPlayer] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!heroTrailerKey) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        let timer: NodeJS.Timeout;
        if (entry.isIntersecting) {
          timer = setTimeout(() => {
            setShowPlayer(true);
          }, 5000);
        } else {
          setShowPlayer(false);
        }

        return () => {
          if (timer) clearTimeout(timer);
        };
      },
      { threshold: 0.5 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [heroTrailerKey]);

  if (!movie)
    return (
      <div className="h-[56.25vw] min-h-[400px] max-h-[800px] bg-black animate-pulse"></div>
    );

  const handlePlayClick = () => {
    if (heroTrailerKey) {
      setShowPlayer(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-[56.25vw] min-h-[400px] max-h-[800px] bg-black"
      aria-label={`Featured content: ${movie.title || movie.name}`}
    >
      <div className="absolute inset-0">
        {showPlayer && heroTrailerKey ? (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${heroTrailerKey}?autoplay=1&mute=${
              isMuted ? 1 : 0
            }&controls=0&showinfo=0&rel=0&loop=1&playlist=${heroTrailerKey}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <Image
            src={`${IMAGE_BASE_URL}${movie.backdrop_path}`}
            alt={`${movie.title || movie.name} poster`}
            layout="fill"
            objectFit="cover"
            quality={80}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
      </div>
      <div className="relative z-10 flex flex-col justify-end md:justify-center h-full px-4 text-white sm:px-6 lg:px-8 pb-16 md:pb-0">
        <div className="w-full md:w-1/2 lg:w-2/5">
          <h2 className="text-2xl md:text-5xl font-bold">
            {movie.title || movie.name}
          </h2>
          <p className="mt-4 text-sm md:text-base max-w-lg hidden md:block">
            {movie.overview}
          </p>
          <div className="flex mt-6 space-x-3">
            <button
              onClick={handlePlayClick}
              className="flex items-center justify-center px-4 py-1.5 md:px-6 md:py-2 font-bold text-black bg-white rounded hover:bg-gray-200 transition-colors text-sm md:text-base"
              aria-label={`Play ${movie.title || movie.name}`}
            >
              <Play className="w-5 h-5 md:w-6 md:h-6 mr-2" /> Play
            </button>
            <button
              onClick={() => onInfoClick(movie)}
              className="flex items-center justify-center px-4 py-1.5 md:px-6 md:py-2 font-bold text-white bg-gray-500/70 rounded hover:bg-gray-600/70 transition-colors text-sm md:text-base"
              aria-label={`More information about ${movie.title || movie.name}`}
            >
              <Info className="w-5 h-5 md:w-6 md:h-6 mr-2" /> More Info
            </button>
          </div>
        </div>
      </div>
      {showPlayer && (
        <div className="absolute z-20 bottom-16 md:bottom-36 right-4 sm:right-6 lg:right-8">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 border-2 border-white/70 rounded-full hover:border-white"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-white" />
            ) : (
              <Volume2 className="w-5 h-5 text-white" />
            )}
          </button>
        </div>
      )}
    </section>
  );
};
