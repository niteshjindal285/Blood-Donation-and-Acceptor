import React from "react";
// import PublicRouter from "./Routes/PublicRoute";
// import { Routers } from './Routes/root';
import { BrowserRouter as Router, Route, Routes} from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Acceptor from "./Pages/Acceptor";
import Donor from "./Pages/Donor";
import Navbar from "./Components/Navbar";
import Login from "./Session/Login";
import RegisterAcceptors from "./Session/RegisterAcceptors";
import RegisterDonor from "./Session/RegisterDonor";

export default function App() {
  return (
    <>
      {/* <Routers/> */}
      <Router>
        <main>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/needblood" element={<Acceptor />} />
            <Route path="/donor" element={<Donor />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registerAcceptor" element={<RegisterAcceptors />} />
            <Route path="/registerDonor" element={<RegisterDonor />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </Router>
    </>
  );
}

