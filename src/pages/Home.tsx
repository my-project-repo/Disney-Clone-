import Middle from '../components/Middle'
import MovieHouse from '../components/MovieHouse'
import Recommendation from '../components/Recommendation'

const Home = () => {
  return (
    <div className='w-full max-w-full overflow-x-hidden bg-[#131520]'>
    <Middle />
    <MovieHouse />
    <Recommendation />
    </div>
  )
}

export default Home
