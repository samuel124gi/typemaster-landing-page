import { Button, MainContainer } from "./styles";
import Logo from "../../../assets/icons/logo.svg";
const Header = () => {
  return (
    <MainContainer>
      <Logo />
      <Button aria-label="click to pre order">PRE-ORDER NOW</Button>
    </MainContainer>
  );
};

export default Header;
