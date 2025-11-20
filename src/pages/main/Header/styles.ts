import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 1100px;
  max-width: 1100px;
  margin: auto;
  height: 100px;
  @media (min-width: 600px) {
    width: 90%;
  }
  @media (max-width: 601px) {
    width: 90%;
  }
  @media (max-width: 768px) {
    width: 90%;
  }
  @media (max-width: 992px) {
    width: 90%;
  }
  @media (max-width: 1200px) {
    width: 90%;
  }
`;
export const Button = styled.button`
  display: flex;
  width: 170px;
  align-items: center;
  justify-content: center;
  background: ${colors.secondary03};
  border-radius: 8px;
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0px;
  font-weight: bold;
  color: ${colors.primary01};
  border: none;
  height: 56px;
  cursor: pointer;
  text-transform: uppercase;
  &:hover {
    color: ${colors.secondary03};
    background: ${colors.primary01};
  }
`;
