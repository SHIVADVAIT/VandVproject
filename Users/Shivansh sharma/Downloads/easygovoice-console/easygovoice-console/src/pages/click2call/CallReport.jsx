import React, { useState, useEffect } from 'react';
import { Phone, Search, Download, Calendar, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Clock, Volume2, Filter, Loader2 } from 'lucide-react';
import { apiCall } from '../../services/authService';
const baseURL = import.meta.env.VITE_API_URL;
import { getUserDataFromToken } from "../../utils/userDetails"
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const CallReport = () => {
    const [callData, setCallData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [totalPages, setTotalPages] = useState(0);
    const [sortConfig, setSortConfig] = useState({ key: 'created_at', direction: 'desc' });
    const [showDateFilters, setShowDateFilters] = useState(false);
    const [error, setError] = useState('');

    // Get user data from token





 const formatDateTime = (dateTimeStr) => {
    if (!dateTimeStr) return '';
    const date = new Date(dateTimeStr);

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
};


    const calculateDuration = (startTime, endTime) => {
        if (!startTime || !endTime) return '';
        const start = new Date(startTime);
        const end = new Date(endTime);
        const durationMs = end - start;

        if (durationMs < 0) return '0m 0s';

        const minutes = Math.floor(durationMs / 60000);
        const seconds = Math.floor((durationMs % 60000) / 1000);

        return `${minutes}m ${seconds}s`;
    };

    const fetchCallReports = async (page = 1, search = '', fromDate = '', toDate = '', sortKey = 'created_at', sortDirection = 'desc') => {
        setLoading(true);
        setError('');

        try {
            const { userId, adminId } = getUserDataFromToken();

            if (!userId || !adminId) {
                throw new Error('User authentication failed');
            }

            const token = localStorage.getItem('token');
            const payload = {
                userid: userId,
                adminid: adminId,
                page: page,
                limit: rowsPerPage,
                search: search,
                from_date: fromDate,
                to_date: toDate,
                sort_by: sortKey,
                sort_order: sortDirection
            };

            const response = await apiCall({
                endpoint: 'api/report/call-report',
                method: 'POST',
                payload: JSON.stringify(payload)
            });

            let data;

            // Check if apiCall returns a Response object or direct data
            if (response && typeof response.json === 'function') {
                // apiCall returns Response object
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                data = await response.json();
            } else {
                // apiCall returns data directly
                data = response;
            }

            // Check if API call was successful
            if (data && data.success) {
                // Set the call data from the response
                setCallData(data.data || []);
               

                // Set total records count
                setTotalRecords(data.total || 0);

                // Calculate and set total pages
                setTotalPages(Math.ceil((data.total || 0) / rowsPerPage));

                console.log('Call reports fetched successfully:', {
                    totalRecords: data.total,
                    recordsReceived: data.data?.length || 0,
                    currentPage: page
                });
            } else {
                throw new Error(data?.message || 'Failed to fetch call reports');
            }

        } catch (error) {
            console.error('Error fetching call reports:', error);
            setError(error.message || 'Failed to fetch call reports');

            // Reset data on error
            setCallData([]);
            setTotalRecords(0);
            setTotalPages(0);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCallReports(currentPage, searchTerm, fromDate, toDate, sortConfig.key, sortConfig.direction);
    }, [currentPage, rowsPerPage, sortConfig]);



    // Debounce effect
    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
        }, 600); // 300ms debounce

        return () => clearTimeout(delayDebounce);
    }, [searchTerm]);

    // Trigger search when debounced term changes
    useEffect(() => {
        if (debouncedSearchTerm !== '') {
            handleSearch();
        }
    }, [debouncedSearchTerm]);

    const handleSearch = () => {
        setCurrentPage(1);
        fetchCallReports(1, debouncedSearchTerm, fromDate, toDate, sortConfig.key, sortConfig.direction);
    };
    // const handleSearch = () => {
    //     setCurrentPage(1);
    //     fetchCallReports(1, searchTerm, fromDate, toDate, sortConfig.key, sortConfig.direction);
    // };

    const handleDateFilter = () => {
        setCurrentPage(1);
        setShowDateFilters(true);
        fetchCallReports(1, searchTerm, fromDate, toDate, sortConfig.key, sortConfig.direction);
    };

    const requestSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };





    const exportToExcel = async () => {
        try {
            setLoading(true);
            const { userId, adminId } = getUserDataFromToken();

            const payload = {
                userid: userId,
                adminid: adminId,
                search: searchTerm,
                from_date: fromDate,
                to_date: toDate,
                export: true
            };

            console.log('Export payload:', payload);

            // Get token
            const token = localStorage.getItem('user_cred');
            const parsedToken = JSON.parse(token);
            let jwt = parsedToken.token;
            console.log('JWT token available:', !!jwt);

            // Make API call
            const response = await fetch(`${baseURL || 'http://localhost:6969'}/api/report/call-report`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${jwt}`,
                    'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                },
                body: JSON.stringify(payload)
            });

            console.log('Response status:', response.status);
            console.log('Response headers:', [...response.headers.entries()]);

            if (!response.ok) {
                // Try to get error message
                const errorText = await response.text();
                console.error('API Error:', errorText);
                throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
            }

            // Check content type
            const contentType = response.headers.get('content-type');
            console.log('Content-Type:', contentType);

            if (!contentType || !contentType.includes('spreadsheetml')) {
                // If not Excel, might be JSON error
                const text = await response.text();
                console.error('Unexpected response:', text);
                throw new Error('Server did not return an Excel file');
            }

            // Get the response as blob
            const blob = await response.blob();
            console.log('Blob size:', blob.size, 'bytes');
            console.log('Blob type:', blob.type);

            // Check if blob is empty
            if (blob.size === 0) {
                throw new Error('Received empty file from server');
            }

            // Verify it's actually an Excel file by checking first few bytes
            const arrayBuffer = await blob.arrayBuffer();
            const uint8Array = new Uint8Array(arrayBuffer);

            // Excel files start with specific signature (ZIP format)
            if (uint8Array.length < 4 ||
                uint8Array[0] !== 0x50 || uint8Array[1] !== 0x4B) {
                console.error('File signature:', uint8Array.slice(0, 10));
                throw new Error('Downloaded file is not a valid Excel file');
            }

            // Create download link
            const url = window.URL.createObjectURL(blob);
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const filename = `call-report-${timestamp.split('T')[0]}.xlsx`;

            // Create and trigger download
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = filename;

            // Add to DOM, click, and remove
            document.body.appendChild(a);
            a.click();

            // Cleanup
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
            }, 100);

            console.log('Excel file downloaded successfully:', filename);
            alert('Excel file downloaded successfully!');

        } catch (error) {
            console.error('Export error details:', error);
            alert(`Export failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const resetFilters = () => {
        setSearchTerm('');
        setFromDate('');
        setToDate('');
        setCurrentPage(1);
        setShowDateFilters(true);
        fetchCallReports(1, '', '', '', sortConfig.key, sortConfig.direction);
    };

    const getSortIcon = (columnKey) => {
        if (sortConfig.key !== columnKey) {
            return <ChevronDown size={14} className="opacity-50" />;
        }
        return sortConfig.direction === 'asc' ?
            <ChevronUp size={14} /> :
            <ChevronDown size={14} />;
    };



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
                    <h1 className="text-[20px] font-semibold text-gray-800">Call Report</h1>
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
                        className="flex items-center justify-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors cursor-pointer disabled:opacity-50"
                        disabled={loading}
                    >
                        {loading ? (
                            <Loader2 size={18} className="mr-2 animate-spin" />
                        ) : (
                            <Download size={18} className="mr-2" />
                        )}
                        Export Excel
                    </button>
                    <div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search size={18} className="text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Smart search"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9 pr-4 px-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                                disabled={loading}
                            />
                        </div>
                    </div>


                </div>
            </div>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            {/* Smart Search */}
            {/* <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4 mb-6">
                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={18} className="text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search by Customer No, Agent No, Call ID, Employee ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                            disabled={loading}
                        />
                    </div>
                    <button
                        onClick={handleSearch}
                        className="flex items-center justify-center px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors cursor-pointer disabled:opacity-50"
                        disabled={loading}
                    >
                        {loading ? (
                            <Loader2 size={18} className="animate-spin" />
                        ) : (
                            <Search size={18} />
                        )}
                    </button>
                </div>
                {searchTerm && (
                    <div className="mt-2 text-sm text-gray-600">
                        Showing {totalRecords} results for "{searchTerm}"
                    </div>
                )}
            </div> */}

            {/* Date Filter section */}
            {showDateFilters && (
                <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

                        {/* From Date */}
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

                        {/* To Date */}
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

                        {/* Buttons */}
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


            {/* Table section */}
            <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-700 sticky top-0">
                            <tr>


                                     <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('agent_call_status')}>
                                    <div className="flex items-center">
                                         Call Date TIme
                                        {getSortIcon('created_at')}
                                    </div>
                                </th>


                                      <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap sticky left-28 bg-gray-700 z-20" onClick={() => requestSort('emp_id')}>
                                    <div className="flex items-center">
                                        Employee ID
                                        {getSortIcon('emp_id')}
                                    </div>
                                </th>

                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap sticky left-0 bg-gray-700 z-20" onClick={() => requestSort('agent_no')}>
                                    <div className="flex items-center">
                                        Agent No
                                        {getSortIcon('agent_no')}
                                    </div>

                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('agent_call_status')}>
                                    <div className="flex items-center">
                                        Agent Status
                                        {getSortIcon('agent_call_status')}
                                    </div>
                                </th>

                              

                                
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('agent_call_start_time')}>
                                    <div className="flex items-center">
                                        Agent Call Start
                                        {getSortIcon('agent_call_start_time')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('agent_call_end_time')}>
                                    <div className="flex items-center">
                                        Agent Call End
                                        {getSortIcon('agent_call_end_time')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider whitespace-nowrap">
                                    <div className="flex items-center">
                                        Agent Duration
                                    </div>
                                </th>
                          
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('customer_no')}>
                                    <div className="flex items-center">
                                        Customer No
                                        {getSortIcon('customer_no')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('customer_call_status')}>
                                    <div className="flex items-center">
                                        Customer Status
                                        {getSortIcon('customer_call_status')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('customer_call_start_time')}>
                                    <div className="flex items-center">
                                        Customer Call Start
                                        {getSortIcon('customer_call_start_time')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('customer_call_end_time')}>
                                    <div className="flex items-center">
                                        Customer Call End
                                        {getSortIcon('customer_call_end_time')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-5 text-left text-xs font-bold text-white uppercase tracking-wider whitespace-nowrap">
                                    Customer Duration
                                </th>
                                <th scope="col" className="px-3 py-5 text-center text-xs font-bold text-white uppercase tracking-wider">
                                    Recording
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {loading ? (
                                <tr>
                                    <td colSpan="12" className="px-3 py-8 text-center">
                                        <div className="flex items-center justify-center">
                                            <Loader2 size={24} className="animate-spin mr-2" />
                                            Loading call reports...
                                        </div>
                                    </td>
                                </tr>
                            ) : callData.length > 0 ? (
                                callData.map((call, index) => (
                                    <tr key={call.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>



                                             <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">{(call.created_at)}</div>
                                        </td>
                                            <td className={`px-3 py-4 whitespace-nowrap sticky left-27 z-9 border-b border-gray-200 sticky-border-bottom ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                            }`}>
                                            <div className="text-sm text-gray-900">{call.emp_id || '-'}</div>
                                        </td>



                                        <td className={`px-3 py-4 whitespace-nowrap sticky left-0 z-10 border-b border-gray-200 sticky-border-bottom ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                            }`}>
                                            <div className="text-sm text-gray-500">{call.agent_no || '-'}</div>
                                        </td>

                                       
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${call.agent_call_status?.toLowerCase() === 'completed' ? 'bg-green-100 text-green-800' :
                                                call.agent_call_status?.toLowerCase() === 'answered' ? 'bg-green-100 text-green-800' :
                                                    call.agent_call_status?.toLowerCase() === 'no_answer' ? 'bg-red-100 text-red-800' :
                                                        call.agent_call_status?.toLowerCase() === 'failed' ? 'bg-red-100 text-red-800' :
                                                            'bg-gray-100 text-gray-800'
                                                }`}>
                                                {call.agent_call_status || '-'}
                                            </span>
                                        </td>

                                      
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">{(call.agent_call_start_time)}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">{(call.agent_call_end_time)}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500 flex items-center">
                                                <Clock size={14} className="mr-1" />
                                                {calculateDuration(call.agent_call_start_time, call.agent_call_end_time)}
                                            </div>
                                        </td>
                                    
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{call.customer_no || '-'}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${call.customer_call_status?.toLowerCase() === 'completed' ? 'bg-green-100 text-green-800' :
                                                    call.customer_call_status?.toLowerCase() === 'answered' ? 'bg-green-100 text-green-800' :
                                                        call.customer_call_status?.toLowerCase() === 'no_answer' ? 'bg-red-100 text-red-800' :
                                                            call.customer_call_status?.toLowerCase() === 'failed' ? 'bg-red-100 text-red-800' :
                                                                'bg-gray-100 text-gray-800'
                                                }`}>
                                                {call.customer_call_status || '-'}
                                            </span>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">{(call.customer_call_start_time)}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">{(call.customer_call_end_time)}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500 flex items-center">
                                                <Clock size={14} className="mr-1" />
                                                {calculateDuration(call.customer_call_start_time, call.customer_call_end_time)}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap text-center">
                                            {call.call_recording ? (
                                                <div className="flex items-center">
                                                    <Volume2 size={16} className="mr-2 text-blue-500" />
                                                    <audio controls className="">
                                                        <source src={call.call_recording} type="audio/mpeg" />
                                                        Your browser does not support the audio element.
                                                    </audio>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400 text-sm ">No recording</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="12" className="px-3 py-8 whitespace-nowrap text-center text-sm font-medium text-gray-500">
                                        No call records found
                                    </td>
                                </tr>
                            )}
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
                            disabled={currentPage === 1 || loading}
                            className={`p-2 rounded-full ${currentPage === 1 || loading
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
                                            : 'text-gray-700 hover:bg-gray-100 cursor-pointer disabled:opacity-50'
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

export default CallReport;