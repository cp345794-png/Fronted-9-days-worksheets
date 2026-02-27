import React from "react";
import Navabar from "./Component/Navabar";
import Body from "./Component/Body";
import Footer from "./Component/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import Carousel from "./Component/Carousel";
const App = () => {
  return (
    <div>
      <div style={{backgroundColor:"white"}}>
      <Navabar />
      {/* <img src="https://www.barista.co.in/sites/default/files/2026-02/Mailer%20Barita%20500%20cafe%20Website.webp" alt="" style={{height:"60vh",width:"98vw"}} /> */}
      <Carousel />
      <Body />
      <Footer />
    </div>
    </div>
  );
};
export default App;
