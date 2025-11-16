import React, { useState } from "react";
import { auth, createUserWithEmailAndPassword } from "../../firebase";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import loginimg from "../../Assets/login.png";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(""); // State for confirm password
  const [errorMessage, setErrorMessage] = useState(""); // For displaying error messages
  const navigate = useNavigate(); // Initialize navigate for redirection

  // Register User
  const registerUser = async (e) => {
    e.preventDefault();

    // Check if password and confirm password match
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }

    try {
      // Create user with email and password
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      alert("Account created successfully!");
      navigate("/"); // Redirect to home page after successful registration
    } catch (e) {
      // Display error message
      setErrorMessage(e.message);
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
            The voice of{" "}
            <span className="font-bold text-red-950">Common Man</span>
          </h1>
        </div>
        <div className="flex flex-col justify-center mt-2 text-center">
          <p className="text-gray-500 font-medium">
            Where Questions Find Answers, And Justice Finds A Voice
          </p>
        </div>

        {/* Registration Form */}
        <div className="flex flex-col mt-4">
          <div className="flex flex-col flex-1 p-4">
            <h4 className="text-lg font-semibold mb-4">Register</h4>
            <div className="flex flex-col space-y-4">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Email"
                className="p-3 w-full bg-gray-100 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Password"
                className="p-3 w-full bg-gray-100 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                type="password"
                placeholder="Confirm Password"
                className="p-3 w-full bg-gray-100 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Display error message if any */}
            {errorMessage && (
              <div className="text-red-500 text-sm mt-2">{errorMessage}</div>
            )}

            <button
              onClick={registerUser}
              className="px-4 py-2 mt-4 bg-green-500 text-white rounded-md font-bold hover:bg-green-600"
            >
              Register
            </button>

            {/* Option to navigate to login */}
            <p className="text-sm text-center mt-4">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-blue-600 cursor-pointer"
              >
                Login here
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
