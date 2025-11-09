import './App.css';
import Hero3D from './components/Hero3D';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ContactPanel from './components/ContactPanel';
import Footer from './components/Footer';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    document.body.style.overflow = 'auto';
  }, []);

  return (
    <div className="App">
      <Hero3D />
      <About />
      <Skills />
      <Projects />
      <ContactPanel />
      <Footer />
    </div>
  );
}

export default App;
