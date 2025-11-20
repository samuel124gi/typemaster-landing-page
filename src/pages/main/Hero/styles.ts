import styled from "@emotion/styled";
import colors from "../../../styles/colors";

import desktopImage from "../../../assets/images/desktop/image-keyboard.jpg";
import tabletImage from "../../../assets/images/tablet/image-keyboard.jpg";
import mobileImage from "../../../assets/images/mobile/image-keyboard.jpg";
export const MainContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 50px;
`;
export const InnerContainer = styled.div`
  display: flex;
  align-items: center;
  width: 90%;
  max-width: 90%;
  justify-content: space-between;
  gap: 60px;
  @media (max-width: 600px) {
    display: grid;
    gap: 64px;
  }
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  max-width: 380px;
`;
export const TopTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;
export const Heading = styled.h1`
  font-size: 56px;
  text-transform: uppercase;
  line-height: 56px;
  letter-spacign: 0px;
  font-weight: 900;

  @media (max-width: 992px) {
    font-size: 48px;
    line-height: 48px;
  }

  @media (max-width: 600px) {
    font-size: 32px;
    line-height: 32px;
  }
`;
export const Title = styled.h1`
  font-size: 18px;
  line-height: 26px;
  letter-spacign: 0px;
  color: ${colors.primary02};
  font-weight: 500;
  @media (max-width: 992px) {
    font-size: 16px;
    line-height: 24px;
  }

  @media (max-width: 600px) {
    font-size: 14px;
    line-height: 22px;
  }
`;
export const Description = styled.h1`
  font-size: 18px;
  line-height: 26px;
  letter-spacign: 0px;
  color: ${colors.primary02};
  font-weight: bold;
  text-transform: uppercase;
  @media (max-width: 992px) {
    font-size: 16px;
    line-height: 24px;
  }

  @media (max-width: 600px) {
    font-size: 14px;
    line-height: 22px;
  }
`;
export const Container = styled.div`
  display: flex;
  gap: 40px;
  align-items: center;
`;
export const ImageContainer = styled.div`
  width: 540px;
  height: 480px;
  align-items: center;
  overflow: hidden;
  border-radius: 10px;
  @media (max-width: 762px) {
    width: 100%;
    height: 500px;
  }
  @media (max-width: 600px) {
    width: 100%;
    height: 500px;
  }
`;
export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  content: url(${desktopImage});
  @media (max-width: 762px) {
    content: url(${tabletImage});
  }

  @media (max-width: 601px) {
    content: url(${mobileImage});
  }
`;
export const Button = styled.button`
  display: flex;
  width: 170px;
  align-items: center;
  justify-content: center;
  background: ${colors.secondary01};
  border-radius: 8px;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0px;
  font-weight: bold;
  color: ${colors.white};
  border: none;
  height: 56px;
  text-transform: uppercase;
  cursor: pointer;
  &:hover {
    background: ${colors.secondary02};
  }
`;
