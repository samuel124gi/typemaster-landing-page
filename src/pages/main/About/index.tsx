import {
  BackgroundContainer,
  FirstImageContainer,
  Heading,
  PhoneImage,
  ImagesContainer,
  MainContainer,
  SecondImageContainer,
  TextContainer,
  Title,
  GlassImage,
} from "./styles";

const About = () => {
  return (
    <MainContainer>
      <ImagesContainer>
        <FirstImageContainer>
          <PhoneImage alt="image-phone" />
          <BackgroundContainer></BackgroundContainer>
        </FirstImageContainer>
        <SecondImageContainer>
          <GlassImage alt="image-glass-and-keyboard" />
        </SecondImageContainer>
      </ImagesContainer>
      <TextContainer>
        <Heading>
          mechanical <br /> wireless <br />
          Keyboard
        </Heading>
        <Title>
          The Typemaster keyboard boasts top-notch build and practical design.
          It offers a wide variety of switches and keycaps, along with reliable
          wireless connectivity.
        </Title>
      </TextContainer>
    </MainContainer>
  );
};

export default About;
