'use client';

import { useState, useEffect } from 'react';
import { ContentCarousel } from '@/shared/ui/carousel-content';
import { CarouselSkeleton } from '@/shared/ui/carousel-skeleton';
import { VerticalCarousel } from '@/shared/ui/carousel-vertikal';
import { HeroSection } from '@/shared/ui/hero-section';
import { DetailsModal } from '@/shared/ui/modal-detail';
import { fetchFromTMDB } from '@/shared/func/fetchFromTMDB';

const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const apiEndpoints = {
  search: `${API_BASE_URL}/search/multi?api_key=${API_KEY}&language=en-US&query=`,
  discover: `${API_BASE_URL}/discover/movie?api_key=${API_KEY}&language=en-US&sort_by=popularity.desc`,
  nowPlayingMovies: `${API_BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=en-US`,
  upcomingMovies: `${API_BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US`,
  popularMovies: `${API_BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US`,
  topRatedMovies: `${API_BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US`,
  popularTv: `${API_BASE_URL}/tv/popular?api_key=${API_KEY}&language=en-US`,
  topRatedTv: `${API_BASE_URL}/tv/top_rated?api_key=${API_KEY}&language=en-US`,
  onTheAirTv: `${API_BASE_URL}/tv/on_the_air?api_key=${API_KEY}&language=en-US`,
  airingTodayTv: `${API_BASE_URL}/tv/airing_today?api_key=${API_KEY}&language=en-US`,
};

interface Movie {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  backdrop_path: string;
  poster_path: string;
  release_date?: string;
  first_air_date?: string;
  media_type?: 'movie' | 'tv';
}

interface Video {
  key: string;
  type: string;
  site: string;
}

interface MoviesState {
  hero: Movie | null;
  nowPlayingMovies: Movie[];
  upcomingMovies: Movie[];
  popularMovies: Movie[];
  topRatedMovies: Movie[];
  popularTv: Movie[];
  topRatedTv: Movie[];
  onTheAirTv: Movie[];
  airingTodayTv: Movie[];
}

export default function Homepage() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedContent, setSelectedContent] = useState<Movie | null>(null);
  const [movies, setMovies] = useState<MoviesState>({
    hero: null,
    nowPlayingMovies: [],
    upcomingMovies: [],
    popularMovies: [],
    topRatedMovies: [],
    popularTv: [],
    topRatedTv: [],
    onTheAirTv: [],
    airingTodayTv: [],
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [heroTrailerKey, setHeroTrailerKey] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const [
        nowPlaying,
        upcoming,
        popularMovies,
        topRatedMovies,
        popularTv,
        topRatedTv,
        onTheAirTv,
        airingTodayTv,
      ] = await Promise.all([
        fetchFromTMDB(apiEndpoints.nowPlayingMovies).then(
          (data) => data?.results || []
        ),
        fetchFromTMDB(apiEndpoints.upcomingMovies).then(
          (data) => data?.results || []
        ),
        fetchFromTMDB(apiEndpoints.popularMovies).then(
          (data) => data?.results || []
        ),
        fetchFromTMDB(apiEndpoints.topRatedMovies).then(
          (data) => data?.results || []
        ),
        fetchFromTMDB(apiEndpoints.popularTv).then(
          (data) => data?.results || []
        ),
        fetchFromTMDB(apiEndpoints.topRatedTv).then(
          (data) => data?.results || []
        ),
        fetchFromTMDB(apiEndpoints.onTheAirTv).then(
          (data) => data?.results || []
        ),
        fetchFromTMDB(apiEndpoints.airingTodayTv).then(
          (data) => data?.results || []
        ),
      ]);

      const heroMovie = nowPlaying?.[0] || popularTv?.[0] || null;

      setMovies({
        hero: heroMovie,
        nowPlayingMovies: nowPlaying.map((m: Movie) => ({
          ...m,
          media_type: 'movie',
        })),
        upcomingMovies: upcoming.map((m: Movie) => ({
          ...m,
          media_type: 'movie',
        })),
        popularMovies: popularMovies.map((m: Movie) => ({
          ...m,
          media_type: 'movie',
        })),
        topRatedMovies: topRatedMovies.map((m: Movie) => ({
          ...m,
          media_type: 'movie',
        })),
        popularTv: popularTv.map((m: Movie) => ({ ...m, media_type: 'tv' })),
        topRatedTv: topRatedTv.map((m: Movie) => ({ ...m, media_type: 'tv' })),
        onTheAirTv: onTheAirTv.map((m: Movie) => ({ ...m, media_type: 'tv' })),
        airingTodayTv: airingTodayTv.map((m: Movie) => ({
          ...m,
          media_type: 'tv',
        })),
      });

      if (heroMovie) {
        const mediaType = heroMovie.title ? 'movie' : 'tv';
        const videoData = await fetchFromTMDB(
          `${API_BASE_URL}/${mediaType}/${heroMovie.id}/videos?api_key=${API_KEY}&language=en-US`
        );
        const officialTrailer = videoData?.results.find(
          (video: Video) => video.type === 'Trailer' && video.site === 'YouTube'
        );
        setHeroTrailerKey(officialTrailer?.key || null);
      }

      setIsLoading(false);
    };
    loadData();
  }, []);

  const handleCardClick = (content: Movie) => {
    setSelectedContent(content);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedContent(null);
  };

  if (isLoading) {
    return (
      <main className="pt-16">
        <div className="h-[56.25vw] min-h-[400px] max-h-[800px] bg-black animate-pulse"></div>
        <CarouselSkeleton />
        <CarouselSkeleton />
      </main>
    );
  }

  return (
    <main className="bg-[#141414] min-h-screen">
      <HeroSection
        movie={movies.hero}
        onInfoClick={handleCardClick}
        heroTrailerKey={heroTrailerKey}
      />
      <div className="-mt-16 sm:-mt-24 md:-mt-40 relative z-20 space-y-2 md:space-y-4 pb-16">
        <ContentCarousel
          title="Now Playing Movies"
          items={movies.nowPlayingMovies}
          onCardClick={handleCardClick}
          ariaLabel="Now Playing Movies"
        />
        <ContentCarousel
          title="Upcoming Movies"
          items={movies.upcomingMovies}
          onCardClick={handleCardClick}
          ariaLabel="Upcoming Movies"
        />
        <VerticalCarousel
          title="Top Rated Movies"
          items={movies.topRatedMovies.slice(0, 10)}
          onCardClick={handleCardClick}
          ariaLabel="Top Rated Movies"
          isTop10={true}
        />
        <ContentCarousel
          title="Popular TV Shows"
          items={movies.popularTv}
          onCardClick={handleCardClick}
          ariaLabel="Popular TV Shows"
        />
        <VerticalCarousel
          title="Top Rated TV Shows"
          items={movies.topRatedTv.slice(0, 10)}
          onCardClick={handleCardClick}
          ariaLabel="Top Rated TV Shows"
          isTop10={true}
        />
        <ContentCarousel
          title="Currently Airing TV Shows"
          items={movies.onTheAirTv}
          onCardClick={handleCardClick}
          ariaLabel="Currently Airing TV Shows"
        />
        <ContentCarousel
          title="TV Shows Airing Today"
          items={movies.airingTodayTv}
          onCardClick={handleCardClick}
          ariaLabel="TV Shows Airing Today"
        />
        <ContentCarousel
          title="Popular Movies"
          items={movies.popularMovies}
          onCardClick={handleCardClick}
          ariaLabel="Popular Movies"
        />
      </div>
      <DetailsModal
        isOpen={isModalOpen}
        onClose={closeModal}
        content={selectedContent}
      />
    </main>
  );
}
