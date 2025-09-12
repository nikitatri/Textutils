import logo from "./logo.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";

function App() {
  return (
    <>
     <Navbar/>
     <TextForm heading="Enter your suggestions!"/>
    </>
  );
}

export default App;
