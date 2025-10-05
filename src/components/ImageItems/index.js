import './index.css'

const ImageItems = props => {
  const {eachImage, passingMatchingId} = props
  const {id, imageUrl, thumbnailUrl, category} = eachImage
  const matching = () => {
    passingMatchingId(id)
  }
  return (
    <li key={id}>
      <button className="imageButtons" onClick={matching}>
        <img src={thumbnailUrl} alt="thumbnail" className="matchImage" />
      </button>
    </li>
  )
}
export default ImageItems
