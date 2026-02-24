import React, { useState } from 'react'
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
function ForgotPassword() {
    const [step,setStep]=useState(1)
    const [email,setEmail]=useState("")
     const [loading, setLoading] = useState(false);
     const [otp,setOtp]=useState("")
     const [newPassword,setNewPassword]=useState("")
     const [confirmPassword,setConfirmPassword]=useState("")
     const navigate=useNavigate()
  return (
    <div className='flex w-full items-center justify-center min-h-screen p-4 bg-linear-to-br from-[#F3E8FF] via-[#E9D5FF] to-[#F3E8FF]'>
        <div className='bg-white rounded-xl shadow-lg w-full max-w-md p-8'>
            <div className='flex items-center gap-4 mb-4'>


            <IoMdArrowRoundBack size={30} className='text-[#9D4EDD] cursor-pointer' onClick={()=>navigate("/signin")}/>

            <h1 className='text-2xl font-bold text-center text-[#9D4EDD]'>Forgot Password</h1>
        </div>
        {step==1 
        && 
        <div>
            <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your Email"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none cursor-pointer"
          />
        </div>
        
        <button
         
          disabled={loading}
          className="w-full font-semibold py-2 rounded-lg text-white transition-all duration-300 hover:scale-[1.02] cursor-pointer disabled:opacity-70"
          style={{
            background: "linear-gradient(90deg, #9D4EDD, #C77DFF)",
            boxShadow: "0 4px 14px rgba(157,78,221,0.4)"
          }}
        >
          {loading ? "Sending OTP..." : "Send OTP"}
        </button>
            </div>}


        {step==2 
        && 
        <div>
            <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-1">
            OTP
          </label>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none"
          />
        </div>
        
        <button
         
          disabled={loading}
          className="w-full font-semibold py-2 rounded-lg text-white transition-all duration-300 hover:scale-[1.02] cursor-pointer disabled:opacity-70"
          style={{
            background: "linear-gradient(90deg, #9D4EDD, #C77DFF)",
            boxShadow: "0 4px 14px rgba(157,78,221,0.4)"
          }}
        >
          {loading ? "Sending OTP..." : "Verify"}
        </button>
            </div>}

        
        {step==3 
        && 
        <div>
            <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-1">
            New Password
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter New Password"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none"
          />
        </div>

            <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-1">
            Confirm Password
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm Password"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none"
          />
        </div>
        
        <button
         
         
          className="w-full font-semibold py-2 rounded-lg text-white transition-all duration-300 hover:scale-[1.02] cursor-pointer disabled:opacity-70"
          style={{
            background: "linear-gradient(90deg, #9D4EDD, #C77DFF)",
            boxShadow: "0 4px 14px rgba(157,78,221,0.4)"
          }}
        >
          Reset Password
        </button>
            </div>}
           
      </div>
    </div>
  )
}

export default ForgotPassword
