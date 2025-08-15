export interface Movie {
  id: number;
  title?: string; // Movies have title
  name?: string; // TV shows have name
  overview: string;
  backdrop_path: string;
  poster_path: string;
  release_date?: string;
  first_air_date?: string;
  media_type?: 'movie' | 'tv';
}

export interface Episode {
  id: number;
  name: string;
  overview: string;
  still_path: string;
  episode_number: number;
  runtime: number;
}

export interface SeasonDetails {
  episodes: Episode[];
}

export interface Video {
  key: string;
  type: string;
  site: string;
}

export interface Season {
  id: number;
  name: string;
  season_number: number;
}

export interface Genre {
  id: number;
  name: string;
}

export interface CastMember {
  id: number;
  name: string;
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  credits: {
    cast: CastMember[];
  };
  videos: {
    results: Video[];
  };
  seasons?: Season[];
  number_of_seasons?: number;
  runtime?: number;
  vote_average: number;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: Movie | null;
}

export interface HeroProps {
  movie: Movie | null;
  onInfoClick: (movie: Movie) => void;
  heroTrailerKey: string | null;
}

export interface CarouselProps {
  title: string;
  items: Movie[];
  onCardClick: (item: Movie) => void;
  ariaLabel: string;
}

export interface MoviesState {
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
