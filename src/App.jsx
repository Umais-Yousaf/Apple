
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import ProductViewer from './components/ProductViewer'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import Showcase from "./components/Showcase.jsx"
import Performance from "./components/Performance.jsx"
import  Features  from "./components/Features.jsx"
import Hightlight from './components/Hightlight.jsx'
import Footer from './components/Footer.jsx'







gsap.registerPlugin(ScrollTrigger)

const App = () => {
  return (
    <div>
     <NavBar/>
     <Hero/>
     <ProductViewer/>
     <Showcase />
    <Performance/>
    <Features/>
    <Hightlight/>
    <Footer/>
   
   
    
    
    
    </div>
  )
}

export default App
