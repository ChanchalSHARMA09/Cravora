import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";



function SignUp() {

  
  const primaryColor = "#9D4EDD";
  const secondaryColor = "#C77DFF";
  const bgGradient = "linear-gradient(135deg, #F3E8FF, #E9D5FF, #F3E8FF)";
  const borderColor = "#E9D5FF";
  const accentColor = "#7B2CBF";

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");

  const handleSignUp = async () => {

    if (!fullName || !email || !password || !mobile) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        { fullName, email, password, mobile, role },
        { withCredentials: true }
      );

      console.log(result.data);

      alert("Signup successful 🎉");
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
          Create your account to get started with delicious food deliveries
        </p>

      
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your Full Name"
            className="w-full rounded-lg px-3 py-3 focus:outline-none focus:ring-2 focus:ring-[#9D4EDD] transition-all duration-300"
            style={{ border: `1px solid ${borderColor}` }}
          />
        </div>

       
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
            Mobile
          </label>
          <input
            type="text"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Enter your Mobile Number"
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

       
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">
            Role
          </label>

          <div className="flex gap-2">
            {["user", "owner", "delivery_boy"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className="flex-1 rounded-lg px-3 py-2 text-center font-medium transition-all duration-300 hover:scale-105 cursor-pointer"
                style={
                  role === r
                    ? {
                        backgroundColor: primaryColor,
                        color: "white",
                        boxShadow: `0 4px 12px ${secondaryColor}`
                      }
                    : {
                        border: `1px solid ${secondaryColor}`,
                        color: accentColor
                      }
                }
              >
                {r}
              </button>
            ))}
          </div>
        </div>

       
        <button
          onClick={handleSignUp}
          disabled={loading}
          className="w-full font-semibold py-2 rounded-lg text-white transition-all duration-300 hover:scale-[1.02] cursor-pointer disabled:opacity-70"
          style={{
            background: "linear-gradient(90deg, #9D4EDD, #C77DFF)",
            boxShadow: "0 4px 14px rgba(157,78,221,0.4)"
          }}
        >
          {loading ? "Signing Up..." : "Sign Up"}
        </button>

       
        <button
          className="w-full mt-4 flex items-center justify-center gap-2 rounded-lg px-4 py-2 transition-all duration-300 hover:shadow-md"
          style={{ border: `1px solid ${borderColor}` }}
        >
          <FcGoogle size={20} />
          <span>Sign up with Google</span>
        </button>

        
        <p
          className="text-center mt-6 cursor-pointer"
          onClick={() => navigate("/signin")}
        >
          Already have an account?{" "}
          <span style={{ color: primaryColor }}>Sign In</span>
        </p>
      </div>
    </div>
  );
}

export default SignUp;