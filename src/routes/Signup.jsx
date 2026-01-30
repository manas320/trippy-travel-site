import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SignupImg from "../assets/12.jpg"; 
import Footer from "../components/Footer";
import SignupForm from "../components/SignupForm";

function Signup() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero-mid"
        heroImg={SignupImg}
        title="Sign Up"
        btnClass="hide"
      />
      <SignupForm />
      <Footer />
    </>
  );
}

export default Signup;