// Write your code here
import {DirectionButton, ListItem} from './styledComponents'

const GradientDirectionItem = props => {
  const {details, isActive, changeDirection} = props
  const {directionId, displayText} = details

  const onClickDirection = () => {
    changeDirection(directionId)
  }

  return (
    <ListItem>
      <DirectionButton
        type="button"
        onClick={onClickDirection}
        active={isActive}
      >
        {displayText}
      </DirectionButton>
    </ListItem>
  )
}

export default GradientDirectionItem
