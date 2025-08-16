import { useEffect, useState } from 'react';
import {
  CastMember,
  Episode,
  Genre,
  ModalProps,
  Movie,
  MovieDetails,
  Season,
  SeasonDetails,
  Video,
} from '../interface/type';
import Image from 'next/image';
import { Play, Plus, X, Check } from 'lucide-react';
import { fetchFromTMDB } from '../func/fetchFromTMDB';
import { useWatchlist } from '../context/WatchlistContext';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const IMAGE_POSTER_URL = process.env.NEXT_PUBLIC_IMAGE_POSTER_URL;

export function DetailsModal({ isOpen, onClose, content }: ModalProps) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const isAddedToList = isInWatchlist(content?.id ?? -1);

  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [selectedSeason, setSelectedSeason] = useState<number>(1);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [moreLikeThis, setMoreLikeThis] = useState<Movie[]>([]);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [showPlayer, setShowPlayer] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setShowModal(true);
    } else {
      const timer = setTimeout(() => setShowModal(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setDetails(null);
      setEpisodes([]);
      setMoreLikeThis([]);
      setSelectedSeason(1);
      setTrailerKey(null);
      setShowPlayer(false);
    } else if (content) {
      const fetchAllDetails = async () => {
        const mediaType =
          content.media_type === 'tv' || content.name ? 'tv' : 'movie';

        const detailsUrl = `${API_BASE_URL}/${mediaType}/${content.id}?api_key=${API_KEY}&language=en-US&append_to_response=credits,videos`;
        const detailsData = await fetchFromTMDB(detailsUrl);
        if (detailsData) {
          setDetails(detailsData);
          const officialTrailer = detailsData.videos?.results.find(
            (video: Video) =>
              video.type === 'Trailer' && video.site === 'YouTube'
          );
          setTrailerKey(officialTrailer?.key || null);
        }

        const recommendationsUrl = `${API_BASE_URL}/${mediaType}/${content.id}/recommendations?api_key=${API_KEY}&language=en-US`;
        const recommendationsData = await fetchFromTMDB(recommendationsUrl);
        if (recommendationsData) {
          setMoreLikeThis(recommendationsData.results);
        }

        if ((detailsData && detailsData.seasons) || mediaType === 'tv') {
          const seasonNumber = detailsData?.seasons?.find(
            (s: Season) => s.season_number === 1
          )
            ? 1
            : 0;
          setSelectedSeason(seasonNumber);
          const episodesUrl = `${API_BASE_URL}/tv/${content.id}/season/${seasonNumber}?api_key=${API_KEY}&language=en-US`;
          const seasonData: SeasonDetails = await fetchFromTMDB(episodesUrl);
          if (seasonData && seasonData.episodes) {
            setEpisodes(seasonData.episodes);
          }
        }
      };
      fetchAllDetails();
    }
  }, [isOpen, content]);

  useEffect(() => {
    if (details && details.seasons && content) {
      const fetchSeasonEpisodes = async () => {
        const episodesUrl = `${API_BASE_URL}/tv/${content.id}/season/${selectedSeason}?api_key=${API_KEY}&language=en-US`;
        const seasonData: SeasonDetails = await fetchFromTMDB(episodesUrl);
        if (seasonData && seasonData.episodes) {
          setEpisodes(seasonData.episodes);
        }
      };
      fetchSeasonEpisodes();
    }
  }, [selectedSeason, details, content]);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!showModal && !isOpen) return null;

  const handleWatchlistClick = () => {
    if (!content) return;
    if (isAddedToList) {
      removeFromWatchlist(content.id);
    } else {
      addToWatchlist(content);
    }
  };

  const title = content?.title || content?.name;
  const description = content?.overview;
  const releaseYear =
    content?.release_date?.substring(0, 4) ||
    content?.first_air_date?.substring(0, 4);
  const backdropPath = content?.backdrop_path || content?.poster_path;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className={`fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 transition-opacity duration-300 ${
        isOpen ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={onClose}
    >
      <div className="fixed inset-0 bg-black bg-opacity-75" />
      <div
        className={`w-full h-full sm:h-auto sm:max-w-4xl transform sm:rounded-lg bg-[#181818] text-left align-middle shadow-xl transition-all duration-300 ${
          isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-full sm:max-h-[90vh] overflow-y-auto scrollbar-hide">
          {!details ? (
            <div className="aspect-video w-full flex items-center justify-center text-white">
              Loading...
            </div>
          ) : (
            <>
              <section className="relative" aria-labelledby="modal-title">
                {showPlayer && trailerKey ? (
                  <div className="aspect-video w-full">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&controls=0&showinfo=0&rel=0`}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                ) : (
                  <div className="aspect-video w-full">
                    <Image
                      src={`${IMAGE_BASE_URL}${backdropPath}`}
                      alt={`${title} poster`}
                      layout="fill"
                      objectFit="cover"
                    />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent"></div>
                <div className="absolute top-4 right-4 z-20">
                  <button
                    onClick={onClose}
                    className="p-1 bg-black/60 rounded-full hover:bg-black/80 hover:cursor-pointer"
                    aria-label="Close details"
                  >
                    <X className="w-6 h-6 text-white" />
                  </button>
                </div>
                <div className="absolute bottom-8 left-4 md:left-8 text-white z-20">
                  <h2
                    id="modal-title"
                    className="text-xl md:text-4xl font-bold shadow-lg"
                  >
                    {title}
                  </h2>
                  <div className="flex items-center space-x-2 md:space-x-4 mt-4">
                    <button
                      onClick={() => setShowPlayer(true)}
                      disabled={!trailerKey}
                      className="group flex items-center justify-center px-4 py-1.5 md:px-6 md:py-2 font-bold text-black bg-white rounded hover:bg-gray-400 text-sm md:text-base disabled:bg-gray-700 hover:text-white disabled:cursor-not-allowed hover:cursor-pointer"
                    >
                      <Play className="w-5 h-5 md:w-6 md:h-6 mr-2 group-hover:text-white" /> Play
                    </button>
                    <button
                      onClick={handleWatchlistClick}
                      className="p-2 border-2 border-gray-400 rounded-full hover:border-white hover:cursor-pointer"
                      aria-label={
                        isAddedToList ? 'Remove from My List' : 'Add to My List'
                      }
                    >
                      {isAddedToList ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <Plus className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              </section>
              <div className="p-4 md:p-8">
                <section className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 text-white">
                  <div className="md:col-span-2">
                    <div className="flex items-center space-x-4 text-sm mb-4">
                      <span className="font-bold text-green-400">
                        {Math.round(details.vote_average * 10)}% Match
                      </span>
                      <span>{releaseYear}</span>
                      {details.number_of_seasons && (
                        <span>
                          {details.number_of_seasons} Season
                          {details.number_of_seasons > 1 ? 's' : ''}
                        </span>
                      )}
                      {details.runtime && <span>{details.runtime} min</span>}
                    </div>
                    <p className="text-sm md:text-base">{description}</p>
                  </div>
                  <div className="text-sm">
                    <p className="mb-2">
                      <span className="text-gray-500">Cast: </span>
                      {details.credits?.cast
                        .slice(0, 3)
                        .map((c: CastMember) => c.name)
                        .join(', ')}
                    </p>
                    <p className="mb-2">
                      <span className="text-gray-500">Genres: </span>
                      {details.genres?.map((g: Genre) => g.name).join(', ')}
                    </p>
                  </div>
                </section>

                {details.seasons && episodes.length > 0 && (
                  <section
                    className="mt-8"
                    aria-labelledby="episode-list-title"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h3
                        id="episode-list-title"
                        className="text-2xl font-bold text-white"
                      >
                        Episodes
                      </h3>
                      <select
                        value={selectedSeason}
                        onChange={(e) =>
                          setSelectedSeason(Number(e.target.value))
                        }
                        className="bg-gray-800 text-white p-2 rounded hover:cursor-pointer hover:scale-105 duration-200"
                        aria-label="Select a season"
                      >
                        {details.seasons.map((season) => (
                          <option key={season.id} value={season.season_number}>
                            {season.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <ul className="space-y-4">
                      {episodes.map((ep, index) => (
                        <li
                          key={ep.id}
                          className="border-b border-gray-700 pb-4 last:border-b-0"
                        >
                          <button className="flex items-center w-full text-left p-2 rounded-md hover:bg-gray-800 transition-colors hover:cursor-pointer">
                            <span className="text-xl font-bold text-gray-400 mr-4">
                              {index + 1}
                            </span>
                            <div className="w-32 h-20 bg-gray-700 rounded-md flex-shrink-0 mr-4 overflow-hidden relative">
                              {ep.still_path ? (

                                <Image
                                  src={`${IMAGE_POSTER_URL}${ep.still_path}`}
                                  alt={`Still for ${ep.name}`}
                                  layout="fill"
                                  objectFit="cover"
                                />
                              ): (<Image
                                  src={'/images/account.png'}
                                  alt={`Still for ${ep.name}`}
                                  layout="fill"
                                  objectFit="cover"
                                />)}
                              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Play className="w-8 h-8 text-white" />
                              </div>
                            </div>
                            <div className="flex-grow">
                              <div className="flex justify-between">
                                <h4 className="font-bold text-white text-sm">
                                  {ep.name}
                                </h4>
                                <span className="text-gray-400 font-bold ml-4 flex-shrink-0 text-sm">
                                  {ep.runtime}m
                                </span>
                              </div>
                              <p className="text-xs text-gray-400 mt-1 hidden sm:block">
                                {ep.overview}
                              </p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {moreLikeThis.length > 0 && (
                  <section
                    className="mt-8"
                    aria-labelledby="more-like-this-title"
                  >
                    <h3
                      id="more-like-this-title"
                      className="text-2xl font-bold text-white mb-4"
                    >
                      More Like This
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {moreLikeThis.slice(0, 6).map((item) => (
                        <div
                          key={item.id}
                          className="bg-gray-800 rounded-md overflow-hidden group hover:scale-105 duration-200 hover:cursor-pointer"
                        >
                          <div className="aspect-video relative">
                            <Image
                              src={`${IMAGE_BASE_URL}${item.backdrop_path}`}
                              alt={item.title || item.name || ''}
                              layout="fill"
                              objectFit="cover"
                            />
                          </div>
                          <div className="p-4">
                            <h4 className="font-bold text-white text-sm">
                              {item.title || item.name}
                            </h4>
                            <p className="text-xs text-gray-400 mt-2 line-clamp-3">
                              {item.overview}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
