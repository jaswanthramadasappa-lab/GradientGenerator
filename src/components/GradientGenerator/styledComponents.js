// Style your elements here
import styled from 'styled-components'

export const GradientContainer = styled.div`
  min-height: 100vh;
  background: ${props => props.gradient};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: 'Roboto';
`

export const Heading = styled.h1`
  color: #ededed;
  text-align: center;
`

export const DirectionList = styled.ul`
  display: flex;
  list-style-type: none;
  padding: 0;
`

export const ColorContainer = styled.div`
  display: flex;
  margin-top: 20px;
`

export const ColorInputContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 10px;
`

export const ColorValue = styled.p`
  color: #ffffff;
`

export const ColorInput = styled.input`
  width: 60px;
  height: 40px;
  border: none;
`

export const GenerateButton = styled.button`
  margin-top: 20px;
  background-color: #00c9b7;
  color: #1e293b;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
`
