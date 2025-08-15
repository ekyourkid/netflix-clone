'use client';

import { ContentCarousel } from '@/shared/ui/carousel-content';
import { Movie } from '@/shared/interface/type';
import { useState } from 'react';
import { DetailsModal } from '@/shared/ui/modal-detail';
import { useWatchlist } from '@/shared/context/WatchlistContext';

const MyListPage = () => {
  const { watchlist } = useWatchlist();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedContent, setSelectedContent] = useState<Movie | null>(null);

  const handleCardClick = (content: Movie) => {
    setSelectedContent(content);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedContent(null);
  };

  return (
    <main className="pt-24 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl text-white font-bold mb-8">My List</h2>
      {watchlist?.length > 0 ? (
        <ContentCarousel
          title=""
          items={watchlist}
          onCardClick={handleCardClick}
          ariaLabel="My Watchlist"
        />
      ) : (
        <p className="text-white text-center">
          Your watchlist is empty. Add some movies and shows!
        </p>
      )}

      <DetailsModal
        isOpen={isModalOpen}
        onClose={closeModal}
        content={selectedContent}
      />
    </main>
  );
};

export default MyListPage;
