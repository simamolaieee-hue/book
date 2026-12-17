import { BrowserRouter, Route, Routes } from "react-router-dom"
import Book from "./Pages/Book"
import Home from "./Pages/Home"
import Fiction from "./Pages/BookComponent/Fiction"
import Classics from "./Pages/BookComponent/Classics"
import Poetry from "./Pages/BookComponent/Poetry"
import Essays from "./Pages/BookComponent/Essays"
import Footer from "./Footer"
import BookDetail from "./Pages/BookDetail"
import Contact from "./Pages/Contact"
import Header from "./Header/Header"
import About from "./Header/About"
import Component from "./Main/Component"
function App(){
  return(
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
       <Route path="/" element={<Component/>}/>
       <Route path="/aboutus" element={<About/>}/>
     <Route path="/book" element={<Book/>}>
      <Route path="fiction" element={<Fiction/>}/>
      <Route path="classics" element={<Classics/>}/>
      <Route path="poetry" element={<Poetry/>}/>
      <Route path="essays" element={<Essays/>}/>
      </Route>
       <Route path="/book/:id" element={<BookDetail/>}/>
       <Route path="/contact" element={<Contact/>}/>
    </Routes>
     <Footer/>
    </BrowserRouter>
    </>
  )
}
export default App
