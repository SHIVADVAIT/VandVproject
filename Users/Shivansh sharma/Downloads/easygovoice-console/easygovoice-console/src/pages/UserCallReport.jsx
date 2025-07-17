import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, ChevronUp, ChevronDown, User } from 'lucide-react';

const PAGE_SIZE_OPTIONS = [10, 25, 50];

// Dummy data for demonstration
const dummyData = [];

const columns = [
  { key: "sno", label: "S No." },
  { key: "user", label: "User" },
  { key: "mobile", label: "Mobile" },
  { key: "play", label: "Play" },
  { key: "playUrl", label: "Play From URL" },
];

const UserCallReport = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: 'sno', direction: 'ascending' });
  const [selectedUser, setSelectedUser] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  // Filtering
  const filteredData = dummyData.filter(row =>
    Object.values(row).some(val =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Sorting
  const sortedData = [...filteredData].sort((a, b) => {
    let key = sortConfig.key === 'sno' ? 'user' : sortConfig.key;
    const aValue = a[key] || '';
    const bValue = b[key] || '';
    if (aValue < bValue) return sortConfig.direction === 'ascending' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'ascending' ? 1 : -1;
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedData.length / rowsPerPage);
  const paginatedData = sortedData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  // Pagination range for numbered buttons
  const getPaginationRange = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }
    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }
    rangeWithDots.push(...range);
    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }
    return rangeWithDots.filter((item, idx, self) => self.indexOf(item) === idx);
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key === key) {
      return sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />;
    }
    return (
      <span className="opacity-30 flex flex-col ml-1">
        <ChevronUp size={12} style={{ marginBottom: -2 }} />
        <ChevronDown size={12} style={{ marginTop: -2 }} />
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto min-h-screen pt-2 pb-12 px-4">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl shadow-lg">
                <User className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">User Wise Call Record</h1>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  View and play user wise call recordings below
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rounded-lg w-full p-6 mb-6 mt-4 flex flex-col md:flex-row md:items-end md:space-x-6 gap-4" style={{ background: '#e5e7eb' }}>
        <div className="flex flex-col flex-1">
          <label className="text-gray-800 text-lg font-medium mb-1">Select User</label>
          <select
            className="rounded-md border border-gray-300 px-4 py-3 text-base"
            value={selectedUser}
            onChange={e => setSelectedUser(e.target.value)}
          >
            <option value="">Select User</option>
            {/* Add user options here */}
          </select>
        </div>
        <div className="flex flex-col flex-1">
          <label className="text-gray-800 text-lg font-medium mb-1">Select Date</label>
        <input
  type="date"
  className="rounded-md border border-gray-300 text-base w-full h-14 sm:h-12 md:h-10 lg:h-12 xl:h-14"
  value={selectedDate}
  onChange={e => setSelectedDate(e.target.value)}
/>



        </div>
        <div className="flex flex-col flex-1 md:mt-6">
          <button
            className="bg-green-600 hover:bg-green-700 text-white font-semibold rounded-md px-8 py-3 text-lg transition"
            style={{ marginTop: '2px' }}
          >
            Search
          </button>
        </div>
      </div>

      {/* Table Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
        <div className="flex items-center gap-2 mb-2 md:mb-0">
          <span className="text-base text-gray-700">Show</span>
          <select
            className="border border-gray-300 rounded px-2 py-1 text-base"
            value={rowsPerPage}
            onChange={e => {
              setRowsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            {PAGE_SIZE_OPTIONS.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          <span className="text-base text-gray-700">entries</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-base text-gray-700">Search:</span>
          <input
            type="text"
            className="border border-gray-300 rounded px-3 py-2 text-base"
            value={searchTerm}
            onChange={e => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder=""
            style={{ minWidth: 200 }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-6 py-5 text-left text-sm sm:text-base font-medium	 text-gray-500 uppercase tracking-wider cursor-pointer whitespace-nowrap"
                  onClick={() => handleSort(col.key)}
                >
                  <div className="flex items-center">
                    {col.label}
                    {getSortIcon(col.key)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-6 text-gray-500">No data available in table</td>
              </tr>
            ) : (
              paginatedData.map((row, idx) => (
                <tr key={row.user + idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-xs sm:text-sm	 text-gray-700">{(currentPage - 1) * rowsPerPage + idx + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs sm:text-sm	 text-gray-700">{row.user}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-700">{row.mobile}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-700">{row.play}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-700">{row.playUrl}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between">
        <div className="flex items-center space-x-2 mb-4 sm:mb-0">
          <span className="text-xs sm:text-sm text-gray-700">Rows per page:</span>
          <select
            value={rowsPerPage}
            onChange={e => {
              setRowsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="border border-gray-300 rounded px-3 py-1 text-xs sm:text-sm focus:outline-none focus:ring-gray-500 focus:border-gray-500 bg-white cursor-pointer"
          >
            {PAGE_SIZE_OPTIONS.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          <span className="text-xs sm:text-sm text-gray-700">
            {filteredData.length > 0
              ? `${(currentPage - 1) * rowsPerPage + 1}-${Math.min(currentPage * rowsPerPage, filteredData.length)} of ${filteredData.length}`
              : '0 of 0'}
          </span>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className={`p-2 rounded ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100 cursor-pointer'}`}
            >
              <ChevronLeft size={16} />
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`p-2 rounded ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100 cursor-pointer'}`}
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center space-x-1">
              {getPaginationRange().map((page, idx) =>
                page === '...' ? (
                  <span key={idx} className="px-3 py-1 text-gray-500">...</span>
                ) : (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1 rounded ${currentPage === page ? 'bg-gray-700 text-white' : 'text-gray-700 hover:bg-gray-100 cursor-pointer'}`}
                  >
                    {page}
                  </button>
                )
              )}
            </div>
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`p-2 rounded ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100 cursor-pointer'}`}
            >
              <ChevronRight size={16} />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className={`p-2 rounded ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100 cursor-pointer'}`}
            >
              <ChevronRight size={16} />
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserCallReport;