import {BrowserRouter,Routes,Route} from "react-router-dom"
import Header from "./Header/Header"
import Books from "./Header/Books"
import About from "./Header/About"
import Contact from "./Header/Contact"
import Component from "./Main/Component"
function App() {
 return(
  <>
  <BrowserRouter>
  <Header/>
  <Routes>
    <Route path="/" element={<Component/>}/>
    <Route path="/aboutus" element={<About/>} />
  </Routes>
  </BrowserRouter>
  </>
 )
}
export default App
