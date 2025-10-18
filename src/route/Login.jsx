import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Login.css";
import { loginwithemailandpassword, auth } from "../Firebase/utils.js";
import Logout from "./Logout"; // added import

function Login() {
  let [contact, setcontact] = useState({
    email: "",
    password: "",
  });
  const { email, password } = contact;
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [user, setUser] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setcontact((preValue) => ({
      ...preValue,
      [name]: value,
    }));
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const res = await loginwithemailandpassword(email, password);
      setSuccess("Account exists. Login successful!");
      setcontact({ email: "", password: "" });
      setUser(res.user);
    } catch (err) {
      setError("Account does not exist or password is incorrect.");
    }
  }

  async function handleLogout() {
    setError("");
    setSuccess("");
    try {
      if (typeof auth.signOut === "function") {
        await auth.signOut();
      } else if (typeof auth === "function") {
        // fallback - no-op
      }
      setUser(null);
      setSuccess("");
      setcontact({ email: "", password: "" });
    } catch (err) {
      setError("Failed to logout. Try again.");
    }
  }

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="login-box">
      <h2>Login</h2>

      {/* show dashboard + logout when user is signed in */}
      {user ? (
        <Logout user={user} onLogout={handleLogout} />
      ) : null}

      {/* show messages */}
      {error && <div className="error-msg">{error}</div>}
      {success && <div className="success-msg">{success}</div>}

      {/* only show login form when not logged in */}
      {!user && (
        <>
          <form onSubmit={handleLoginSubmit}>
            <label htmlFor="login-email">Your email</label>
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="Email"
              value={email}
              onChange={handleChange}
              required
              className="input-box"
            />
            <label htmlFor="login-password">Your password</label>
            <input
              id="login-password"
              type="password"
              name="password"
              placeholder="Password"
              value={password}
              onChange={handleChange}
              required
              className="input-box"
            />
            <button type="submit" className="btn">
              Login
            </button>
          </form>

          <Link to="/signup" className="btn link-btn">
            Sign up
          </Link>
        </>
      )}
    </div>
  );
}

export default Login;
