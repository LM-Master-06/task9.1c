import { useState } from "react";
import { Link } from "react-router-dom";
import "./Signup.css";
import {
  signupwithemailandpassword,
  createUserDoc,
} from "../Firebase/utils.js";
import { doc, updateDoc, db } from "../Firebase/utils.js";

function Signup() {
  const [contact, setContact] = useState({
    displayName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const { displayName, email, password, confirmPassword } = contact;
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setContact((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSignupSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      const res = await signupwithemailandpassword(email, password);
      await createUserDoc(res.user, { displayName });
      // Add lastLogin field after signup
      const userRef = doc(db, "users", res.user.uid);
      await updateDoc(userRef, {
        lastLogin: new Date().toString(),
      });
      setSuccess("Signup successful! You can now login.");
      setContact({
        displayName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="signup-box">
      <h2 className="signup-title">Create a DEVDeakin Account</h2>
      {error && <div className="error-msg">{error}</div>}
      {success && <div className="success-msg">{success}</div>}
      <form onSubmit={handleSignupSubmit}>
        <label htmlFor="signup-name">Name*</label>
        <input
          id="signup-name"
          type="text"
          name="displayName"
          placeholder="Name"
          value={displayName}
          onChange={handleChange}
          required
          className="input-box"
        />
        <label htmlFor="signup-email">Email*</label>
        <input
          id="signup-email"
          type="email"
          name="email"
          placeholder="Email"
          value={email}
          onChange={handleChange}
          required
          className="input-box"
        />
        <label htmlFor="signup-password">Password*</label>
        <input
          id="signup-password"
          type="password"
          name="password"
          placeholder="Password"
          value={password}
          onChange={handleChange}
          required
          className="input-box"
        />
        <label htmlFor="signup-confirm">Confirm password*</label>
        <input
          id="signup-confirm"
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={handleChange}
          required
          className="input-box"
        />
        <button type="submit" className="btn">
          Create
        </button>
      </form>
      <Link to="/login" className="btn link-btn">
        Back to Login
      </Link>
    </div>
  );
}

export default Signup;
