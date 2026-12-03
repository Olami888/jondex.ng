import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Portfolio from "./Pages/Portfolio";
import About from "./Pages/About";
import Log from "./Pages/Log";
import Service from "./Pages/Service";
import Profile from "./Pages/Profile";


function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/"element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/log" element={<Log />} />
          <Route path="/service" element={<Service />} />
          <Route path="/profile" element={<Profile />} />

        </Routes>
      </Router>
    </>
  );
}

export default App;