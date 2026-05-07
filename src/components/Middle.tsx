import { useEffect, useRef, useState } from 'react'
import { fetchMovies } from './GlobalApi'
import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi2';
const Middle = () => {
    let base_url = "https://image.tmdb.org/t/p/original";
    const [movieList,setMovieList] = useState([]);
    const elementRef = useRef(null);
    useEffect (()=> {
        const loadData =  async () => {
            let data = await fetchMovies();
            setMovieList(data.results);
        }

        loadData();
    },[]);
    
    const scroll = (direction: "left" | "right") => {
        if (elementRef.current) {
          const container = elementRef.current;
      
          const scrollAmount = container.clientWidth-48;
      
          container.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
          });
        }
      };
    
  return (
    <div className='max-w-full text-white text-2xl'>
        <HiOutlineChevronLeft onClick={()=>scroll("left")} className='hidden md:block absolute left-2 top-1/2 -translate-y-1/2 cursor-pointer z-10' />
        <HiOutlineChevronRight onClick={()=>scroll("right")} className='hidden md:block absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer z-10' />
    <div className='flex overflow-x-auto max-w-full px-12 py-4 hide-scrollbar' ref={elementRef}>
      {
        movieList.map((item,idx)=> {
            if (idx != 0)
            return <img key={idx} src={base_url+item.backdrop_path}
            className='min-w-full md:h-[500px] h-[310px] object-cover object-top mr-12 rounded-xl'
            >

            </img>;
        })
      }
    </div>
    </div> 
  )
}

export default Middle
