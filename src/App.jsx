import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Homepage from './Newproject/Homepage';
import About from './Newproject/About';
import Skills from './Newproject/Skills';
import Project from './Newproject/Project';
import Contact from './Newproject/Contact';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Homepage/>
      <About/>
      <Skills/>
      <Project/>
      <Contact/>
    </>
  )
}

export default App;