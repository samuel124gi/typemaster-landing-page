import About from "./About";
import Footer from "./Footer";
import Hero from "./Hero";
import Properties from "./Properties";
import { MainContainer, TopContainer } from "./styles";

const Main = () => {
  return (
    <MainContainer>
      <TopContainer>
        <Hero />
        <About />
      </TopContainer>
      <Properties />
      <Footer />
    </MainContainer>
  );
};

export default Main;
