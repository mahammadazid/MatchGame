import './index.css'

const TabItems = props => {
  const {eachTab, onTabChange, isActive} = props
  const {tabId, displayText} = eachTab
  const style = isActive ? 'focus' : ''
  const tabChange = () => {
    onTabChange(tabId)
  }
  return (
    <li key={tabId}>
      <button className={`tabBtn ${style}`} onClick={tabChange}>
        {displayText}
      </button>
    </li>
  )
}
export default TabItems
