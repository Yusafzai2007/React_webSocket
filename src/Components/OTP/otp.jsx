import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { otp_data } from "../Services/User/userService";

function Otp() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  // Redirect if no email
  React.useEffect(() => {
    if (!email) {
      navigate("/signup");
    }
  }, [email, navigate]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;
    
    // Clear error when user starts typing
    if (error) setError("");

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      document.getElementById(`otp${index + 1}`).focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const otpValue = otp.join("");

    if (otpValue.length !== 4) {
      setError("Please enter a 4-digit OTP");
      return;
    }

    if (!email) {
      setError("Email not found. Please try signing up again.");
      return;
    }

    try {
      setLoading(true);

      const data = await otp_data({
        email,
        otp: otpValue,
      });

      console.log("OTP Response:", data);

      // Show success message
      alert("OTP verified successfully! Redirecting to login...");

      // Navigate to login page
      navigate("/login", { 
        state: { 
          message: "OTP verified successfully! Please login." 
        }
      });
    } catch (error) {
      console.error("OTP Error:", error);
      
      // Better error messages based on status
      if (error.message.includes("500")) {
        setError("Server error. Please try again later.");
      } else if (error.message.includes("401") || error.message.includes("403")) {
        setError("Invalid OTP. Please check and try again.");
      } else if (error.message.includes("404")) {
        setError("Email not found. Please sign up again.");
      } else if (error.message.includes("timeout") || error.message.includes("Network")) {
        setError("Network error. Please check your connection.");
      } else {
        setError(error.message || "OTP verification failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setOtp(["", "", "", ""]);
    setError("");
    document.getElementById("otp0")?.focus();
  };

  const handleResendOTP = async () => {
    if (!email) {
      setError("Email not found. Please try signing up again.");
      return;
    }

    try {
      setResendLoading(true);
      setResendMessage("");
      setError("");

      // Call your resend OTP API here
      // const response = await resend_otp({ email });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setResendMessage("OTP resent successfully! Please check your email.");
      
      // Clear OTP fields
      setOtp(["", "", "", ""]);
      document.getElementById("otp0")?.focus();
      
      // Auto clear success message after 5 seconds
      setTimeout(() => setResendMessage(""), 5000);
    } catch (error) {
      console.error("Resend OTP Error:", error);
      setError("Failed to resend OTP. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-50 p-4 relative overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="w-full max-w-lg bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-10 border border-white/40 relative z-10 transform transition-all duration-300 hover:shadow-3xl">
          <div className="text-center mb-8">
            {/* Icon */}
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mb-4 shadow-inner">
              <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>

            <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
              OTP <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Verification</span>
            </h1>

            <p className="text-gray-500 text-sm mt-2 font-medium">
              Enter the 4-digit code sent to your device
            </p>

            {email && (
              <div className="mt-3 inline-flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100 shadow-sm">
                <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
                <span className="text-indigo-600 text-sm font-semibold">{email}</span>
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-start gap-2">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Success Message for Resend */}
          {resendMessage && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-600 text-sm flex items-start gap-2">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{resendMessage}</span>
            </div>
          )}

          <form
            className="space-y-8"
            autoComplete="off"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {otp.map((value, index) => (
                <input
                  key={index}
                  id={`otp${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={value}
                  onChange={(e) => handleChange(e.target.value, index)}
                  className={`otp-input bg-white/90 border-2 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200/70 outline-none shadow-md transition-all duration-200 hover:shadow-lg ${
                    value ? 'border-indigo-400 bg-indigo-50/50' : 
                    error ? 'border-red-400 bg-red-50/50' : 'border-gray-200'
                  }`}
                  required
                  autoFocus={index === 0}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !value && index > 0) {
                      document.getElementById(`otp${index - 1}`).focus();
                    }
                  }}
                />
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 active:scale-[0.97] text-white font-semibold rounded-2xl shadow-lg shadow-indigo-200/50 transition-all duration-200 flex items-center justify-center gap-2 text-lg"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Verifying...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Verify OTP
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClear}
                className="text-sm text-gray-400 hover:text-gray-600 underline-offset-2 hover:underline transition-colors flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Clear all
              </button>
            </div>

            <div className="text-center text-sm font-medium text-gray-400 flex items-center justify-center gap-2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Enter the OTP sent to your email
            </div>

            {/* Resend OTP */}
            <div className="text-center">
              <button
                type="button"
                disabled={resendLoading}
                className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors hover:underline disabled:text-gray-400 disabled:cursor-not-allowed"
                onClick={handleResendOTP}
              >
                {resendLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  "Didn't receive OTP? Resend"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <style jsx>{`
        .otp-input {
          width: 4rem;
          height: 5rem;
          text-align: center;
          font-size: 2.25rem;
          font-weight: 600;
          transition: all 0.15s ease;
        }

        .otp-input::-webkit-outer-spin-button,
        .otp-input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }

        .otp-input[type="number"] {
          -moz-appearance: textfield;
        }

        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .shadow-3xl {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }
      `}</style>
    </div>
  );
}

export default Otp;