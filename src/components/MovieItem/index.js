// Write your code here
import Popup from 'reactjs-popup'

import ReactPlayer from 'react-player'

import {IoMdCloseCircle} from 'react-icons/io'

import './index.css'

const MovieItem = ({movie}) => (
  <div className="popup-container">
    <Popup
      modal
      trigger={
        <button type="button" className="trigger-button">
          <img src={movie.thumbnailUrl} alt="thumbnail" />
        </button>
      }
      className="popup-content"
    >
      {close => (
        <>
          <button
            type="button"
            data-testid="closeButton"
            onClick={() => close()}
          >
            <IoMdCloseCircle />
          </button>
          <div>
            <ReactPlayer url={movie.videoUrl} />
          </div>
        </>
      )}
    </Popup>
  </div>
)

export default MovieItem
