import "./ContactFormStyles.css"; 

function SignupForm() {
  return (
    <div className="from-container">
      <h1>Create Your Account</h1>
      <form>
        <input type="text" placeholder="Username" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <input type="tel" placeholder="Phone Number" required />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default SignupForm;