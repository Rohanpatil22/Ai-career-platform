import react from 'react'
import { useState } from "react";
import { Link ,useNavigate} from "react-router-dom";
import { useForm, } from 'react-hook-form';
import api from './services/api.js';
import { toast } from "react-toastify";



const Login = () => {
    
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    
    const { register, handleSubmit, formState: { errors,isSubmitting } } = useForm();

  

    const onSubmit = async (data) => {
      
        try {
            console.log("Login Data:", data);

            // API Call Later
            // await axios.post("/api/auth/login", data);

            const res= await api.post("/auth/login", data);
            console.log("Response from server:", res.data);
            // Handle successful login (e.g., redirect, show success message)
            toast.success("Login successful!");
            navigate("/dashboard");

            
        } catch (error) {
            console.log("Inside catch block");
            console.log(error.response);
            toast.error("An error occurred during login.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
                {/* Logo / Heading */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-[#2681B2FF] ">
                        InterviewAI
                    </h1>
                    <p className="mt-2">
                        AI Resume Analyzer & Career Assistant
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)}>
                    {/* Email */}
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                          
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Please enter a valid email",
                                },
                            })}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2681B2FF]"
                               
                            
                            
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="mb-2">
                        <label className="block text-gray-700 font-medium mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter your password"
                               
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 6,
                                        message: "Password must be at least 6 characters",
                                    },
                                })}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-16 focus:outline-none focus:ring-2 focus:ring-[#2681B2FF]"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-3 text-sm text-[#2681B2FF] font-medium"
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Forgot Password */}
                    <div className="flex justify-end mb-6">
                        <button
                            type="button"
                            className="text-sm text-[#2681B2FF] hover:underline"
                        >
                            Forgot Password?
                        </button>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#2681B2FF]  text-white py-3 rounded-lg font-semibold  transition duration-300 disabled:bg-blue-400 cursor-pointer"
                    >
                        {isSubmitting ? "Signing In..." : "Sign In"}
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center my-6">
                    <div className="flex-grow border-t"></div>
                    <span className="mx-4 text-gray-400 text-sm">OR</span>
                    <div className="flex-grow border-t"></div>
                </div>

                {/* Google Login */}
                <button
                    className="w-full border border-gray-300 py-3 rounded-lg hover:bg-[#2681B2FF] hover:text-white transition cursor-pointer"
                >
                    Continue with Google
                </button>

                {/* Sign Up */}
                <p className="text-center text-gray-600 mt-6">
                    Don't have an account?{" "}
                    <Link
                        to="/signup"
                        className="text-[#2681B2FF] font-semibold hover:underline"
                    >
                        Sign Up
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
