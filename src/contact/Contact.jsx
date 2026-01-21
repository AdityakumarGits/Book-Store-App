import Navbar from "../component/Navbar"
import Footer from "../component/Footer"
import Contacts from "../component/Contacts"

const Contact = () => {
  return (
    <>
    <div>
      <Navbar />
      <div className="min-h-screen">
        <Contacts />
      </div>
      <Footer />
    </div>
    </>
  )
}

export default Contact
