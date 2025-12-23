import { Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import NotFound from "./Components/NotFound";
import Nav from "./Components/Nav";
import Contact from "./Components/Contact";
import './App.css'



function App() {

  return (
    <>
    <Nav/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>

      <Route path="*" element={<NotFound/>}/>

    </Routes>

      
    </>
  )
}

export default App
