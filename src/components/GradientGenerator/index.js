import {Component} from 'react'
import GradientDirectionItem from '../GradientDirectionItem'

import {
  GradientContainer,
  Heading,
  DirectionList,
  ColorContainer,
  ColorInputContainer,
  ColorValue,
  ColorInput,
  GenerateButton,
} from './styledComponents'

const gradientDirectionsList = [
  {directionId: 'TOP', value: 'to top', displayText: 'Top'},
  {directionId: 'BOTTOM', value: 'to bottom', displayText: 'Bottom'},
  {directionId: 'RIGHT', value: 'to right', displayText: 'Right'},
  {directionId: 'LEFT', value: 'to left', displayText: 'Left'},
]

class GradientGenerator extends Component {
  state = {
    activeDirectionId: gradientDirectionsList[0].directionId,
    color1: '#8ae323',
    color2: '#014f7b',
    gradientValue: `to top`,
  }

  onChangeDirection = id => {
    this.setState({activeDirectionId: id})
  }

  onChangeColor1 = event => {
    this.setState({color1: event.target.value})
  }

  onChangeColor2 = event => {
    this.setState({color2: event.target.value})
  }

  onGenerate = () => {
    const {activeDirectionId} = this.state
    const direction = gradientDirectionsList.find(
      each => each.directionId === activeDirectionId,
    )

    this.setState({gradientValue: direction.value})
  }

  render() {
    const {activeDirectionId, color1, color2, gradientValue} = this.state

    return (
      <GradientContainer
        data-testid="gradientGenerator"
        gradient={`linear-gradient(${gradientValue}, ${color1}, ${color2})`}
      >
        <Heading>Generate a CSS Color Gradient</Heading>

        <p>Choose Direction</p>

        <DirectionList>
          {gradientDirectionsList.map(each => (
            <GradientDirectionItem
              key={each.directionId}
              details={each}
              isActive={each.directionId === activeDirectionId}
              changeDirection={this.onChangeDirection}
            />
          ))}
        </DirectionList>

        <p>Pick the Colors</p>

        <ColorContainer>
          <ColorInputContainer>
            <ColorValue>{color1}</ColorValue>
            <ColorInput
              type="color"
              value={color1}
              onChange={this.onChangeColor1}
            />
          </ColorInputContainer>

          <ColorInputContainer>
            <ColorValue>{color2}</ColorValue>
            <ColorInput
              type="color"
              value={color2}
              onChange={this.onChangeColor2}
            />
          </ColorInputContainer>
        </ColorContainer>

        <GenerateButton type="button" onClick={this.onGenerate}>
          Generate
        </GenerateButton>
      </GradientContainer>
    )
  }
}

export default GradientGenerator
