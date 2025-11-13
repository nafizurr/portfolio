import './App.css'
import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { Contact } from "./components/Contact"
import { Projects } from "./components/Projects"
import {useState, useEffect} from "react"

function App() {

  const [isLoaded, setisLoaded] = useState(false)

  //nothing in dependency array so will immediately render
  useEffect(() => {
    setisLoaded(true)
  }, [])

  return (
    <div className = {`app ${isLoaded ? "loaded" : ""}`}>
      <Navbar/>

      <Hero/>
      <Projects/>
      <Contact/>

      <>
        <p> &copy; 2025 Nafizur. All rights reserved</p>
      </>
    </div>
  )
}

export default App
