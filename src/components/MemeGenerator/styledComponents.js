import styled from 'styled-components'

export const AppContainer = styled.div`height:100vh;
weidth:100vw;
display:flex;
flex-direction:row;
margin:5vw;
font-family:Roboto;
font-weight:500;`

export const FormElement = styled.form`height:80%;
width:40%;
display:flex;
flex-direction:column;
`

export const MainHeading = styled.h1`color:#35469c;
font-size:25px;`

export const InputContainer = styled.div`
weidth:100%;
display:flex;
flex-direction:column;
margin-top:10px;
margin-bottom:10px`

export const Label = styled.label`font-size:15px;
color: #7e858e;
`
export const InputElement = styled.input`width:100%;
height:40px;
padding:10px;
border:2px solid #7e858e;
font-size:15px;
margin-top:5px;
border-radius:3px`

export const GenerateButton = styled.button`height:40px;
width:120px;
background-color:#0b69ff;
border:0;
border-radius:05px;
color:white;
font-size:15px;`

export const Select = styled.select`width:100%;
border:2px solid #7e858e;
border-radius:3px;
padding:10px;
height:40px;`

export const MemeImageContainer = styled(
  FormElement,
)`background-image:url(${props => props.imageUrl});
background-size:cover;
width:100%;
height:60vh;
display:flex;
flex-direction:column;
justify-content:space-between;
align-items:center;
margin-left:2vw;
marign-right:5vw;
`
export const MemeText = styled.p`font-size:${props => props.fontSize}px;
color:white;
font-weight:500;
`
