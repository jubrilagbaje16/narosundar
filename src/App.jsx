import {BrowserRouter, Routes, Route} from "react-router-dom"
import { Homepage } from "./pages/Homepage"
import  About from "./pages/About"
import  Service from "./pages/Service"
import  Blog from "./pages/Blog"
import  Gallery from "./pages/Gallery"
import  Contact from "./pages/Contant"
import Layout from "./Layout/Layout"

function App() {
  return (
<BrowserRouter>
<Routes>
  <Route path="/" element={<Layout/>}>
  <Route index element={<Homepage/>}/>
  <Route path="/about" element={<About/>}/>
  <Route path="/service" element={<Service/>}/>
  <Route path="/blog" element={<Blog/>}/>
  <Route path="/gallery" element={<Gallery/>}/>
  <Route path="/contact" element={<Contact/>}/>
  </Route>
</Routes>
</BrowserRouter>
  )
}

export default App
