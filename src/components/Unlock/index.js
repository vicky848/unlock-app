// Write your code here
import {useState} from 'react'

import {
  MainContainer,
  MyContainer,
  ImageItem,
  UnlockText,
  ButtonContainer,
  Button,
} from './styledComponents'

const Unlock = () => {
  const [isLocked, setIsLocked] = useState(true)

  const toggelButton = () => {
    setIsLocked(prevState => !prevState)
  }

  const lockImage = 'https://assets.ccbp.in/frontend/hooks/lock-img.png'
  const unlockImage = 'https://assets.ccbp.in/frontend/hooks/unlock-img.png'

  return (
    <MainContainer>
      <MyContainer>
        <ImageItem
          src={isLocked ? lockImage : unlockImage}
          alt={isLocked ? 'lock' : 'unlock'}
        />
        <UnlockText>
          {isLocked ? 'Your Device is Locked' : 'Your Device is Unlocked'}
        </UnlockText>
        <ButtonContainer>
          <Button onClick={toggelButton}>{isLocked ? 'Unlock' : 'Lock'}</Button>
        </ButtonContainer>
      </MyContainer>
    </MainContainer>
  )
}
export default Unlock
