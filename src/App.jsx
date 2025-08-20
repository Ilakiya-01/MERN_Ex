// App.jsx
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Learnings from "./components/Learnings"; // ✅ updated
import Projects from "./components/Projects";
import Volunteering from "./components/Volunteering";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";

import "./index.css";

function App() {
  return (
    <>
      <Navbar />
      <main className="font-sans bg-gradient-to-b from-white via-blue-100 to-purple-100">
        <Home />
        <About />
        <Education />
        <Learnings />
        <Projects />
        <Volunteering />
        <Certificates />
        <Contact />
      </main>
    </>
  );
}

export default App;
