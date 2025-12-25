// Write your code here
import MovieItem from '../MovieItem'

const MoviesSlider = ({movies}) => (
  <div className="slide-con">
    <button className="prev-btn" type="button">
      Previous
    </button>
    <ul>
      {movies.map(movie => (
        <MovieItem key={movie.id} movie={movie} />
      ))}
    </ul>
    <button className="nxt-btn" type="button">
      Next
    </button>
  </div>
)
export default MoviesSlider
