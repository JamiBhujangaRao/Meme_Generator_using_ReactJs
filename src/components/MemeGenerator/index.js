import {Component} from 'react'
import {
  AppContainer,
  FormElement,
  Label,
  InputElement,
  InputContainer,
  GenerateButton,
  MainHeading,
  Select,
  MemeImageContainer,
  MemeText,
} from './styledComponents'

const fontSizesOptionsList = [
  {
    optionId: '8',
    displayText: '8',
  },
  {
    optionId: '12',
    displayText: '12',
  },
  {
    optionId: '16',
    displayText: '16',
  },
  {
    optionId: '20',
    displayText: '20',
  },
  {
    optionId: '24',
    displayText: '24',
  },
  {
    optionId: '28',
    displayText: '28',
  },
  {
    optionId: '32',
    displayText: '32',
  },
]

class MemeGenerator extends Component {
  state = {
    isMemeShow: false,
    imageUrl: '',
    topText: '',
    bottomText: '',
    fontSize: fontSizesOptionsList[0].optionId,
  }

  onChangeBottomText = event => {
    this.setState({bottomText: event.target.value})
  }

  onChangeImageUrl = event => {
    this.setState({imageUrl: event.target.value})
  }

  onChangeTopText = event => {
    this.setState({topText: event.target.value})
  }

  onChangeFont = event => {
    this.setState({fontSize: event.target.value})
  }

  onGenerateMeme = event => {
    event.preventDefault()
    this.setState({isMemeShow: true})
  }

  render() {
    const {isMemeShow, imageUrl, topText, bottomText, fontSize} = this.state
    return (
      <AppContainer>
        <FormElement onSubmit={this.onGenerateMeme}>
          <MainHeading>Meme Generator</MainHeading>
          <InputContainer>
            <Label htmlFor="imageUrl">Image URL</Label>
            <InputElement
              id="imageUrl"
              type="text"
              placeholder="Enter the Image URL"
              value={imageUrl}
              onChange={this.onChangeImageUrl}
            />
          </InputContainer>

          <InputContainer>
            <Label htmlFor="topText">Top Text</Label>
            <InputElement
              id="topText"
              type="text"
              placeholder="Enter the Top Text"
              value={topText}
              onChange={this.onChangeTopText}
            />
          </InputContainer>

          <InputContainer>
            <Label htmlFor="bottomText">Bottom Text</Label>
            <InputElement
              id="bottomText"
              type="text"
              placeholder="Enter the Bottom Text"
              value={bottomText}
              onChange={this.onChangeBottomText}
            />
          </InputContainer>

          <InputContainer>
            <Label htmlFor="fontSize">Font Size</Label>
            <Select
              name="fontSize"
              id="fontSize"
              value={fontSize}
              onChange={this.onChangeFont}
            >
              {fontSizesOptionsList.map(each => (
                <option key={each.optionId} value={each.optionId}>
                  {each.displayText}
                </option>
              ))}
            </Select>
          </InputContainer>
          <GenerateButton type="submit">Generate</GenerateButton>
        </FormElement>

        {isMemeShow && (
          <MemeImageContainer data-testid="meme" imageUrl={imageUrl}>
            <MemeText fontSize={fontSize}>{topText}</MemeText>
            <MemeText fontSize={fontSize}>{bottomText}</MemeText>
          </MemeImageContainer>
        )}
      </AppContainer>
    )
  }
}

export default MemeGenerator
