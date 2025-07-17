import React, { useState } from 'react';
import { UserPlus, Check, List } from 'lucide-react';
import { Link } from 'react-router-dom';

const AddAgent = () => {
    const [formData, setFormData] = useState({
        userId: '',
        name: '',
        password: '',
        mobile: '',
        agentType: '',
        did: '',
        inboundGroup: '',
        sales: false,
        service: false
    });

    const [errors, setErrors] = useState({});
    const [showToast, setShowToast] = useState(false);
    const didOptions = [
        { value: 'did1', label: 'DID 1' },
        { value: 'did2', label: 'DID 2' },
        { value: 'did3', label: 'DID 3' },
    ];
    const agentTypeOptions = [
        { value: 'webLogin', label: 'Web Login' },
        { value: 'mobileLogin', label: 'Mobile Login' },
        { value: 'bothLogin', label: 'Both Login Types' },
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };
    const validateForm = () => {
        const newErrors = {};

        if (!formData.userId.trim()) {
            newErrors.userId = 'User ID is required';
        }

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (!formData.mobile.trim()) {
            newErrors.mobile = 'Mobile number is required';
        }

        if (!formData.agentType) {
            newErrors.agentType = 'Agent type is required';
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formErrors = validateForm();
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }
        console.log('Form submitted:', formData);
        setShowToast(true);
        setTimeout(() => {
            setShowToast(false);
        }, 3000);
        setFormData({
            userId: '',
            name: '',
            password: '',
            mobile: '',
            agentType: '',
            did: '',
            inboundGroup: '',
            sales: false,
            service: false
        });
    };

    return (
        <div className="max-w-7xl mx-auto min-h-screen pt-2 pb-12 px-4">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                    <div className="p-2 rounded-full bg-blue-100 text-blue-500 mr-3">
                        <UserPlus size={24} />
                    </div>
                    <h1 className="text-2xl font-semibold text-gray-800">Add New Agent</h1>
                </div>
                <Link to={'/agents/list'}>
                    <button

                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center cursor-pointer"
                    >
                        <List size={20} className="mr-2" />
                        Go to Agent List
                    </button>
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label htmlFor="userId" className="block text-sm font-medium text-gray-700 mb-1">
                                User ID <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="userId"
                                name="userId"
                                value={formData.userId}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border ${errors.userId ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500`}
                                placeholder="Enter user ID"
                            />
                            {errors.userId && <p className="mt-1 text-sm text-red-500">{errors.userId}</p>}
                        </div>

                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500`}
                                placeholder="Enter full name"
                            />
                            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500`}
                                placeholder="Enter password"
                            />
                            {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
                        </div>

                        <div>
                            <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">
                                Mobile <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="mobile"
                                name="mobile"
                                value={formData.mobile}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border ${errors.mobile ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500`}
                                placeholder="Enter mobile number"
                            />
                            {errors.mobile && <p className="mt-1 text-sm text-red-500">{errors.mobile}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label htmlFor="agentType" className="block text-sm font-medium text-gray-700 mb-1">
                                Agent Type <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="agentType"
                                name="agentType"
                                value={formData.agentType}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border ${errors.agentType ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white`}
                            >
                                <option value="">Select agent type</option>
                                {agentTypeOptions.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                            {errors.agentType && <p className="mt-1 text-sm text-red-500">{errors.agentType}</p>}
                        </div>

                        <div>
                            <label htmlFor="did" className="block text-sm font-medium text-gray-700 mb-1">
                                DID
                            </label>
                            <select
                                id="did"
                                name="did"
                                value={formData.did}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white"
                            >
                                <option value="">Select DID</option>
                                {didOptions.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label htmlFor="inboundGroup" className="block text-sm font-medium text-gray-700 mb-1">
                                Inbound Group
                            </label>
                            <input
                                type="text"
                                id="inboundGroup"
                                name="inboundGroup"
                                value={formData.inboundGroup}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter inbound group"
                            />
                        </div>
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Service Type
                        </label>
                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="sales"
                                    name="sales"
                                    checked={formData.sales}
                                    onChange={handleChange}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <label htmlFor="sales" className="ml-2 text-sm text-gray-700 cursor-pointer">
                                    Sales
                                </label>
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="service"
                                    name="service"
                                    checked={formData.service}
                                    onChange={handleChange}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <label htmlFor="service" className="ml-2 text-sm text-gray-700 cursor-pointer">
                                    Service
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors cursor-pointer flex items-center"
                        >
                            Create Agent
                        </button>
                    </div>
                </form>
            </div>


            {showToast && (
                <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center animate-fade-in-up">
                    <Check size={20} className="mr-2" />
                    <p>Agent created successfully!</p>
                </div>
            )}


        </div>
    );
};

export default AddAgent;