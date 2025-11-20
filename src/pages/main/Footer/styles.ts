import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
  width: 90%;
  max-width: 90%;
  // width: 1100px;
  margin: auto;
  height: 100px;
`;

export const Text = styled.h1`
  font-size: 16px;
  line-height: 26px;
  letter-spacing: 0px;
  color: ${colors.primary02};
  font-weight: 500;
`;
