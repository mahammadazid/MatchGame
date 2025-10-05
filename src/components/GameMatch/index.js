import {Component} from 'react'

import ScoreCard from '../ScoreCard'

import TabItems from '../TabItems'

import ImageItems from '../ImageItems'

import './index.css'

class GameMatch extends Component {
  state = {
    score: 0,
    timer: 60,
    tab: 'FRUIT',
    isGameOn: true,
    currentImageDetails: this.props.imagesList[0],
  }
  componentDidMount() {
    this.timerOn()
  }
  componentWillUnmount() {
    clearInterval(this.intervalId)
  }
  timerOn = () => {
    const {timer} = this.state
    this.intervalId = setInterval(() => {
      this.setState(prev => {
        if (prev.timer <= 0) {
          clearInterval(this.intervalId)
          return {isGameOn: false}
        }
        return {timer: prev.timer - 1}
      })
    }, 1000)
  }
  onChangeScoreCardChanges = () => {
    clearInterval(this.intervalId)
    this.setState(prev => ({
      isGameOn: true,
      timer: 60,
      score: 0,
      currentImageDetails: this.props.imagesList[0],
      tab: 'FRUIT',
    }))
    this.timerOn()
  }
  onTabChange = tabId => {
    this.setState({tab: tabId})
  }
  passingMatchingId = id => {
    const {currentImageDetails} = this.state
    const {imagesList} = this.props
    const randomNum = Math.floor(Math.random() * imagesList.length)
    if (id === currentImageDetails.id) {
      this.setState(prev => ({
        score: prev.score + 1,
        currentImageDetails: imagesList[randomNum],
      }))
    } else {
      clearInterval(this.intervalId)
      this.setState({isGameOn: false})
    }
  }
  render() {
    const {score, timer, tab, isGameOn, currentImageDetails} = this.state
    const {imagesList, tabsList} = this.props
    const filteredListImages = imagesList.filter(each => each.category === tab)

    return (
      <div>
        <div>
          <header className="headerbg">
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
                alt="website logo"
                className="logo"
              />
            </div>
            <ul className="timerContainer">
              <li className="timerContainer">
                <p className="score">
                  Score: <span className="scoreSpan">{score}</span>
                </p>
              </li>
              <li className="timerContainer">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
                  alt="timer"
                  className="timerimg"
                />
                <p className="timer">{timer} Sec</p>
              </li>
            </ul>
          </header>
        </div>
        <div className="bg">
          <div>
            <div>
              {!isGameOn && (
                <ScoreCard
                  score={score}
                  onChangeScoreCardChanges={this.onChangeScoreCardChanges}
                />
              )}
            </div>
            <div className={!isGameOn ? 'makeNone' : ''}>
              <div className="thumbNailContainer">
                <img
                  src={currentImageDetails.imageUrl}
                  alt="match"
                  className="match"
                />
              </div>
              <div className="tabContainerMain">
                <ul className="tabContainer">
                  {tabsList.map(eachTab => (
                    <TabItems
                      key={eachTab.tabId}
                      eachTab={eachTab}
                      onTabChange={this.onTabChange}
                      isActive={eachTab.tabId === tab}
                    />
                  ))}
                </ul>
              </div>
              <div className="imagesListContainerMain">
                <ul className="imagesListContainer">
                  {filteredListImages.map(eachImage => (
                    <ImageItems
                      key={eachImage.id}
                      eachImage={eachImage}
                      passingMatchingId={this.passingMatchingId}
                    />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default GameMatch
