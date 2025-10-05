import './index.css'

const ScoreCard = props => {
  const {score, onChangeScoreCardChanges} = props
  const onChangeCardChanges = () => {
    onChangeScoreCardChanges()
  }
  return (
    <div className="scoreCard">
      <div className="scoreKardBg">
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
          alt="trophy"
          className="trophy"
        />
        <p className="yourScore">YOUR SCORE</p>
        <h1 className="score-display">{score}</h1>
        <button onClick={onChangeCardChanges} className="play-again-btn">
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
            alt="reset"
          />
          <span>PLAY AGAIN</span>
        </button>
      </div>
    </div>
  )
}
export default ScoreCard
