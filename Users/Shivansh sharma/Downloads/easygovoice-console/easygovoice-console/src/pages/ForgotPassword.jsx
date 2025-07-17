import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiCall } from '../services/authService';

const ForgotPassword = () => {
    const [step, setStep] = useState('userCode');
    const [userCode, setUserCode] = useState('');
    const [otp, setOtp] = useState(['', '', '', '']);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
      const [error, setError] = useState('');
    const otpRefs = useRef([React.createRef(), React.createRef(), React.createRef(), React.createRef()]);

     const navigate = useNavigate();
  const handleUserCodeSubmit = async (e) => {
    e.preventDefault();
    if (!userCode.trim()) return;

    setIsLoading(true);
    try {
        // API call to forgot password endpoint
        const response = await apiCall({
            endpoint: "api/auth/forgot-password",
            method: "POST",
            payload: { userid: userCode }
        });

        if (response.status === 'success') {
            console.log('OTP sent successfully to user code:', userCode);
            setStep('otp');
        } else {
            setError(response.message || 'Failed to send reset instructions');
        }
    } catch (error) {
        console.error('Forgot password error:', error);
        setError(error.message || 'Something went wrong. Please try again.');
    } finally {
        setIsLoading(false);
    }
};


    const handleOtpChange = (index, value) => {
        if (value.length > 1) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        if (value && index < 3) {
            otpRefs.current[index + 1].current.focus();
        }
    };

    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs.current[index - 1].current.focus();
        }
    };

   const handleOtpSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length !== 4) return;

    setIsLoading(true);
    try {
        const response = await apiCall({
            endpoint: "api/auth/verify-otp",
            method: "POST",
            payload: { userid: userCode, otp: otpValue }
        });

        if (response.status === 'success') {
            console.log('OTP verified successfully:', otpValue);
            setStep('newPassword');
        } else {
            setError(response.message || 'OTP verification failed');
        }
    } catch (error) {
        console.error('OTP verification error:', error);
        setError(error.message || 'Something went wrong. Please try again.');
    } finally {
        setIsLoading(false);
    }
};



 const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) return;
    if (newPassword !== confirmPassword) return;
    if (newPassword.length < 6) return;

     const otpValue = otp.join('');

    setIsLoading(true);
    try {
        const response = await apiCall({
            endpoint: "api/auth/reset-password",
            method: "POST",
            payload: { otp:otpValue, newPassword: newPassword }
        });

        if (response.status === 'success') {
            console.log('Password reset successful for user:', userCode);
            setStep('success');
        } else {
            setError(response.message || 'Failed to reset password');
        }
    } catch (error) {
        console.error('Password reset error:', error);
        setError(error.message || 'Something went wrong. Please try again.');
    } finally {
        setIsLoading(false);
    }
};


    const validatePassword = () => {
        if (!newPassword) return null;
        const hasMinLength = newPassword.length >= 6;
        const hasUpper = /[A-Z]/.test(newPassword);
        const hasLower = /[a-z]/.test(newPassword);
        const hasNumber = /\d/.test(newPassword);

        return {
            minLength: hasMinLength,
            hasUpper,
            hasLower,
            hasNumber,
            isValid: hasMinLength && hasUpper && hasLower && hasNumber,
        };
    };

    const resetFlow = () => {
        setStep('userCode');
        setUserCode('');
        setOtp(['', '', '', '']);
        setNewPassword('');
        setConfirmPassword('');
    };

    const resendOtp = () => {
        console.log('Resending OTP to user code:', userCode);
        setOtp(['', '', '', '']);
        setTimeout(() => {
            otpRefs.current[0].current.focus();
        }, 100);
    };



        const handleBackToLogin = () => {
        navigate("/")
    };


    const passwordValidation = validatePassword();
    const passwordsMatch = newPassword && confirmPassword && newPassword === confirmPassword;

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-white px-8 pt-8 pb-6 border-b border-gray-100">
                    <div className="flex justify-center mb-4">
                        <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center">
                            {step === 'success' ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-green-600"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            ) : step === 'newPassword' ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-blue-600"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                                    />
                                </svg>
                            ) : step === 'otp' ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-blue-600"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-blue-600"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                    />
                                </svg>
                            )}
                        </div>
                    </div>
                    <h1 className="text-center text-gray-900 text-2xl font-semibold tracking-tight">
                        {step === 'success'
                            ? 'Password Reset'
                            : step === 'newPassword'
                                ? 'Create New Password'
                                : step === 'otp'
                                    ? 'Verify Code'
                                    : 'Reset Password'}
                    </h1>
                    <p className="text-center text-gray-500 text-sm mt-2">
                        {step === 'success'
                            ? 'Your password has been reset successfully'
                            : step === 'newPassword'
                                ? 'Create a strong password for your account'
                                : step === 'otp'
                                    ? 'Enter the 4-digit code sent to your account'
                                    : 'Enter your user code to receive verification'}
                    </p>
                </div>

                <div className="px-8 py-6">
                    {/* Step 1: User Code Input */}
                    {step === 'userCode' && (
                        <form onSubmit={handleUserCodeSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="userCode" className="block text-sm font-medium text-gray-700">
                                    User Code
                                </label>
                                <input
                                    type="text"
                                    id="userCode"
                                    value={userCode}
                                    onChange={(e) => setUserCode(e.target.value)}
                                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-900 placeholder-gray-400"
                                    placeholder="Enter your user code"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || !userCode.trim()}
                                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <>
                                        <svg
                                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            ></circle>
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            ></path>
                                        </svg>
                                        Sending Code...
                                    </>
                                ) : (
                                    'Send Verification Code'
                                )}
                            </button>
                        </form>
                    )}

                    {/* Step 2: OTP Verification */}
                    {step === 'otp' && (
                        <form onSubmit={handleOtpSubmit} className="space-y-6">
                            <div className="text-center">
                                <p className="text-sm text-gray-600 mb-6">
                                    Code sent to user: <span className="font-medium text-gray-900">{userCode}</span>
                                </p>
                            </div>

                            <div className="space-y-4">
                                <label className="block text-sm font-medium text-gray-700 text-center">
                                    Enter 4-Digit Code
                                </label>
                                <div className="flex justify-center space-x-3">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            id={`otp-${index}`}
                                            type="text"
                                            maxLength={1}
                                            value={digit}
                                            onChange={(e) => handleOtpChange(index, e.target.value)}
                                            onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                            ref={otpRefs.current[index]}
                                            className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                                        />
                                    ))}
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || otp.join('').length !== 4}
                                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <>
                                        <svg
                                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            ></circle>
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            ></path>
                                        </svg>
                                        Verifying...
                                    </>
                                ) : (
                                    'Verify Code'
                                )}
                            </button>

                            <div className="text-center">
                                <p className="text-xs text-gray-500 mb-2">Didn't receive the code?</p>
                                <button
                                    onClick={resendOtp}
                                    className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors duration-200"
                                >
                                    Resend Code
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Step 3: New Password Creation */}
                    {step === 'newPassword' && (
                        <form onSubmit={handlePasswordSubmit} className="space-y-6">
                            <div className="text-center">
                                <p className="text-sm text-gray-600 mb-6">
                                    Verification successful for: <span className="font-medium text-gray-900">{userCode}</span>
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">
                                        New Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            id="newPassword"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            className="block w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-900 placeholder-gray-400"
                                            placeholder="Enter new password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        >
                                            {showPassword ? (
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-5 w-5 text-gray-400"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L8.464 8.464m1.414 1.414L8.464 8.464m5.414 5.414L15.292 15.292"
                                                    />
                                                </svg>
                                            ) : (
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-5 w-5 text-gray-400"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                                    />
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                                    />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label
                                        htmlFor="confirmPassword"
                                        className="block text-sm font-medium text-gray-700"
                                    >
                                        Confirm Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            id="confirmPassword"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="block w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-900 placeholder-gray-400"
                                            placeholder="Confirm new password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        >
                                            {showConfirmPassword ? (
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-5 w-5 text-gray-400"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L8.464 8.464m1.414 1.414L8.464 8.464m5.414 5.414L15.292 15.292"
                                                    />
                                                </svg>
                                            ) : (
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-5 w-5 text-gray-400"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                                    />
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                                    />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Password Requirements */}
                                {newPassword && (
                                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                                        <p className="text-sm font-medium text-gray-700 mb-2">
                                            Password Requirements:
                                        </p>
                                        <div className="grid grid-cols-2 gap-2 text-xs">
                                            <div
                                                className={`flex items-center ${passwordValidation?.minLength ? 'text-green-600' : 'text-gray-400'
                                                    }`}
                                            >
                                                <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                                6+ characters
                                            </div>
                                            <div
                                                className={`flex items-center ${passwordValidation?.hasUpper ? 'text-green-600' : 'text-gray-400'
                                                    }`}
                                            >
                                                <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                                Uppercase letter
                                            </div>
                                            <div
                                                className={`flex items-center ${passwordValidation?.hasLower ? 'text-green-600' : 'text-gray-400'
                                                    }`}
                                            >
                                                <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                                Lowercase letter
                                            </div>
                                            <div
                                                className={`flex items-center ${passwordValidation?.hasNumber ? 'text-green-600' : 'text-gray-400'
                                                    }`}
                                            >
                                                <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                                Number
                                            </div>
                                        </div>
                                        {confirmPassword && (
                                            <div
                                                className={`flex items-center text-xs ${passwordsMatch ? 'text-green-600' : 'text-red-500'
                                                    }`}
                                            >
                                                <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                    <path
                                                        fillRule="evenodd"
                                                        d={
                                                            passwordsMatch
                                                                ? 'M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'
                                                                : 'M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z'
                                                        }
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                                {passwordsMatch ? 'Passwords match' : 'Passwords do not match'}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || !passwordValidation?.isValid || !passwordsMatch}
                                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <>
                                        <svg
                                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            ></circle>
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            ></path>
                                        </svg>
                                        Updating Password...
                                    </>
                                ) : (
                                    'Update Password'
                                )}
                            </button>
                        </form>
                    )}

                    {/* Step 4: Success State */}
                    {step === 'success' && (
                        <div className="text-center space-y-4">
                            <div className="flex justify-center">
                                <div className="h-16 w-16 rounded-full bg-green-50 flex items-center justify-center">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-8 w-8 text-green-600"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900 mb-2">Reset Successful</h2>
                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                    Your password reset request has been processed successfully. You can now proceed
                                    to login with your new credentials.
                                </p>
                            </div>
                            <div className="pt-2">
                                <button
                                    onClick={handleBackToLogin}
                                    className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
                                >
                                    Continue to Login
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                {step !== 'success' && (
                    <div className="px-8 pb-8 pt-4 border-t border-gray-100">
                        <div className="text-center space-y-2">
                            {step === 'otp' && (
                                <button
                                    onClick={resetFlow}
                                    className="text-sm text-gray-500 hover:text-gray-700 transition-colors duration-200 mb-2 block w-full"
                                >
                                    Change User Code
                                </button>
                            )}
                            {step === 'newPassword' && (
                                <button
                                    onClick={() => setStep('otp')}
                                    className="text-sm text-gray-500 hover:text-gray-700 transition-colors duration-200 mb-2 block w-full"
                                >
                                    Back to Verification
                                </button>
                            )}
                            <button
                                onClick={handleBackToLogin}
                                className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4 mr-1"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M10 19l-7-7m0 0l7-7m-7 7h18"
                                    />
                                </svg>
                                Back to Login
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ForgotPassword;