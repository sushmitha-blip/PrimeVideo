// Write your code here
import Slider from 'react-slick'

import MoviesSlider from '../MoviesSlider'

import './index.css'

const PrimeVideo = ({moviesList}) => {
  const actionMovies = moviesList.filter(movie => movie.categoryId === 'ACTION')
  const comedyMovies = moviesList.filter(movie => movie.categoryId === 'COMEDY')
  const settings = {
    dots: false,
    slidesToShow: 4,
    slidesToScroll: 1,
  }

  return (
    <div className="app-con">
      <img
        src="https://assets.ccbp.in/frontend/react-js/prime-video-img.png"
        alt="prime video"
      />
      <h1 className="heading">Action Movies</h1>
      <Slider {...settings}>
        <MoviesSlider movies={actionMovies} />
      </Slider>
      <h1 className="heading">Comedy Movies</h1>
      <Slider {...settings}>
        <MoviesSlider movies={comedyMovies} />
      </Slider>
    </div>
  )
}
export default PrimeVideo
