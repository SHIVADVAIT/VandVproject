import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Phone, Search, Download, Calendar, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Clock, Volume2, Filter, Loader } from 'lucide-react';
import { apiCall } from '../../services/authService';
const API_BASE_URL = import.meta.env.VITE_API_URL;
import { getUserDataFromToken } from "../../utils/userDetails"
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const SuperAdminLiveAgents = () => {
    // State for API data
    const [callData, setCallData] = useState([]);
    const [filteredCallData, setFilteredCallData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [totalRecords, setTotalRecords] = useState(0);

    // Filter states
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [sortConfig, setSortConfig] = useState({ key: 'agent_call_start_time', direction: 'desc' });
    const [showDateFilters, setShowDateFilters] = useState(false);
    const [searchInput, setSearchInput] = useState('');
    const searchInputRef = useRef(null);

    const useDebounce = (value, delay) => {
        const [debouncedValue, setDebouncedValue] = useState(value);

        useEffect(() => {
            const handler = setTimeout(() => {
                setDebouncedValue(value);
            }, delay);

            return () => {
                clearTimeout(handler);
            };
        }, [value, delay]);

        return debouncedValue;
    };

    const debouncedSearchTerm = useDebounce(searchInput, 500);

    // Single function to fetch data - memoized to prevent unnecessary re-renders
    const fetchLiveAgentsData = useCallback(async (searchValue = '') => {
        setLoading(true);
        setError(null);

        let { adminId, userId } = getUserDataFromToken();

        try {
            const requestBody = {
                adminid: adminId,
                user_id: userId,
                page: currentPage,
                limit: rowsPerPage,
                sortBy: sortConfig.key,
                sortOrder: sortConfig.direction,
                search: searchValue,
                fromDate: fromDate,
                toDate: toDate,
                export: false
            };

            const response = await apiCall({
                endpoint: "api/report/super-live-agents",
                method: 'POST',
                payload: JSON.stringify(requestBody)
            });

            if (response.success) {
                setCallData(response.data || []);
                setFilteredCallData(response.data || []);
                setTotalRecords(response.total || 0);
            } else {
                throw new Error(response.message || 'Failed to fetch data');
            }
        } catch (err) {
            setError(err.message);
            console.error('Error fetching live agents data:', err);
        } finally {
            setLoading(false);
        }
    }, [currentPage, rowsPerPage, sortConfig.key, sortConfig.direction, fromDate, toDate]); // Remove searchInput dependency

    // Single useEffect for all data fetching
    useEffect(() => {
        fetchLiveAgentsData(debouncedSearchTerm);
        
        return () => {
            if (debouncedSearchTerm.current) {
                clearTimeout(debouncedSearchTerm.current);
            }
        };
    }, [debouncedSearchTerm, currentPage, rowsPerPage, sortConfig.key, sortConfig.direction, fromDate, toDate]);

    // Update the search handler
    const handleSearchChange = (e) => {
        setSearchInput(e.target.value);
    };

    const formatDateTime = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
    };

    const calculateDuration = (startTime, endTime) => {
        if (!startTime || !endTime) return 'N/A';
        const start = new Date(startTime);
        const end = new Date(endTime);
        const diffMs = end - start;
        const minutes = Math.floor(diffMs / 60000);
        const seconds = Math.floor((diffMs % 60000) / 1000);
        return `${minutes}m ${seconds}s`;
    };

    const formatDuration = (seconds) => {
        if (!seconds) return '0h 0m';
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        return `${hours}h ${minutes}m`;
    };

    const handleDateFilter = () => {
        setShowDateFilters(true);
        setCurrentPage(1); // Reset to first page
        // fetchLiveAgentsData will be called automatically via useEffect
    };

    const requestSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
        setCurrentPage(1); // Reset to first page
        // fetchLiveAgentsData will be called automatically via useEffect
    };

    const exportToExcel = async () => {
        setLoading(true);

        let { adminId, userId } = getUserDataFromToken();
        try {
            const requestBody = {
                adminid: adminId,
                user_id: userId,
                search: searchInput,
                fromDate: fromDate,
                toDate: toDate,
                export: true
            };

            const response = await fetch(`${API_BASE_URL}/api/report/today-live-agents-excel`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });

            if (response.ok) {
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;
                a.download = `live-agents-${new Date().toISOString().split('T')[0]}.xlsx`;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
            } else {
                throw new Error('Export failed');
            }
        } catch (err) {
            setError('Export failed: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const resetFilters = () => {
        setSearchInput('');
        setFromDate('');
        setToDate('');
        setCurrentPage(1);
        setShowDateFilters(true);
        fetchLiveAgentsData('');
    };

    const getStatusBadge = (status) => {
        const statusClasses = {
            'Completed': 'bg-green-100 text-green-800',
            'In Progress': 'bg-yellow-100 text-yellow-800',
            'No Answer': 'bg-red-100 text-red-800'
        };
        return (
            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusClasses[status] || 'bg-gray-100 text-gray-800'}`}>
                {status}
            </span>
        );
    };

    function formatDurationGap(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}m ${secs}s`;
    }

    function getDuration(start, end) {
        const startTime = new Date(start);
        const endTime = new Date(end);
        const seconds = Math.floor((endTime - startTime) / 1000);
        return seconds;
    }

    const totalPages = Math.ceil(totalRecords / rowsPerPage);

    // Rest of your component JSX remains the same...



    const today = new Date();
    const minDate = new Date();
    minDate.setMonth(minDate.getMonth() - 2); // 2 months ago


    return (
        <div className="max-w-7xl mx-auto min-h-screen pt-2 pb-12 px-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <div className="flex items-center mb-4 sm:mb-0">
                    <div className="p-2 rounded-full bg-blue-100 text-blue-500 mr-3">
                        <Phone size={24} />
                    </div>
                    <h1 className="text-[20px] font-semibold text-gray-800">Today Live Agents</h1>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <button
                        onClick={() => setShowDateFilters(!showDateFilters)}
                        className="flex items-center justify-center px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors cursor-pointer"
                        disabled={loading}
                    >
                        <Filter size={18} className="mr-2" />
                        Filter Dates
                    </button>
                    <button
                        onClick={exportToExcel}
                        className="flex items-center justify-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors cursor-pointer"
                        disabled={loading}
                    >
                        {loading ? <Loader size={18} className="mr-2 animate-spin" /> : <Download size={18} className="mr-2" />}
                        Export Excel
                    </button>
                    <div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search size={18} className="text-gray-400" />
                            </div>
                            <input
                                ref={searchInputRef}
                                type="text"
                                placeholder="Smart search"
                                value={searchInput}
                                onChange={handleSearchChange}
                                className="pl-9 pr-4 px-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                            
                            />
                        </div>

                    </div>
                </div>
            </div>

            {/* Error Display */}
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    <strong>Error:</strong> {error}
                </div>
            )}

            {/* Smart Search */}
            

            {/* Date Filter section */}
            {showDateFilters && (
                <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        <div className="md:col-span-2">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Calendar size={18} className="text-gray-400" />
                                </div>
                                <DatePicker
                                    selected={fromDate}
                                    onChange={(date) => setFromDate(date)}
                                    placeholderText="From Date"
                                    className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    dateFormat="dd-MM-yyyy"
                                    minDate={minDate}
                                    maxDate={today}
                                    disabled={loading}
                                />

                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Calendar size={18} className="text-gray-400" />
                                </div>
                                <DatePicker
                                    selected={toDate}
                                    onChange={(date) => setToDate(date)}
                                    placeholderText="To Date"
                                    className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    dateFormat="dd-MM-yyyy"
                                    minDate={minDate}
                                    maxDate={today}
                                    disabled={loading}
                                />

                            </div>
                        </div>
                        <div className="md:col-span-1 flex md:justify-end items-start space-x-2">
                            <button
                                onClick={handleDateFilter}
                                className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
                                disabled={loading}
                            >
                                <Search size={18} className="mr-2" />
                                Apply
                            </button>
                            <button
                                onClick={resetFilters}
                                className="flex items-center px-4 py-2 bg-yellow-200 text-gray-800 rounded-lg hover:bg-yellow-300 transition disabled:opacity-50"
                                disabled={loading}
                            >
                                Reset
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Loading Indicator */}
            {loading && (
                <div className="flex justify-center items-center py-8">
                    <Loader className="animate-spin h-8 w-8 text-blue-500" />
                    <span className="ml-2 text-gray-600">Loading...</span>
                </div>
            )}

            {/* Table section */}
            <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-700 sticky top-0">
                            <tr>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider whitespace-nowrap">
                                    S No.
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer" onClick={() => requestSort('agent_name')}>
                                    <div className="flex items-center">
                                        Agent
                                        {sortConfig.key === 'agent_name' && (
                                            sortConfig.direction === 'asc' ? <ChevronUp size={12} className="ml-1" /> : <ChevronDown size={12} className="ml-1" />
                                        )}
                                    </div>
                                </th>
                                  <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('adminid')}>
                                    <div className="flex items-center">
                                        Admin Id
                                        {sortConfig.key === 'adminid' && (
                                            sortConfig.direction === 'asc' ? <ChevronUp size={12} className="ml-1" /> : <ChevronDown size={12} className="ml-1" />
                                        )}
                                    </div>
                                </th> 
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('agent_no')}>
                                    <div className="flex items-center">
                                        Agent No.
                                        {sortConfig.key === 'agent_no' && (
                                            sortConfig.direction === 'asc' ? <ChevronUp size={12} className="ml-1" /> : <ChevronDown size={12} className="ml-1" />
                                        )}
                                    </div>
                                </th>
                                 <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('agent_no')}>
                                    <div className="flex items-center">
                                        User Id
                                        {sortConfig.key === 'agent_no' && (
                                            sortConfig.direction === 'asc' ? <ChevronUp size={12} className="ml-1" /> : <ChevronDown size={12} className="ml-1" />
                                        )}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('agent_call_start_time')}>
                                    <div className="flex items-center">
                                        Call Start Time
                                        {sortConfig.key === 'agent_call_start_time' && (
                                            sortConfig.direction === 'asc' ? <ChevronUp size={12} className="ml-1" /> : <ChevronDown size={12} className="ml-1" />
                                        )}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider whitespace-nowrap">
                                    Call End Time
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider whitespace-nowrap">
                                    Ongoing Call Duration
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('first_call_time')}>
                                    <div className="flex items-center">
                                        First Call Time
                                        {sortConfig.key === 'first_call_time' && (
                                            sortConfig.direction === 'asc' ? <ChevronUp size={12} className="ml-1" /> : <ChevronDown size={12} className="ml-1" />
                                        )}
                                    </div>
                                </th>
                                
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('total_calls')}>
                                    <div className="flex items-center">
                                        Total Calls
                                        {sortConfig.key === 'total_calls' && (
                                            sortConfig.direction === 'asc' ? <ChevronUp size={12} className="ml-1" /> : <ChevronDown size={12} className="ml-1" />
                                        )}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('total_call_duration')}>
                                    <div className="flex items-center">
                                        Total Call Duration
                                        {sortConfig.key === 'total_call_duration' && (
                                            sortConfig.direction === 'asc' ? <ChevronUp size={12} className="ml-1" /> : <ChevronDown size={12} className="ml-1" />
                                        )}
                                    </div>
                                </th>

                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {!loading && callData.length > 0 ? (
                                callData.map((call, index) => (
                                    <tr key={call.emp_id + call.agent_no + index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">
                                                {call.serial_no || ((currentPage - 1) * rowsPerPage + index + 1)}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">

                                            <div className="text-sm text-gray-500">
                                                {call.emp_id}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">
                                                {call.admin_id}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">
                                                {call.agent_no}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">
                                                {call.user_id}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">
                                                {call.agent_call_start_time}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">
                                                {call.agent_call_end_time}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500 flex items-center">
                                                <Clock size={14} className="mr-1" />
                                                {call.agent_call_start_time && call.agent_call_end_time
                                                    ? formatDurationGap(getDuration(call.agent_call_start_time, call.agent_call_end_time))
                                                    : 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">
                                                {call.first_call_time}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">
                                                {call.total_calls || 0}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">
                                                {(call.total_call_duration)}
                                            </div>
                                        </td>

                                    </tr>
                                ))
                            ) : !loading ? (
                                <tr>
                                    <td colSpan="10" className="px-3 py-8 text-center text-sm font-medium text-gray-500">
                                        No live agents data found
                                    </td>
                                </tr>
                            ) : null}
                        </tbody>
                    </table>
                </div>

                {/* Pagination controls */}
                <div className="px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between">
                    <div className="flex items-center space-x-2 mb-4 sm:mb-0">
                        <span className="text-sm text-gray-700">Rows per page:</span>
                        <select
                            value={rowsPerPage}
                            onChange={(e) => {
                                setRowsPerPage(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            className="border border-gray-300 px-3 py-1 text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white cursor-pointer"
                            disabled={loading}
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={20}>20</option>
                            <option value={50}>50</option>
                        </select>
                        <span className="text-sm text-gray-700">
                            {totalRecords > 0 ?
                                `${((currentPage - 1) * rowsPerPage) + 1}-${Math.min(currentPage * rowsPerPage, totalRecords)} of ${totalRecords}` :
                                '0-0 of 0'}
                        </span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage === 1 || totalRecords === 0 || loading}
                            className={`p-2 rounded-full ${currentPage === 1 || totalRecords === 0 || loading
                                ? 'text-gray-400 cursor-not-allowed'
                                : 'text-gray-700 hover:bg-gray-100 cursor-pointer'
                                }`}
                        >
                            <ChevronLeft size={16} />
                        </button>

                        <div className="flex items-center space-x-1">
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                let pageToShow;
                                if (totalPages <= 5) {
                                    pageToShow = i + 1;
                                } else if (currentPage <= 3) {
                                    pageToShow = i + 1;
                                } else if (currentPage >= totalPages - 2) {
                                    pageToShow = totalPages - 4 + i;
                                } else {
                                    pageToShow = currentPage - 2 + i;
                                }

                                return (
                                    <button
                                        key={pageToShow}
                                        onClick={() => setCurrentPage(pageToShow)}
                                        disabled={loading}
                                        className={`px-3 py-1 rounded-full ${currentPage === pageToShow
                                            ? 'bg-blue-500 text-white'
                                            : loading ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100 cursor-pointer'
                                            }`}
                                    >
                                        {pageToShow}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            onClick={() => setCurrentPage(currentPage + 1)}
                            disabled={currentPage === totalPages || totalPages === 0 || loading}
                            className={`p-2 rounded-full ${currentPage === totalPages || totalPages === 0 || loading
                                ? 'text-gray-400 cursor-not-allowed'
                                : 'text-gray-700 hover:bg-gray-100 cursor-pointer'
                                }`}
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SuperAdminLiveAgents;