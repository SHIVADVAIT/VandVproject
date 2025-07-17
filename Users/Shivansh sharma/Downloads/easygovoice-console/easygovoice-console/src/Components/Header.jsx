import React, { useState, useRef, useEffect } from 'react';
import { Menu, Bell, User, AlignJustify, Settings, LogOut, UserCircle, X } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import {getUserDataFromToken} from "../utils/userDetails"
import { apiCall } from '../services/authService';

const Header = ({ toggleSidebar, sidebarOpen }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
      const [loading, setLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [profileData, setProfileData] = useState({
      name: '',
      email: '',
      mobile: '',
      city: '',
      state: '',
      pincode: '',
      company: 'Manthan It Solutions'
    });

    const navigate = useNavigate();
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleMenuItemClick = (action) => {
        setIsDropdownOpen(false);

        switch (action) {
            case 'profile':
                navigate('/profile');
                break;
            case 'settings':
                  navigate('/change-password');
                break;
            case 'logout':
                setIsLogoutModalOpen(true);
                break;
            default:
                break;
        }
    };

    const handleLogout = () => {
        console.log('Logging out user...');

        // Clear localStorage completely
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('userCredentials');
        localStorage.removeItem('user_cred');
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');

        // Clear sessionStorage as well
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');

        sessionStorage.removeItem('user_cred');

        // Optional: Clear all localStorage and sessionStorage
        // localStorage.clear();
        // sessionStorage.clear();

        // Clear component state


        console.log('All storage cleared successfully');
        console.log('LocalStorage after clear:', localStorage.length === 0 ? 'Empty' : 'Still has items');


        navigate("/")
        // Close the modal
        setIsLogoutModalOpen(false);





    }




      useEffect(() => {
        const fetchProfileData = async () => {
          try {
            setLoading(true);
            const { userId, adminId } = getUserDataFromToken();
            
            // Store userIds in state to avoid calling getUserDataFromToken again
           
    
            if (!userId || !adminId) {
              console.error('Missing userId or adminId');
              return;
            }
    
            let response = await apiCall({
              endpoint: "api/auth/profile-data",
              method: "POST",
              payload: { userId: userId, adminId: adminId },
            });
    
            if (response.success) {
              setProfileData(response.data);
          
            } else {
              console.error('Failed to fetch profile data:', response.message);
            }
          } catch (error) {
            console.error('Error fetching profile data:', error);
          } finally {
            setLoading(false);
          }
        };
    
        fetchProfileData();
      }, [getUserDataFromToken]);
    


    const closeLogoutModal = () => {
        setIsLogoutModalOpen(false);
    };

    if (!isLoggedIn) {
        return (
            <div className="bg-white shadow-md z-10 p-4 text-center">
                <p className="text-gray-600">You have been logged out. Please refresh to login again.</p>
            </div>
        );
    }

    return (
        <>
            <header className="bg-white shadow-md z-10">
                <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center">
                        <button
                            onClick={toggleSidebar}
                            className="p-2 rounded-md text-gray-500 hover:text-gray-900 focus:outline-none flex items-center cursor-pointer"
                            aria-label="Toggle sidebar"
                        >
                            <AlignJustify size={24} />
                        </button>
                        <div className="ml-4">
                            <h1 className="text-[15px]  text-gray-800">Welcome,{profileData.name}</h1>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="p-1 rounded-full text-gray-500 hover:text-gray-900 focus:outline-none relative">
                            <Bell size={20} />
                            <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
                        </button>

                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={toggleDropdown}
                                className="flex items-center p-1 rounded-full text-gray-500 hover:text-gray-900 focus:outline-none"
                            >
                                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                                    <User size={18} className="text-blue-800" />
                                </div>
                            </button>

                            {/* Dropdown Menu */}
                            {isDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                                    <div className="px-4 py-3 border-b border-gray-100">
                                        <p className="text-sm font-medium text-gray-900">{profileData.name}</p>
                                        <p className="text-xs text-gray-500">{profileData.email}</p>
                                    </div>
                                    <button
                                        onClick={() => handleMenuItemClick('profile')}
                                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                                    >
                                        <UserCircle size={16} className="mr-3" />
                                        Profile
                                    </button>
                                    <button
                                        onClick={() => handleMenuItemClick('settings')}
                                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                                    >
                                        <Settings size={16} className="mr-3" />
                                        Settings
                                    </button>
                                    <hr className="my-1" />
                                    <button
                                        onClick={() => handleMenuItemClick('logout')}
                                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors duration-200"
                                    >
                                        <LogOut size={16} className="mr-3" />
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Logout Confirmation Modal */}
            {isLogoutModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Confirm Logout</h3>
                            <button
                                onClick={closeLogoutModal}
                                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <p className="text-gray-600 mb-6">
                            Are you sure you want to logout? You will need to login again to access your account.
                        </p>

                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={closeLogoutModal}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors duration-200"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors duration-200"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Header;