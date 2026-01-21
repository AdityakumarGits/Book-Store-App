import Home from "./home/Home"
import {Route , Routes}from "react-router-dom"
import Courses from "./courses/Courses"
import SignUp from "./component/SignUp"
import Contact from "./contact/Contact"


const App = () => {
  return (
    <>
   <div className="light:bg-white light:text-black"> 
    <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/course" element={<Courses />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/contact" element={<Contact />} />
    </Routes>

   </div>
    </>
  )
} 
export default App
