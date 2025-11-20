import {
  Container,
  Heading,
  ImageContainer,
  MainContainer,
  TextContainer,
  Title,
} from "./styles";
import Bluetooth from "../../../assets/icons/icon-bluetooth.svg";
import Battery from "../../../assets/icons/icon-battery.svg";
import Compatible from "../../../assets/icons/icon-compatible.svg";
import Light from "../../../assets/icons/icon-light.svg";
const items = [
  {
    image: Compatible,
    heading: "HIGHLY COMPATIBLE",
    text: "Easy to use and works well with all major computer brands, gaming consoles and mobile devices. Plug & play, no installation or driver needed.",
  },
  {
    image: Bluetooth,
    heading: "WIRELESS WITH BLUETOOTH",
    text: "Powerful 2.4G RF technology allows you to connect the cordless keyboard from up to 30ft away. Simply plug the unifying receiver into your computer.",
  },
  {
    image: Battery,
    heading: "HIGH CAPACITY BATTERY",
    text: "Equipped with a long-lasting built-in battery, you’ll never have to spend a dime on replaceable ones. Enjoy 40 hours of usage time between charges.",
  },
  {
    image: Light,
    heading: "RGB BACKLIT MODES",
    text: "Choose from 4 backlight brightness levels and adjustable breathing speed. Each key glows intensely in the dark and helps you type in low light conditions.",
  },
];
const Properties = () => {
  return (
    <MainContainer>
      {items.map((item) => {
        return (
          <Container>
            <ImageContainer>
              <item.image />
            </ImageContainer>
            <TextContainer>
              <Heading>{item.heading}</Heading>
              <Title>{item.text}</Title>
            </TextContainer>
          </Container>
        );
      })}
    </MainContainer>
  );
};

export default Properties;
