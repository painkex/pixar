import { motion } from "framer-motion";
import './App.css';
import Home from "./Home";
import Bio from "./Bio";
import Projects from "./Projects";
import Skills from "./Skills";

function App() {
  return (
    <div className="body">
      <Home/>
      <Bio />
      <Skills />
      <Projects/>
    </div>
  );
}

export default App;
