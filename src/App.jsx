import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Footer from "./components/footer";
import BackToTop from "./components/backtotop";

import Home from "./pages/home";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>

      <BackToTop />
      <Footer />

    </BrowserRouter>
  );
}

export default App;
