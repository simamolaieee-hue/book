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
function App(){
  return(
    <>
    <BrowserRouter>
    <Routes>
       <Route path="/" element={<Home/>}/>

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
