
import Navbar from '../component/Navbar'
import Course from '../component/course'
import Footer from '../component/Footer'


const Courses = () => {


  return (
    <>
    <div>
        <Navbar />
       <div className='min-h-screen'>
         <Course />
       </div>
        <Footer />
            
    </div>
    </>
  )
}

export default Courses
