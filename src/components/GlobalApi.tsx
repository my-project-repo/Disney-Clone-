const api_key = import.meta.env.VITE_TMDB_API_KEY;
const url = `https://api.themoviedb.org/3/trending/movie/day?api_key=${api_key}`;
const BASE_URL = `https://api.themoviedb.org/3/discover/movie?api_key=${api_key}`;
export const fetchMovies = async () => {
    try {
      const res = await fetch(url);

       const data = await res.json();
       return data;
         
    } catch (err) {
      console.error("API error:", err);
      return null;
    }
  };

  export const fetchMovieByGenre = async (id:number) => {
    try {
      const res = await fetch(`${BASE_URL}&with_genres=${id}`);
      const data = await res.json();
      return await data;
    } catch (err)
    {
      if (err instanceof Error)
        console.log(err.message);
      return null;
        
    }

  }