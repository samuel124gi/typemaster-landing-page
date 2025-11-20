import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  width: 90%;
  max-width: 90%;
  margin: 0px auto;
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`;
export const Heading = styled.h1`
  font-size: 24px;
  text-transform: uppercase;
  line-height: 28px;
  letter-spacing: 0px;
  font-weight: 900;
`;
export const Title = styled.h1`
  font-size: 18px;
  line-height: 26px;
  letter-spacing: 0px;
  color: ${colors.primary02};
  font-weight: 500;
`;

export const ImageContainer = styled.div`
  width: 65px;
  display: flex;
  height: 65px;
  justify-content: center;
  align-items: center;
  border-radius: 16px;
  background: ${colors.secondary01};
`;
