import React, { useState, useEffect } from 'react';
import { Phone, Search, Download, Calendar, ChevronLeft, ChevronRight, Clock, Filter } from 'lucide-react';
import { apiCall } from '../../services/authService';
import * as XLSX from 'xlsx';
import { getUserDataFromToken } from "../../utils/userDetails"
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const MisReport = () => {
  const [callData, setCallData] = useState([]);
  const [filteredCallData, setFilteredCallData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'descending' });
  const [showDateFilters, setShowDateFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Replace with your actual admin ID and user ID
  const { adminId, userId } = getUserDataFromToken()

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // months are 0-based
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};


  const formatDateToAPI = (date) => {
    if (!date) return null;
    return date.toISOString().split('T')[0]; // YYYY-MM-DD format
  };

  const isWithinLast15Days = (dateString) => {
    const currentDate = new Date();
    const recordDate = new Date(dateString);
    const diffTime = Math.abs(currentDate - recordDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 15;
  };

  const fetchMisReportData = async (customFromDate = null, customToDate = null) => {
    try {
      setLoading(true);
      setError(null);

      // Prepare payload
      const payload = { 
        adminId, 
        userId 
      };

      // Prepare URL with query parameters for date filtering
      let url = 'api/misreport/mis-report-data';
      const queryParams = [];

      // Use custom dates if provided, otherwise use state dates
      const effectiveFromDate = customFromDate !== null ? customFromDate : fromDate;
      const effectiveToDate = customToDate !== null ? customToDate : toDate;

      if (effectiveFromDate && effectiveToDate) {
        queryParams.push(`from_date=${formatDateToAPI(effectiveFromDate)}`);
        queryParams.push(`to_date=${formatDateToAPI(effectiveToDate)}`);
      }

      if (queryParams.length > 0) {
        url += '?' + queryParams.join('&');
      }

      console.log('API URL:', url);
      console.log('Payload:', payload);

      const response = await apiCall({
        endpoint: url,
        method: 'POST',
        payload: payload
      });

      console.log('API Response:', response);

      // Check for success and ensure data is a non-empty array
      if (response.success && Array.isArray(response.data) && response.data.length > 0) {
        const formattedData = response.data.map((item, index) => ({
          id: index + 1,
          date: item.date,
          totalCall: item.total_count || 0,
          connected: item.connected_count || 0,
          missed: item.missed_count || 0,
          notConnected: item.not_connected_count || 0,
          exceed: item.exceed_count || 0,
          canDownload: isWithinLast15Days(item.date)
        }));

        setCallData(formattedData);
        setFilteredCallData(formattedData);
      } else {
        // No data found - clear arrays
        setCallData([]);
        setFilteredCallData([]);
        console.log('No data found for the selected criteria');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Error fetching data: ' + err.message);
      setCallData([]);
      setFilteredCallData([]);
    } finally {
      setLoading(false);
    }
  };

  const today = new Date();
  const minDate = new Date();
  minDate.setMonth(minDate.getMonth() - 2); // 2 months ago

  const downloadCallDetails = async (date) => {
    try {
      setLoading(true);

      const token = localStorage.getItem('user_cred');
      const parsedToken = JSON.parse(token);
      let jwt = parsedToken.token;

      let payload = {
        AdminId: adminId,
        UserID: userId,
        Date: date
      };

      // Add date range parameters if they exist
      let url = `${API_BASE_URL || 'http://localhost:6969'}/api/misreport/download-call-details`;
      const queryParams = [];

      if (fromDate && toDate) {
        queryParams.push(`from_date=${formatDateToAPI(fromDate)}`);
        queryParams.push(`to_date=${formatDateToAPI(toDate)}`);
      }

      if (queryParams.length > 0) {
        url += '?' + queryParams.join('&');
      }

      const response = await fetch(url, {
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
      const url_obj = window.URL.createObjectURL(blob);
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `call-report-${timestamp.split('T')[0]}.xlsx`;

      // Create and trigger download
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url_obj;
      a.download = filename;

      // Add to DOM, click, and remove
      document.body.appendChild(a);
      a.click();

      // Cleanup
      setTimeout(() => {
        window.URL.revokeObjectURL(url_obj);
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

  // Initial load - fetch current date data
  useEffect(() => {
    fetchMisReportData();
  }, []);

  // Handle search functionality (local filtering)
  useEffect(() => {
    let results = callData;

    // Smart search functionality
    if (searchTerm) {
      results = results.filter(call =>
        call.date.toLowerCase().includes(searchTerm.toLowerCase()) ||
        call.totalCall.toString().includes(searchTerm.toLowerCase()) ||
        call.connected.toString().includes(searchTerm.toLowerCase()) ||
        call.missed.toString().includes(searchTerm.toLowerCase()) ||
        call.exceed.toString().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCallData(results);
    setCurrentPage(1);
  }, [searchTerm, callData]);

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
    const dataToExport = filteredCallData.map((call, index) => ({
      'S No.': index + 1,
      'Date': formatDate(call.date),
      'Total Call': call.totalCall,
      'Connected': call.connected,
      'Missed': call.missed,
      'Exceed': call.exceed,
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Call Data');

    XLSX.writeFile(workbook, 'Call_Report.xlsx');
  };

  const indexOfLastCall = currentPage * rowsPerPage;
  const indexOfFirstCall = indexOfLastCall - rowsPerPage;
  const currentCalls = filteredCallData.slice(indexOfFirstCall, indexOfLastCall);
  const totalPages = Math.ceil(filteredCallData.length / rowsPerPage);

  const resetFilters = () => {
    setSearchTerm('');
    setFromDate(null);
    setToDate(null);
    setCurrentPage(1);
    setShowDateFilters(true);
    // Fetch current date data (default)
    fetchMisReportData(null, null);
  };

  const handleDateFilter = () => {
    if (fromDate && toDate) {
      setCurrentPage(1);
      setShowDateFilters(true);
      // Fetch data with selected date range
      fetchMisReportData(fromDate, toDate);
    } else {
      alert('Please select both From and To dates');
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto min-h-screen pt-2 pb-12 px-4">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-gray-600">Loading MIS Report...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto min-h-screen pt-2 pb-12 px-4">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-red-600">Error: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto min-h-screen pt-2 pb-12 px-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <div className="p-2 rounded-full bg-blue-100 text-blue-500 mr-3">
            <Phone size={24} />
          </div>
          <h1 className="text-[20px] font-semibold text-gray-800">MIS Report</h1>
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
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Smart search"
                value={searchTerm}
                onChange={handleSearchChange}
                className="pl-9 pr-4 px-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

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
                  maxDate={toDate || today}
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
                  minDate={fromDate || minDate}
                  maxDate={today}
                />
              </div>
            </div>
            <div className="md:col-span-1 flex md:justify-end items-start space-x-2">
              <button
                onClick={handleDateFilter}
                className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
                disabled={loading || !fromDate || !toDate}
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

      {/* Summary section - show if date range is applied */}
      {fromDate && toDate && callData.length > 1 && (
        <div className="bg-blue-50 rounded-lg border border-blue-200 p-4 mb-6">
          <h3 className="text-sm font-semibold text-blue-800 mb-2">
            Summary for {formatDate(fromDate)} to {formatDate(toDate)}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
            <div className="text-center">
              <div className="font-medium text-gray-600">Total Calls</div>
              <div className="text-lg font-bold text-blue-600">
                {callData.reduce((sum, item) => sum + item.totalCall, 0)}
              </div>
            </div>
            <div className="text-center">
              <div className="font-medium text-gray-600">Connected</div>
              <div className="text-lg font-bold text-green-600">
                {callData.reduce((sum, item) => sum + item.connected, 0)}
              </div>
            </div>
            <div className="text-center">
              <div className="font-medium text-gray-600">Missed</div>
              <div className="text-lg font-bold text-yellow-600">
                {callData.reduce((sum, item) => sum + item.missed, 0)}
              </div>
            </div>
            <div className="text-center">
              <div className="font-medium text-gray-600">Not Connected</div>
              <div className="text-lg font-bold text-red-600">
                {callData.reduce((sum, item) => sum + item.notConnected, 0)}
              </div>
            </div>
            <div className="text-center">
              <div className="font-medium text-gray-600">Exceed</div>
              <div className="text-lg font-bold text-orange-600">
                {callData.reduce((sum, item) => sum + item.exceed, 0)}
              </div>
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
                <th scope="col" className="px-3 py-5 text-center text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap">
                  <div className="flex items-center text-center justify-center">
                    S No.
                  </div>
                </th>
                <th scope="col" className="px-3 py-5 text-center text-xs font-bold text-white uppercase tracking-wider cursor-pointer" onClick={() => requestSort('date')}>
                  <div className="flex items-center justify-center">
                    Date
                  </div>
                </th>
                <th scope="col" className="px-3 py-5 text-center text-xs font-bold text-white uppercase tracking-wider cursor-pointer" onClick={() => requestSort('totalCall')}>
                  <div className="flex items-center text-center justify-center">
                    Total Call
                  </div>
                </th>
                <th scope="col" className="px-3 py-5 text-center text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('connected')}>
                  <div className="flex items-center text-center justify-center">
                    Connected
                  </div>
                </th>
                <th scope="col" className="px-3 py-5 text-center text-xs font-bold text-white uppercase tracking-wider whitespace-nowrap" onClick={() => requestSort('missed')}>
                  <div className="flex items-center text-center justify-center">
                    Missed
                  </div>
                </th>
                <th scope="col" className="px-3 py-5 text-center text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap" onClick={() => requestSort('exceed')}>
                  <div className="flex items-center text-center justify-center">
                    Exceed
                  </div>
                </th>
                <th scope="col" className="px-3 py-5 text-center text-xs font-bold text-white uppercase tracking-wider cursor-pointer whitespace-nowrap">
                  <div className="flex items-center text-center justify-center">
                    Download
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentCalls.length > 0 ? (
                currentCalls.map((call, index) => (
                  <tr key={call.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-3 py-4 whitespace-nowrap text-center">
                      <div className="text-sm text-gray-500">
                        {indexOfFirstCall + index + 1}
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-center">
                      <div className="text-sm text-gray-500">
                        {formatDate(call.date)}
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-center">
                      <div className="text-sm text-gray-500">
                        {call.totalCall}
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-center">
                      <div className="text-sm text-gray-500">
                        {call.connected}
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-center">
                      <div className="text-sm text-gray-500">
                        {call.missed}
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-center flex justify-center">
                      <div className="text-sm text-gray-500 flex items-center text-center">
                        <Clock size={14} className="mr-1" />
                        {call.exceed}
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-center">
                      {call.canDownload ? (
                        <div
                          className="text-sm text-blue-600 cursor-pointer text-center flex justify-center hover:text-blue-800"
                          onClick={() => downloadCallDetails(call.date)}
                          title="Download call details"
                        >
                          <Download size={14} />
                        </div>
                      ) : (
                        <div className="text-sm text-gray-300 text-center flex justify-center" title="Download not available (older than 15 days)">
                          <Download size={14} />
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-3 py-4 whitespace-nowrap text-center text-sm font-medium text-gray-500">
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

export default MisReport;