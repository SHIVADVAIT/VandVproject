import React, { useState, useEffect } from 'react';
import { Phone, Search, Download, Calendar, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Clock, Volume2, Filter } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const TodayCallReport = () => {
    const initialCallData = [
        {
            id: 1,
            customerNo: 'CUST001',
            campaign: 'Summer Sale',
            status: 'Completed',
            agentId: 'AG001',
            agentName: 'John Smith',
            agentNo: '+1 (555) 123-4567',
            callStartTime: '2025-05-14T09:00:00',
            callEndTime: '2025-05-14T09:15:30',
            agentCallStartTime: '2025-05-14T09:01:15',
            agentCallEndTime: '2025-05-14T09:14:45',
            recording: 'call_recording_001.mp3'
        },
        {
            id: 2,
            customerNo: 'CUST042',
            campaign: 'New Product Launch',
            status: 'No Answer',
            agentId: 'AG005',
            agentName: 'David Wilson',
            agentNo: '+1 (555) 567-8901',
            callStartTime: '2025-05-14T10:30:00',
            callEndTime: '2025-05-14T10:31:45',
            agentCallStartTime: '2025-05-14T10:30:00',
            agentCallEndTime: '2025-05-14T10:31:45',
            recording: 'call_recording_002.mp3'
        },
        {
            id: 3,
            customerNo: 'CUST078',
            campaign: 'Customer Feedback',
            status: 'Completed',
            agentId: 'AG010',
            agentName: 'Amanda Martinez',
            agentNo: '+1 (555) 012-3456',
            callStartTime: '2025-05-14T14:15:00',
            callEndTime: '2025-05-14T14:37:20',
            agentCallStartTime: '2025-05-14T14:15:45',
            agentCallEndTime: '2025-05-14T14:36:30',
            recording: 'call_recording_003.mp3'
        }
    ];

    const [callData, setCallData] = useState(initialCallData);
    const [filteredCallData, setFilteredCallData] = useState(initialCallData);
    const [searchTerm, setSearchTerm] = useState('');
    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null); 
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [sortConfig, setSortConfig] = useState({ key: 'callStartTime', direction: 'descending' });
    const [showDateFilters, setShowDateFilters] = useState(false);

    const formatDateTime = (dateTimeStr) => {
        if (!dateTimeStr) return '';
        const date = new Date(dateTimeStr);
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
    };

    const calculateDuration = (startTime, endTime) => {
        if (!startTime || !endTime) return '';
        const start = new Date(startTime);
        const end = new Date(endTime);
        const durationMs = end - start;

        const minutes = Math.floor(durationMs / 60000);
        const seconds = Math.floor((durationMs % 60000) / 1000);

        return `${minutes}m ${seconds}s`;
    };

    useEffect(() => {
        let results = callData;

        if (searchTerm) {
            results = results.filter(call =>
                call.customerNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                call.campaign.toLowerCase().includes(searchTerm.toLowerCase()) ||
                call.agentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                call.agentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                call.status.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredCallData(results);
        setCurrentPage(1);
    }, [searchTerm, callData]);

    const handleSearchByDate = () => {
        let results = callData;

        if (fromDate && toDate) {
            const fromDateObj = new Date(fromDate);
            const toDateObj = new Date(toDate);
            toDateObj.setHours(23, 59, 59, 999);

            results = results.filter(call => {
                const callDate = new Date(call.callStartTime);
                return callDate >= fromDateObj && callDate <= toDateObj;
            });
        }

        setFilteredCallData(results);
        setCurrentPage(1);
    };

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });

        setFilteredCallData(prev => {
            const sortedData = [...prev].sort((a, b) => {
                if (a[key] < b[key]) {
                    return direction === 'ascending' ? -1 : 1;
                }
                if (a[key] > b[key]) {
                    return direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
            return sortedData;
        });
    };

    const exportToExcel = () => {
        console.log('Exporting to Excel');
        alert('Excel export feature would be implemented here with the filtered data');
    };

    const indexOfLastCall = currentPage * rowsPerPage;
    const indexOfFirstCall = indexOfLastCall - rowsPerPage;
    const currentCalls = filteredCallData.slice(indexOfFirstCall, indexOfLastCall);
    const totalPages = Math.ceil(filteredCallData.length / rowsPerPage);

    const getSortIcon = (key) => {
        if (sortConfig.key === key) {
            return sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />;
        }
        return null;
    };

    const resetFilters = () => {
        setSearchTerm('');
        setFromDate(null);
        setToDate(null);
        setFilteredCallData(callData);
        setCurrentPage(1);
        setShowDateFilters(false);
    };

    return (
        <div className="max-w-7xl mx-auto min-h-screen pt-2 pb-12 px-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <div className="flex items-center mb-4 sm:mb-0">
                    <div className="p-2 rounded-full bg-blue-100 text-blue-500 mr-3">
                        <Phone size={24} />
                    </div>
                    <h1 className="text-2xl font-semibold text-gray-800">Today's Call Report</h1>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <button
                        onClick={() => setShowDateFilters(!showDateFilters)}
                        className="flex items-center justify-center px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors cursor-pointer"
                    >
                        <Filter size={18} className="mr-2" />
                        Filter Dates
                    </button>
                    <button
                        onClick={exportToExcel}
                        className="flex items-center justify-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors cursor-pointer"
                    >
                        <Download size={18} className="mr-2" />
                        Export Excel
                    </button>
                </div>
            </div>

            {/* Filter section */}
            {showDateFilters && (
                <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        <div className="md:col-span-2">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Search size={18} className="text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search by customer, campaign, agent..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="md:col-span-1">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Calendar size={18} className="text-gray-400" />
                                </div>
                                <DatePicker
                                    selected={fromDate}
                                    onChange={(date) => setFromDate(date)}
                                    dateFormat="dd-MM-yy"
                                    placeholderText="From Date"
                                    className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    wrapperClassName="w-full"
                                />
                            </div>
                        </div>

                        <div className="md:col-span-1">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Calendar size={18} className="text-gray-400" />
                                </div>
                                <DatePicker
                                    selected={toDate}
                                    onChange={(date) => setToDate(date)}
                                    dateFormat="dd-MM-yy"
                                    placeholderText="To Date"
                                    className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    wrapperClassName="w-full"
                                />
                            </div>
                        </div>
                        <div className="flex justify-end space-x-2">
                        <button
                            onClick={resetFilters}
                            className="flex items-center justify-center px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer"
                        >
                            Reset
                        </button>
                        <button
                            onClick={handleSearchByDate}
                            className="flex items-center justify-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors cursor-pointer"
                        >
                            <Search size={18} className="mr-2" />
                            Search
                        </button>
                    </div>

                        {/* <div className="md:col-span-1"></div> */}
                    </div>

                    {/* <div className="mt-4 flex justify-end space-x-2">
                        <button
                            onClick={resetFilters}
                            className="flex items-center justify-center px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                            Reset
                        </button>
                        <button
                            onClick={handleSearchByDate}
                            className="flex items-center justify-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            <Search size={18} className="mr-2" />
                            Search
                        </button>
                    </div> */}
                </div>
            )}

            {/* Table section */}
            <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50 sticky top-0">
                            <tr>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('customerNo')}>
                                    <div className="flex items-center">
                                        Customer No
                                        {getSortIcon('customerNo')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => requestSort('campaign')}>
                                    <div className="flex items-center">
                                        Campaign
                                        {getSortIcon('campaign')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => requestSort('status')}>
                                    <div className="flex items-center">
                                        Status
                                        {getSortIcon('status')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('agentId')}>
                                    <div className="flex items-center">
                                        Agent ID
                                        {getSortIcon('agentId')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('agentName')}>
                                    <div className="flex items-center">
                                        Agent Name
                                        {getSortIcon('agentName')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">
                                    Agent No
                                </th>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('callStartTime')}>
                                    <div className="flex items-center">
                                        Call Start Time
                                        {getSortIcon('callStartTime')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('callEndTime')}>
                                    <div className="flex items-center">
                                        Call End Time
                                        {getSortIcon('callEndTime')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Duration
                                </th>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('agentCallStartTime')}>
                                    <div className="flex items-center">
                                        Agent Call Start
                                        {getSortIcon('agentCallStartTime')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('agentCallEndTime')}>
                                    <div className="flex items-center">
                                        Agent Call End
                                        {getSortIcon('agentCallEndTime')}
                                    </div>
                                </th>
                                <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Recording
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {currentCalls.length > 0 ? (
                                currentCalls.map((call, index) => (
                                    <tr key={call.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{call.customerNo}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{call.campaign}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${call.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                                    call.status === 'No Answer' ? 'bg-red-100 text-red-800' :
                                                        'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {call.status}
                                            </span>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{call.agentId}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{call.agentName}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">{call.agentNo}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">{formatDateTime(call.callStartTime)}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">{formatDateTime(call.callEndTime)}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500 flex items-center">
                                                <Clock size={14} className="mr-1" />
                                                {calculateDuration(call.callStartTime, call.callEndTime)}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">{formatDateTime(call.agentCallStartTime)}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">{formatDateTime(call.agentCallEndTime)}</div>
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap">
                                            <div className="text-sm text-blue-500 flex items-center cursor-pointer hover:text-blue-700">
                                                <Volume2 size={16} className="mr-1" />
                                                <span>{call.recording}</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="12" className="px-3 py-4 whitespace-nowrap text-center text-sm font-medium text-gray-500">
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
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={20}>20</option>
                            <option value={50}>50</option>
                        </select>
                        <span className="text-sm text-gray-700">
                            {filteredCallData.length > 0 ?
                                `${indexOfFirstCall + 1}-${Math.min(indexOfLastCall, filteredCallData.length)} of ${filteredCallData.length}` :
                                '0-0 of 0'}
                        </span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage === 1 || filteredCallData.length === 0}
                            className={`p-2 rounded-full ${currentPage === 1 || filteredCallData.length === 0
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
                                        className={`px-3 py-1 rounded-full ${currentPage === pageToShow
                                                ? 'bg-blue-500 text-white'
                                                : 'text-gray-700 hover:bg-gray-100 cursor-pointer'
                                            }`}
                                    >
                                        {pageToShow}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            onClick={() => setCurrentPage(currentPage + 1)}
                            disabled={currentPage === totalPages || totalPages === 0}
                            className={`p-2 rounded-full ${currentPage === totalPages || totalPages === 0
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

export default TodayCallReport;