import Header from "../Header";
import {
  Button,
  Container,
  Description,
  Heading,
  Image,
  ImageContainer,
  InnerContainer,
  MainContainer,
  TextContainer,
  Title,
  TopTextContainer,
} from "./styles";

const Hero = () => {
  return (
    <MainContainer>
      <Header />
      <InnerContainer>
        <TextContainer>
          <TopTextContainer>
            <Heading>
              Typemaster <br />
              Keyboard
            </Heading>
            <Title>
              Improve your productivity and gaming without breaking the bank.
              Upgrade to a high quality mechanical typing experience.
            </Title>
          </TopTextContainer>
          <Container>
            <Button aria-label="click to pre order">Pre-order now</Button>
            <Description>Release on 5/27</Description>
          </Container>
        </TextContainer>
        <ImageContainer>
          <Image alt="keyboard-img" />
        </ImageContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Hero;
