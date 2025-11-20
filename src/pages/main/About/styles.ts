import styled from "@emotion/styled";
import colors from "../../../styles/colors";
import mobilePhone from "../../../assets/images/mobile/image-phone-and-keyboard.jpg";
import desktopPhone from "../../../assets/images/desktop/image-phone-and-keyboard.jpg";
import tabletPhone from "../../../assets/images/tablet/image-phone-and-keyboard.jpg";
import mobileGlass from "../../../assets/images/mobile/image-glass-and-keyboard.jpg";
import desktopGlass from "../../../assets/images/desktop/image-glass-and-keyboard.jpg";
import tabletGlass from "../../../assets/images/tablet/image-glass-and-keyboard.jpg";
export const TextContainer = styled.div`
  display: flex;
  gap: 20px;
  flex-direction: column;
  @media (max-width: 1200px) {
    flex-direction: row;
    justify-content: space-between;
  }
  @media (max-width: 922px) {
    flex-direction: row;
    justify-content: space-between;
  }
  @media (max-width: 768px) {
    flex-direction: row;
    display: flex;
    justify-content: space-between;
  }
  @media (max-width: 600px) {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
`;

export const ImagesContainer = styled.div`
  display: flex;
  gap: 30px;
  width: 120%;
`;
export const Heading = styled.h1`
  font-size: 32px;
  text-transform: uppercase;
  line-height: 120%;
  letter-spacing: 0px;
  font-weight: 900;
`;
export const Title = styled.h1`
  font-size: 16px;
  line-height: 26px;
  letter-spacing: 0px;
  color: ${colors.primary02};
  font-weight: 500;
  width: 225px;
  @media (max-width: 1200px) {
    width: 398px;
  }
  @media (max-width: 922px) {
    width: 398px;
  }
  @media (max-width: 768px) {
    width: 350px;
  }
  @media (max-width: 600px) {
    width: 398px;
  }
`;
export const MainContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 90%;
  max-width: 90%;
  margin: auto;
  @media (max-width: 1200px) {
    display: grid;
    gap: 40px;
  }
  @media (max-width: 922px) {
    display: grid;
    gap: 40px;
  }
  @media (max-width: 768px) {
    display: grid;
    gap: 40px;
  }
  @media (max-width: 600px) {
    display: grid;
    gap: 64px;
  }
`;
export const FirstImageContainer = styled.div`
  align-items: center;
  overflow: hidden;
  border-radius: 10px;
  position: relative;
  width: 300px;
  max-width: 300px;
  height: 480px;

  @media (max-width: 1200px) {
    width: 350px;
    max-width: 350px;
  }
  @media (max-width: 768px) {
    max-width: 225px;
    height: 320px;
  }
  @media (max-width: 600px) {
    width: 114px;
    max-width: 114px;
    height: 193px;
  }
`;
export const BackgroundContainer = styled.div`
  position: absolute;
  background: rgba(241, 103, 24, 0.8);
  width: 100%;
  height: 100%;
  z-index: 11;
  top: 0;
`;
export const SecondImageContainer = styled.div`
  align-items: center;
  overflow: hidden;
  border-radius: 10px;
  max-width: 445px;
  height: 480px;
  @media (max-width: 1200px) {
    max-width: 450px;
    max-width: 450px;
  }
  @media (max-width: 768px) {
    width: 380px;
    max-width: 380px;
    max-height: 320px;
  }
  @media (max-width: 600px) {
    width: 290px;
    max-width: 300px;
    height: 193px;
  }
`;
export const GlassImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  content: url(${desktopGlass});

  @media (max-width: 768px) {
    content: url(${tabletGlass});
  }

  @media (max-width: 601px) {
    content: url(${mobileGlass});
  }
`;

export const PhoneImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  content: url(${desktopPhone});

  @media (max-width: 768px) {
    content: url(${tabletPhone});
  }

  @media (max-width: 601px) {
    content: url(${mobilePhone});
  }
`;
