import { useRef } from 'react';
import { useDragToScroll } from '../hooks/useDragToScroll';
import { CarouselProps } from '../interface/type';
import Image from 'next/image';

const IMAGE_POSTER_URL = process.env.NEXT_PUBLIC_IMAGE_POSTER_URL;

export const VerticalCarousel = ({
  title,
  items,
  onCardClick,
  ariaLabel,
  isTop10 = false,
}: CarouselProps & { isTop10?: boolean }) => {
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
          {items.map((item, index) => (
            <li
              key={item.id}
              className="flex-shrink-0 flex items-center snap-start"
            >
              {isTop10 && (
                <span
                  className="text-7xl sm:text-8xl lg:text-9xl font-bold text-gray-700 -mr-4 sm:-mr-6 lg:-mr-8"
                  style={{ WebkitTextStroke: '2px #4b5563' }}
                >
                  {index + 1}
                </span>
              )}
              <button
                onClick={() => onCardClick(item)}
                className="block group hover:cursor-pointer"
                aria-label={`View details for ${item.title || item.name}${
                  isTop10 ? `, ranked number ${index + 1}` : ''
                }`}
              >
                <div className="relative w-28 sm:w-32 md:w-40 aspect-[2/3] bg-gray-700 rounded-md overflow-hidden transform transition-transform duration-300 group-hover:scale-125 group-hover:z-10">
                  {item?.poster_path ? (
                  
                  <Image
                    src={`${IMAGE_POSTER_URL}${item.poster_path}`}
                    alt={item.title || item.name || ''}
                    width={200}
                    height={300}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  ) : (<Image
                      src={`/images/account.png`}
                      alt={item.title || item.name || ''}
                      layout="fill"
                    objectFit="cover"
                  />)}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
