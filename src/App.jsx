import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import './App.css'
import Nopage from "./Pages/Nopage";
import Home from "./Pages/Home";
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Nopage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App