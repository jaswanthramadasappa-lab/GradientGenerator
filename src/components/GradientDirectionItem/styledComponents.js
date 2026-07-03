// Style your elements here
import styled from 'styled-components'

export const ListItem = styled.li`
  margin: 10px;
`

export const DirectionButton = styled.button`
  background-color: #ffffff79;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  opacity: ${props => (props.active ? 1 : 0.5)};
`
