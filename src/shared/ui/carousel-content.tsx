import { useRef } from 'react';
import Image from 'next/image';
import { CarouselProps } from '../interface/type';
import { useDragToScroll } from '../hooks/useDragToScroll';

const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

export const ContentCarousel = ({
  title,
  items,
  onCardClick,
  ariaLabel,
}: CarouselProps) => {
  const scrollRef = useRef<HTMLUListElement>(null);
  useDragToScroll(scrollRef);

  return (
    <section className="py-2 md:py-4" aria-label={ariaLabel}>
      <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-4 px-4 sm:px-6 lg:px-8">
        {title}
      </h3>
      <div className="relative">
        <ul
          ref={scrollRef}
          className="flex space-x-2 md:space-x-4 overflow-x-auto overflow-y-hidden pb-4 px-4 sm:px-6 lg:px-8 scrollbar-hide snap-x snap-mandatory scroll-smooth scroll-p-4 sm:scroll-p-6 lg:scroll-p-8 cursor-grab active:cursor-grabbing"
        >
          {items.map((item) => (
            <li key={item.id} className="flex-shrink-0 snap-start">
              <button
                onClick={() => onCardClick(item)}
                className="block group hover:cursor-pointer"
                aria-label={`View details for ${item.title || item.name}`}
              >
                <div className="relative w-36 sm:w-40 md:w-60 aspect-[16/9] bg-gray-700 rounded-md overflow-hidden transform transition-transform duration-300 group-hover:scale-125 group-hover:z-10">
                  <Image
                    src={`${IMAGE_BASE_URL}${
                      item.backdrop_path || item.poster_path
                    }`}
                    alt={item.title || item.name || ''}
                    width={320}
                    height={180}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
