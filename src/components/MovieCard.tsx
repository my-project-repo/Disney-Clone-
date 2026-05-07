import { useEffect, useRef, useState } from 'react';
import { fetchMovieByGenre } from './GlobalApi';
import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi2';

type Props = {
  genreId: number;
  genreName: string;
};

const MovieCard = ({ genreId, genreName }: Props) => {
  const base_url = "https://image.tmdb.org/t/p/original";
  const [movies, setMovies] = useState<any[]>([]);
  const rowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function fetchGenre() {
      const data = await fetchMovieByGenre(genreId);
      if (data?.results) {
        setMovies(data.results);
      }
    }
    fetchGenre();
  }, [genreId]);

  const scroll = (dir: "left" | "right") => {
    if (!rowRef.current) return;

    const width = rowRef.current.clientWidth;

    rowRef.current.scrollBy({
      left: dir === "left" ? -width : width,
      behavior: "smooth",
    });
  };
  console.log(movies);
  
  return (
    <div className='flex flex-col px-4 md:px-12 py-4 gap-5'>
      
      {/* Title */}
      <h1 className='text-white text-2xl font-semibold'>{genreName}</h1>

      <div className='relative text-2xl text-white'>
        
        {/* Left Arrow */}
        <HiOutlineChevronLeft
          onClick={() => scroll("left")}
          className='hidden md:block absolute left-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer'
        />

        {/* Right Arrow */}
        <HiOutlineChevronRight
          onClick={() => scroll("right")}
          className='hidden md:block absolute right-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer'
        />

        {/* Scroll Row */}
        <div
          ref={rowRef}
          className='flex gap-4 overflow-x-auto scroll-smooth hide-scrollbar'
        >
            {movies.slice(4).map((movie) => (
  <div
    key={movie.id}
    className='relative shrink-0 rounded-md overflow-hidden group'
  >
    {/* Image */}
    <img
      className='h-[200px] w-[150px] md:h-[250px] md:w-[300px] object-cover transition-transform duration-200 ease-out group-hover:scale-110'
      src={
        movie.backdrop_path
          ? base_url + movie.backdrop_path
          : "/fallback.jpg"
      }
      alt={movie.title}
    />

    {/* Dark overlay */}
    <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>

    {/* Title */}
    <h1 className='absolute bottom-5 left-4 right-4 text-sm md:text-base font-semibold text-white truncate'>
      {movie.title}
    </h1>
  </div>
))}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;