import genreList from '../list/genre'
import MovieCard from './MovieCard';
const Recommendation = () => {
    const list = genreList.genre;
  return (
    <div className='max-w-full'>
        {
            list.map((ele,idx)=>{
                return <div className='flex flex-col gap-5'>
                    <MovieCard genreName={ele.name} genreId={ele.id} />
                </div>
            })
        }
    </div>
  )
}

export default Recommendation
