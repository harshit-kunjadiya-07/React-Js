import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Header from "./components/Header";
import Home from "./components/Home";
import Cards from "./components/Cards";
import Footer from "./components/Footer";
import Feedback from "./components/Feedback";
import "./App.css";


function App() {
  return (
    <>
      <Header />
      <Home />
      <Cards />
      <Feedback />
      <Footer />
    </>
  );
}

export default App;