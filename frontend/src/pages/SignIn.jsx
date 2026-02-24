import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";



function SignIn() {

  
  const primaryColor = "#9D4EDD";
  const secondaryColor = "#C77DFF";
  const bgGradient = "linear-gradient(135deg, #F3E8FF, #E9D5FF, #F3E8FF)";
  const borderColor = "#E9D5FF";
  const accentColor = "#7B2CBF";

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
 
  const [loading, setLoading] = useState(false);

  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async () => {

    if ( !email || !password ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const result = await axios.post(
        `${serverUrl}/api/auth/signin`,
        {email, password},
        { withCredentials: true }
      );

      console.log(result.data);

      alert("Signin successful 🎉");
      navigate("/signin");

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4"
      style={{ background: bgGradient }}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 transition-all duration-300"
        style={{ border: `1px solid ${borderColor}` }}
      >
        <h1
          className="text-3xl font-bold mb-1"
          style={{ color: primaryColor }}
        >
          Cravora
        </h1>

        <p className="text-gray-600 mb-6">
          Sign in to your account to get started with delicious food deliveries
        </p>

      
       

       
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your Email"
            className="w-full rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9D4EDD] transition-all duration-300"
            style={{ border: `1px solid ${borderColor}` }}
          />
        </div>

       
      

      
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your Password"
              className="w-full rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-[#9D4EDD] transition-all duration-300"
              style={{ border: `1px solid ${borderColor}` }}
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-3 text-gray-500 cursor-pointer"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        <div className='text-right mb-4 text-[#9D4EDD] font-medium cursor-pointer' onClick={()=>navigate("/forgot-password")}>
          Forgot password?
        </div>

       
      

       
        <button
          onClick={handleSignIn}
          disabled={loading}
          className="w-full font-semibold py-2 rounded-lg text-white transition-all duration-300 hover:scale-[1.02] cursor-pointer disabled:opacity-70"
          style={{
            background: "linear-gradient(90deg, #9D4EDD, #C77DFF)",
            boxShadow: "0 4px 14px rgba(157,78,221,0.4)"
          }}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>

       
        <button
          className="w-full mt-4 flex items-center justify-center gap-2 rounded-lg px-4 py-2 transition-all duration-300 hover:shadow-md"
          style={{ border: `1px solid ${borderColor}` }}
        >
          <FcGoogle size={20} />
          <span>Sign in with Google</span>
        </button>

        
        <p
          className="text-center mt-6 cursor-pointer"
          onClick={() => navigate("/signup")}
        >
          Want to create an account?{" "}
          <span style={{ color: primaryColor }}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}

export default SignIn;