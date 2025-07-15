// src/App.jsx
import ReactFullpage from "@fullpage/react-fullpage";
import Slide1 from "../components/Slide1";
import Slide2 from "../components/Slide2";
import Slide3 from "../components/Slide3";
import Slide4 from "../components/Slide4";
import Slide5 from "../components/Slide5";

function App() {
  return (
    <ReactFullpage
      scrollingSpeed={800}
      anchors={["firstPage", "secondPage", "thirdPage", "fourthPage","fifthPage"]}
      navigation={true}

      render={() => {
        return (
          <ReactFullpage.Wrapper>
            <Slide1 />
            <Slide2 />
            <Slide3 />
            <Slide4 />
            <Slide5/>
          </ReactFullpage.Wrapper>
        );
      }}
    />
  );
}

export default App;
