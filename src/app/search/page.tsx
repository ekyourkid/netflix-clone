'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Search } from 'lucide-react';
import { DetailsModal } from '@/shared/ui/modal-detail';
import { fetchFromTMDB } from '@/shared/func/fetchFromTMDB';
import { Movie } from '@/shared/interface/type';

const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const IMAGE_POSTER_URL = process.env.NEXT_PUBLIC_IMAGE_POSTER_URL;

const apiEndpoints = {
  search: `${API_BASE_URL}/search/multi?api_key=${API_KEY}&language=en-US&query=`,
  discover: `${API_BASE_URL}/discover/movie?api_key=${API_KEY}&language=en-US&sort_by=popularity.desc`,
};

export default function BrowsePage() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedContent, setSelectedContent] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [browseResults, setBrowseResults] = useState<Movie[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      const browseData = await fetchFromTMDB(apiEndpoints.discover);
      if (browseData) {
        setBrowseResults(browseData.results);
      }
      setIsLoading(false);
    };

    const searchData = async () => {
      if (!searchQuery) {
        setSearchResults([]);
        return;
      }
      setIsLoading(true);
      const searchData = await fetchFromTMDB(
        `${apiEndpoints.search}${searchQuery}`
      );
      if (searchData) {
        setSearchResults(
          searchData.results.filter((item: Movie) => item.poster_path)
        );
      }
      setIsLoading(false);
    };

    if (searchQuery) {
      searchData();
    } else {
      loadInitialData();
    }
  }, [searchQuery]);

  const handleCardClick = (content: Movie) => {
    setSelectedContent(content);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedContent(null);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const displayGrid = searchQuery ? searchResults : browseResults;

  return (
    <div className="bg-[#141414] min-h-screen">
      <main>
        <div className="pt-24 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <h2 className="text-2xl text-white font-bold">
              {searchQuery ? `Results for: "${searchQuery}"` : 'Browse'}
            </h2>
            <div className="w-full sm:w-auto">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSearch(e.currentTarget.search.value);
                }}
              >
                <div className="relative">
                  <input
                    name="search"
                    type="text"
                    placeholder="Search..."
                    className="bg-gray-800 text-white p-2 rounded w-full sm:w-64"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2"
                    aria-label="Submit search"
                  >
                    <Search className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </form>
            </div>
          </div>
          {isLoading ? (
            <p className="text-white text-center">Loading...</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {displayGrid.length > 0 ? (
                displayGrid.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleCardClick(item)}
                    className="block group cursor-pointer"
                    aria-label={`View details for ${item.title || item.name}`}
                  >
                    <div className="relative aspect-[2/3] bg-gray-700 rounded-md overflow-hidden transform transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={`${IMAGE_POSTER_URL}${item.poster_path}`}
                        alt={item.title || item.name || ''}
                        layout="fill"
                        objectFit="cover"
                        className="pointer-events-none"
                      />
                    </div>
                  </button>
                ))
              ) : (
                <p className="text-white col-span-full text-center">
                  No results found.
                </p>
              )}
            </div>
          )}
        </div>
      </main>
      <DetailsModal
        isOpen={isModalOpen}
        onClose={closeModal}
        content={selectedContent}
      />
    </div>
  );
}
