import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import { apiCall, LoginUser } from '../services/authService';
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Logo from "../assets/logo.png"


const Login = () => {
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isStatus, setStatus] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {

            if (!userId || !password) {
                toast.warning("Please fill all required field");
                return;
            }

            const payload = { username: userId, password }
            const response = await LoginUser({ payload })
            if (response.success) {
                localStorage.setItem('user_cred', JSON.stringify(response));
                if (response.user.userType === "admin") {
                    navigate('/click2call/dashboard')
                } else if (response.user.userType === "user") {
                    navigate("/user-dashboard")
                } else if (response.user.userType === "superadmin") {
                    navigate("/super-admin")
                }


                
            } else {
                toast.error('No role type found')
            }
        }

        catch (error) {
            console.log("Error on user login: ", error);
            toast.error(error?.response?.data?.error || "Network Error");
        } finally {
            setIsLoading(false);
        }

    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };






    useEffect(() => {
        const fetchIPAndStatus = async () => {
            try {
          
               
                const response = await apiCall({
                    endpoint: 'api/auth/login_account_status',
                    method: 'POST'
                });

                setStatus(response?.status); // assuming response.status is "allowed" or "suspended"
            } catch (error) {
                console.error('Error:', error.response);
        setStatus(error.response.data.status)
            } finally {
               
            }
        };

        fetchIPAndStatus();
    }, []);


    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4 relative overflow-hidden">
            <ToastContainer position="top-right" autoClose={3000} />
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gradient-to-br from-emerald-400/20 to-teal-400/20 blur-3xl"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gradient-to-tr from-teal-400/20 to-green-400/20 blur-3xl"></div>
            </div>
            <div className="relative w-full max-w-md">
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
                    <div className="px-8 pt-8 pb-6 text-center">
                        {/* <div className="mx-auto w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                            <User className="w-8 h-8 text-white" />
                        </div> */}
                        <img src={Logo} alt="Logo" className="mx-auto w-20 h-20 mb-4  shadow-sm object-cover" />
                        <h1 className="text-2xl font-bold text-gray-800 mb-2">Manthan IT Solutions</h1>
                        <p className="text-gray-600 text-sm">Sign in to your account to continue</p>
                    </div>

 


                    {isStatus === "suspended" ? (
                      <div className="px-8 pb-8 space-y-6 text-center">
                        <div className="space-y-2">
                            <h2 className="text-xl font-bold text-red-600">Account Temporarily Suspended</h2>
                            <p className="text-gray-700">
                                Your account has been temporarily locked due to multiple failed login attempts.
                                This is a security measure to protect your account from unauthorized access.
                            </p>
                            <p className="text-sm text-gray-500">
                                Please try again after some time or contact our support team to regain access.
                            </p>
                        </div>
                    </div>
                    ) :  <div className="px-8 pb-8 space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="userId" className="block text-sm font-semibold text-gray-700">
                                    User ID
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type="text"
                                        id="userId"
                                        value={userId}
                                        onChange={(e) => setUserId(e.target.value)}
                                        className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50/50 hover:bg-white focus:bg-white"
                                        placeholder="Enter your user ID"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50/50 hover:bg-white focus:bg-white"
                                        placeholder="Enter your password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={togglePasswordVisibility}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
                                    >
                                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember-me"
                                        name="remember-me"
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className="h-4 w-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                                    />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                                        Remember me
                                    </label>
                                </div>
                                <Link to={"/forgot-password"}>
                                    <button
                                        type="button"
                                        className="text-sm font-semibold text-emerald-600 hover:text-emerald-500 transition-colors duration-200"
                                    >
                                        Forgot password?
                                    </button>
                                </Link>

                            </div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                onClick={handleSubmit}
                                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-white font-semibold bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                                        Signing In...
                                    </>
                                ) : (
                                    'Sign In'
                                )}
                            </button>
                        </div>
                    }


                </div>

                <div className="mt-8 text-center">
                    <p className="text-xs text-gray-500">
                        By signing in, you agree to our{' '}
                        <button className="underline hover:text-gray-700 transition-colors duration-200">
                            Terms of Service
                        </button>{' '}
                        and{' '}
                        <button className="underline hover:text-gray-700 transition-colors duration-200">
                            Privacy Policy
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;