import React, { useEffect, useState, useCallback } from 'react';
import { User, Mail, Phone, MapPin, Edit2, Save, X, Loader2 } from 'lucide-react';
import { apiCall } from '../services/authService';
import {getUserDataFromToken} from "../utils/userDetails"

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [userIds, setUserIds] = useState({ userId: null, adminId: null });
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    mobile: '',
    city: '',
    state: '',
    pincode: '',
    company: 'Manthan It Solutions'
  });

  const [editData, setEditData] = useState(profileData);
  const [errors, setErrors] = useState({});

 

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setLoading(true);
        const { userId, adminId } = getUserDataFromToken();
        
        // Store userIds in state to avoid calling getUserDataFromToken again
        setUserIds({ userId, adminId });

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
          setEditData(response.data);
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

  const validateForm = () => {
    const newErrors = {};

    if (!editData.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!editData.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!editData.mobile?.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(editData.mobile.replace(/\s/g, ''))) {
      newErrors.mobile = 'Please enter a valid mobile number';
    }

    if (!editData.city?.trim()) {
      newErrors.city = 'City is required';
    }

    if (!editData.state?.trim()) {
      newErrors.state = 'State is required';
    }

    if (!editData.pincode?.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{4,10}$/.test(editData.pincode)) {
      newErrors.pincode = 'Please enter a valid pincode';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(profileData);
    setErrors({});
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setSaving(true);
      // Use stored userIds instead of calling getUserDataFromToken again
      const { userId, adminId } = userIds;

      const updateData = {
        userId: userId,
        adminId: adminId,
        name: editData.name,
        email: editData.email,
        mobile: editData.mobile,
        city: editData.city,
        state: editData.state,
        pincode: editData.pincode,
        company: editData.company || ''
      };

      const response = await apiCall({
        endpoint: "api/auth/update-profile",
        method: "POST",
        payload: updateData,
      });

      if (response.success) {
        setProfileData(editData);
        setIsEditing(false);
        setErrors({});
        alert('Profile updated successfully!');
      } else {
        console.error('Failed to update profile:', response.message);
        alert('Failed to update profile. Please try again.');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('An error occurred while updating profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
    setErrors({});
  };

  const handleInputChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));

    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex items-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-gray-600">Loading profile...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-6 text-white">
          <h1 className="text-2xl font-bold">My Profile</h1>
          <p className="text-sm opacity-80">Manage your personal information</p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Action Buttons */}
          <div className="flex justify-end mb-6">
            {!isEditing ? (
              <button
                onClick={handleEdit}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 transform hover:scale-105"
              >
                <Edit2 className="w-4 h-4 mr-2" />
                Edit Profile
              </button>
            ) : (
              <div className="flex space-x-3">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button
                  onClick={handleCancel}
                  disabled={saving}
                  className="flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200 transform hover:scale-105 disabled:opacity-50"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* Profile Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
                {isEditing ? (
                  <div>
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 ${
                        errors.name ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your name"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                ) : (
                  <div className="flex items-center text-sm text-gray-700">
                    <User className="w-5 h-5 text-blue-500 mr-2" />
                    {profileData.name || 'Not provided'}
                  </div>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                {isEditing ? (
                  <div>
                    <input
                      type="email"
                      value={editData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 ${
                        errors.email ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your email"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                ) : (
                  <div className="flex items-center text-sm text-gray-700">
                    <Mail className="w-5 h-5 text-blue-500 mr-2" />
                    {profileData.email || 'Not provided'}
                  </div>
                )}
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Mobile</label>
                {isEditing ? (
                  <div>
                    <input
                      type="tel"
                      value={editData.mobile}
                      onChange={(e) => handleInputChange('mobile', e.target.value)}
                      className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 ${
                        errors.mobile ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your mobile number"
                    />
                    {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
                  </div>
                ) : (
                  <div className="flex items-center text-sm text-gray-700">
                    <Phone className="w-5 h-5 text-blue-500 mr-2" />
                    {profileData.mobile || 'Not provided'}
                  </div>
                )}
              </div>

              {/* Company */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Company</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.company}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
                    placeholder="Enter your company"
                  />
                ) : (
                  <div className="flex items-center text-sm text-gray-700">
                    <div className="w-5 h-5 bg-blue-100 rounded-full mr-2 flex items-center justify-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    </div>
                    {profileData.company || 'Not provided'}
                  </div>
                )}
              </div>
            </div>

            {/* Address Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                <MapPin className="w-5 h-5 text-blue-500 mr-2" />
                Address
              </h3>

              {/* City */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">City</label>
                {isEditing ? (
                  <div>
                    <input
                      type="text"
                      value={editData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 ${
                        errors.city ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your city"
                    />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                  </div>
                ) : (
                  <span className="text-sm text-gray-700">{profileData.city || 'Not provided'}</span>
                )}
              </div>

              {/* State */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">State</label>
                {isEditing ? (
                  <div>
                    <input
                      type="text"
                      value={editData.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                      className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 ${
                        errors.state ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your state"
                    />
                    {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                  </div>
                ) : (
                  <span className="text-sm text-gray-700">{profileData.state || 'Not provided'}</span>
                )}
              </div>

              {/* Pincode */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Pincode</label>
                {isEditing ? (
                  <div>
                    <input
                      type="text"
                      value={editData.pincode}
                      onChange={(e) => handleInputChange('pincode', e.target.value)}
                      className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 ${
                        errors.pincode ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your pincode"
                    />
                    {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                  </div>
                ) : (
                  <span className="text-sm text-gray-700">{profileData.pincode || 'Not provided'}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;