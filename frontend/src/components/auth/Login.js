
import React, { useState } from "react";
import {
  auth,
  provider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "../../firebase";
import { useNavigate, useLocation } from "react-router-dom"; // Import useNavigate & useLocation
import loginimg from "../../Assets/login.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [message, setMessage] = useState("");
  
  const navigate = useNavigate(); // Initialize navigate for redirection
  const location = useLocation(); // Capture previous location

  // Sign in with Google and Redirect
  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, provider);
      alert("Login successful!");
      const from = location.state?.from || "/"; // Redirect to where user came from or home
      navigate(from, { replace: true });
    } catch (e) {
      alert(e.message);
    }
  };

  // Sign in with Email/Password and Redirect
  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      const from = location.state?.from || "/"; // Redirect to previous page or home
      navigate(from, { replace: true });
    } catch (e) {
      alert(e.message);
    }
  };

  // Register User
  const registerUser = async (e) => {
    e.preventDefault();
    try {
      
      navigate("/register"); // Redirect to home
    } catch (e) {
      alert(e.message);
    }
  };

  // Handle Password Reset
  const handlePasswordReset = async (e) => {
    e.preventDefault();
    try {
      await sendPasswordResetEmail(auth, resetEmail);
      setMessage("Password reset link sent! Check your email.");
    } catch (e) {
      setMessage("Error: " + e.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f5e7d6] bg-center">
      <div className="hidden lg:flex w-1/2 h-full bg-cover bg-no-repeat">
        <img src={loginimg} alt="logo" />
      </div>
      <div className="flex flex-col w-[25rem] px-10 mx-5 lg:mx-20 max-w-md bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-center">
          <h1 className="text-black font-bold text-2xl sm:text-3xl md:text-4xl text-center">
            The voice of <span className="font-bold text-red-950">Common Man</span>
          </h1>
        </div>
        <div className="flex flex-col justify-center mt-2 text-center">
          <p className="text-gray-500 font-medium">Where Questions Find Answers, And Justice Finds A Voice</p>
        </div>

        <div className="flex flex-col mt-4">
          <div className="flex flex-col flex-1 p-4">
            <div className="flex items-center p-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-200" onClick={signInWithGoogle}>
              <img className="h-6 mr-3" src="https://media-public.canva.com/MADnBiAubGA/3/screen.svg" alt="Google" />
              <p className="text-sm">Continue With Google</p>
            </div>
          </div>

          <div className="flex flex-col flex-1 p-4">
            {isResettingPassword ? (
              // Password Reset Form
              <div>
                <h4 className="text-lg font-semibold mb-4">Reset Password</h4>
                <div className="flex flex-col space-y-4">
                  <input
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    type="email"
                    placeholder="Enter your email"
                    className="p-3 w-full bg-gray-100 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500"
                  />
                  <button onClick={handlePasswordReset} className="px-4 py-2 bg-blue-500 text-white rounded-md font-bold hover:bg-blue-600">
                    Send Reset Link
                  </button>
                  <p className="text-center mt-4">{message}</p>
                </div>
                <p onClick={() => setIsResettingPassword(false)} className="text-sm text-blue-500 cursor-pointer mt-4 text-center">
                  Back to Login
                </p>
              </div>
            ) : (
              // Login Form
              <div>
                <h4 className="text-lg font-semibold mb-4">Login</h4>
                <div className="flex flex-col space-y-4">
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="Email"
                    className="p-3 w-full bg-gray-100 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Password"
                    className="p-3 w-full bg-gray-100 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center justify-between mt-4">
                  <small onClick={() => setIsResettingPassword(true)} className="text-gray-500 cursor-pointer hover:text-blue-500">
                    Forgot Password?
                  </small>
                  <button onClick={handleSignIn} className="px-4 py-2 bg-blue-500 text-white rounded-md font-bold hover:bg-blue-600">
                    Login
                  </button>
                </div>
                <button onClick={registerUser} className="px-4 py-2 mt-4 bg-green-500 text-white rounded-md font-bold hover:bg-green-600">
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

