import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ onAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignup) {
      // Handle signup
      const users = JSON.parse(localStorage.getItem("users")) || [];
      if (users.find(u => u.email === email)) {
        alert("User already exists");
        return;
      }
      users.push({ name, email, password });
      localStorage.setItem("users", JSON.stringify(users));
      const user = { name, email };
      localStorage.setItem("currentUser", JSON.stringify(user));
      onAuth(user);
      alert("Signup successful!");
      navigate("/");
    } else {
      // Handle login
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        const userData = { name: user.name, email: user.email };
        localStorage.setItem("currentUser", JSON.stringify(userData));
        onAuth(userData);
        alert("Login successful!");
        navigate("/");
      } else {
        alert("Invalid credentials");
      }
    }
  };

  return (
    <div className="login-container">
      <video className="login-background-video" autoPlay muted loop>
        <source src="https://pin.it/7GHjWcoCJ" type="video/mp4" />
      </video>
      <div className="login-form">
        <h1>{isSignup ? "Sign Up" : "Welcome!"}</h1>
        <p>{isSignup ? "Create your account to start learning." : "Sign in to continue your learning adventure and access your personalized dashboard."}</p>
        <form onSubmit={handleSubmit}>
          {isSignup && (
            <>
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </>
          )}
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">{isSignup ? "Sign Up" : "Sign In"}</button>
        </form>
        <button className="google-login">Continue with Google</button>
        <button className="forgot-password">Forgot your password?</button>
        <p>{isSignup ? "Already have an account?" : "Don't have an account?"} <button className="signup-link" onClick={() => setIsSignup(!isSignup)}>{isSignup ? "Sign in here" : "Sign up here"}</button></p>
      </div>
    </div>
  );
}

export default Login;
