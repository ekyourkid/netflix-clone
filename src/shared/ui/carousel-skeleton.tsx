export const CarouselSkeleton = () => (
  <main className="py-4 md:py-6">
    <div className="h-7 bg-gray-800 rounded-md w-1/4 mb-4 px-4 sm:px-6 lg:px-8 animate-pulse"></div>
    <div className="flex space-x-2 md:space-x-4 overflow-hidden pb-4 px-4 sm:px-6 lg:px-8">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="flex-shrink-0 w-40 md:w-60 aspect-[16/9] bg-gray-800 rounded-md animate-pulse"
        ></div>
      ))}
    </div>
  </main>
);
