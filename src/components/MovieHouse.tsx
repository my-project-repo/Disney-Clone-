import disney from '../assets/images/disney.png'
import marvel from '../assets/images/marvel.png'
import ng from '../assets/images/nationalG.png'
import pixar from '../assets/images/pixar.png'
import starwar from '../assets/images/starwar.png';

import disneyVid from '../assets/videos/disney.mp4'
import marvelVid from '../assets/videos/marvel.mp4'
import ngVid from '../assets/videos/national-geographic.mp4'
import pixarVid from '../assets/videos/pixar.mp4'
import starwarVid from '../assets/videos/star-wars.mp4'


const MovieHouse = () => {

    type Studio = {
        name:string;
        image:string;
        video:string;
    }
    const studios:Studio [] = [
        {
          name: "Disney",
          image: disney,
          video: disneyVid
        },
        {
          name: "Marvel",
          image: marvel,
          video: marvelVid
        },
        {
          name: "National Geographic",
          image: ng,
          video: ngVid
        },
        {
          name: "Pixar",
          image: pixar,
          video: pixarVid
        },
        {
          name: "Star Wars",
          image: starwar,
          video: starwarVid
        }
      ] as const;
  return (
    <div className='max-w-full flex gap-5 px-7 md:px-12 mt-3'>
      {
        studios.map((ele)=>{
            return <div className='hover:scale-110 transition-all duration-100 ease-out relative'>
               <video className='absolute top-0 rounded-md z-0 opacity-0 hover:opacity-50' src={ele.video} autoPlay loop muted />
               <img className='border-2 border-gray-500 rounded-md z-[1]' src={ele.image} alt="" />
            </div>
        })
      }
    </div>
  )
}

export default MovieHouse
