import React, { useState, useEffect } from "react";
import { Download, AlertTriangle, Filter, X, RotateCcw, Calendar, Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

// Static transaction data
const STATIC_TRANSACTION_DATA = [
  {
    createdAt: "2024-06-15",
    createdTime: "14:30:25",
    transactionAmount: "$1,250.00",
    remarks: "Payment for services rendered"
  },
  {
    createdAt: "2024-06-14",
    createdTime: "09:15:42",
    transactionAmount: "$750.50",
    remarks: "Refund processed"
  },
  {
    createdAt: "2024-06-13",
    createdTime: "16:22:18",
    transactionAmount: "$2,100.75",
    remarks: "Monthly subscription payment"
  },
  {
    createdAt: "2024-06-12",
    createdTime: "11:45:33",
    transactionAmount: "$325.00",
    remarks: "Product purchase"
  },
  {
    createdAt: "2024-06-11",
    createdTime: "13:20:15",
    transactionAmount: "$850.25",
    remarks: "Service upgrade fee"
  },
  {
    createdAt: "2024-06-10",
    createdTime: "10:35:47",
    transactionAmount: "$1,500.00",
    remarks: "Consulting payment"
  },
  {
    createdAt: "2024-06-09",
    createdTime: "15:18:29",
    transactionAmount: "$675.80",
    remarks: "Equipment rental"
  },
  {
    createdAt: "2024-06-08",
    createdTime: "12:42:56",
    transactionAmount: "$425.30",
    remarks: "Software license renewal"
  },
  {
    createdAt: "2024-06-07",
    createdTime: "08:55:12",
    transactionAmount: "$950.00",
    remarks: "Training program fee"
  },
  {
    createdAt: "2024-06-06",
    createdTime: "17:30:08",
    transactionAmount: "$1,875.45",
    remarks: "Project milestone payment"
  },
  {
    createdAt: "2024-06-05",
    createdTime: "14:12:33",
    transactionAmount: "$300.00",
    remarks: "Maintenance service"
  },
  {
    createdAt: "2024-06-04",
    createdTime: "11:25:17",
    transactionAmount: "$1,200.90",
    remarks: "Annual membership fee"
  },
  {
    createdAt: "2024-06-03",
    createdTime: "16:08:44",
    transactionAmount: "$550.25",
    remarks: "Material cost reimbursement"
  },
  {
    createdAt: "2024-06-02",
    createdTime: "09:40:21",
    transactionAmount: "$775.60",
    remarks: "Travel expense claim"
  },
  {
    createdAt: "2024-06-01",
    createdTime: "13:55:39",
    transactionAmount: "$2,250.00",
    remarks: "Contract completion bonus"
  }
];

// Toast notification component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'error' ? 'bg-red-500' : type === 'warning' ? 'bg-yellow-500' : 'bg-green-500';

  return (
    <div className={`fixed top-4 right-4 ${bgColor} text-white px-4 py-2 rounded-lg shadow-lg z-50`}>
      {message}
    </div>
  );
};

// Simple Pagination Component
const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  onJumpToFirst, 
  onJumpToLast 
}) => {
  const getVisiblePages = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <div className="flex items-center space-x-1 ">
      <button
        onClick={onJumpToFirst}
        disabled={currentPage === 1}
        className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronsLeft className="w-4 h-4" />
      </button>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      
      {getVisiblePages().map((page, index) => (
        <React.Fragment key={index}>
          {page === '...' ? (
            <span className="px-2 py-1 text-gray-500">...</span>
          ) : (
            <button
              onClick={() => onPageChange(page)}
              className={`px-3 py-1 rounded-md text-sm ${
                currentPage === page
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              {page}
            </button>
          )}
        </React.Fragment>
      ))}
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
      <button
        onClick={onJumpToLast}
        disabled={currentPage === totalPages}
        className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronsRight className="w-4 h-4" />
      </button>
    </div>
  );
};

// Simple DatePicker Component
const DatePicker = ({ 
  selected, 
  onChange, 
  placeholderText, 
  minDate, 
  isClearable, 
  customInput 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (selected) {
      setInputValue(selected.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: '2-digit' 
      }));
    } else {
      setInputValue('');
    }
  }, [selected]);

  const handleDateChange = (e) => {
    const date = new Date(e.target.value);
    if (!isNaN(date.getTime())) {
      onChange(date);
    }
    setIsOpen(false);
  };

  const clearDate = () => {
    onChange(null);
    setInputValue('');
  };

  return (
    <div className="relative">
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {React.cloneElement(customInput, {
          value: inputValue,
          placeholder: placeholderText
        })}
      </div>
      {isClearable && selected && (
        <button
          onClick={clearDate}
          className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <X className="w-3 h-3" />
        </button>
      )}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 p-2">
          <input
            type="date"
            onChange={handleDateChange}
            min={minDate ? minDate.toISOString().split('T')[0] : undefined}
            className="border border-gray-300 rounded px-2 py-1 text-sm"
          />
        </div>
      )}
    </div>
  );
};

function TransactionHistoryReport() {
  const [transactionHistoryData, setTransactionHistoryData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [toast, setToast] = useState(null);

  // Filter states
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  // Show toast notification
  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  // Pagination info
  const getPaginationInfo = () => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = Math.min(currentPage * rowsPerPage, totalCount);
    return { startIndex, endIndex };
  };
  const { startIndex, endIndex } = getPaginationInfo();

  // Custom date input for DatePicker
  const CustomDateInput = React.forwardRef(
    ({ value, onClick, placeholder }, ref) => (
      <div className="relative">
        <input
          ref={ref}
          value={value}
          onClick={onClick}
          placeholder={placeholder}
          readOnly
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none cursor-pointer bg-white hover:bg-gray-50 transition-colors text-[10px] sm:text-[12px]"
        />
        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
      </div>
    )
  );

  // Filter data based on date range
  const filterData = (data) => {
    if (!fromDate || !toDate) return data;
    
    return data.filter(item => {
      const itemDate = new Date(item.createdAt);
      return itemDate >= fromDate && itemDate <= toDate;
    });
  };

  // Get paginated data
  const getPaginatedData = () => {
    const filteredData = filterData(STATIC_TRANSACTION_DATA);
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    return filteredData.slice(startIndex, endIndex);
  };

  // Fetch data (simulate API call)
  const fetchData = () => {
    const filteredData = filterData(STATIC_TRANSACTION_DATA);
    const paginatedData = getPaginatedData();
    
    setTransactionHistoryData(paginatedData);
    setTotalCount(filteredData.length);
    setTotalPages(Math.ceil(filteredData.length / rowsPerPage));
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, rowsPerPage, fromDate, toDate]);

  // Filter actions
  const handleFilterSearch = () => {
    if (!fromDate || !toDate) {
      showToast("To filter data please select both dates.", "warning");
      return;
    }
    setCurrentPage(1);
    fetchData();
  };

  const handleReset = () => {
    setFromDate(null);
    setToDate(null);
    setCurrentPage(1);
  };

  const jumpToFirst = () => setCurrentPage(1);
  const jumpToLast = () => setCurrentPage(totalPages);

  const handleRowsPerPageChange = (e) => {
    const newRowsPerPage = Number(e.target.value);
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
  };

  const handleExport = () => {
    const filteredData = filterData(STATIC_TRANSACTION_DATA);
    const csvContent = [
      ['Created At', 'Time', 'Amount', 'Remarks'],
      ...filteredData.map(item => [
        item.createdAt,
        item.createdTime,
        item.transactionAmount,
        item.remarks
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transaction-history.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showToast("Export completed successfully!", "success");
  };

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="mb-3 bg-white shadow-sm border-b border-gray-200 mt-1 rounded-sm">
                    <div className="max-w-7xl mx-auto px-1 ps-2 sm:px-6 lg:px-8">
                      <div className="flex flex-row sm:flex-row items-start sm:items-center justify-between py-4 space-y-4 sm:space-y-2">
                        {/* Title Section */}
                        <div className="flex items-center space-x-1">
                          <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl">
                            <AlertTriangle className="w-4 h-4 sm:w-4 sm:h-4 text-white" />
                          </div>
                          <h1 className="text-[16px] sm:text-[18px] font-bold text-gray-900">
                            Transaction 
                          </h1>
                        </div>
                        {/* Actions Section */}
                        <div className="flex flex-nowrap items-center justify-end gap-2 w-full sm:w-auto overflow-x-auto">
                          <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className={`flex items-center justify-center gap-1 h-7 sm:h-9 px-1 sm:px-3 text-[12px] sm:text-[14px] font-medium rounded-md transition-colors min-w-[70px] sm:min-w-[110px] whitespace-nowrap ${
                              isFilterOpen
                                ? "bg-blue-600 text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            <Filter className="w-2 h-2 sm:w-4 sm:h-4" />
                            Filter
                          </button>
                          {/* <button
                            onClick={handleExport}
                            className="flex items-center justify-center gap-1 h-7 sm:h-9 px-1 sm:px-3 bg-green-600 text-white text-[12px] sm:text-[14px] font-medium rounded-md hover:bg-green-700 transition-colors min-w-[90px] sm:min-w-[110px] whitespace-nowrap"
                          >
                            <Download className="w-4 h-4" />
                            Export
                          </button> */}
                           <button
                            onClick={handleExport}
                            className="flex items-center justify-center gap-1 h-7 sm:h-9 px-0 sm:px-3 bg-green-600 text-white text-[12px] sm:text-[14px] font-medium rounded-md hover:bg-green-700 transition-colors min-w-[70px] sm:min-w-[110px] whitespace-nowrap"
                          >
                            <Download className="w-2 h-2 sm:w-4 sm:h-4" />
                            Export
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
        
                  {/* Filter Section */}
                  {isFilterOpen && (
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
                      {/* Mobile Layout */}
                      <div className="flex flex-col gap-2 md:hidden">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-[12px] sm:text-[14px] font-semibold text-gray-900">
                            Filter Options
                          </h3>
                          <button
                            onClick={() => setIsFilterOpen(false)}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <X className="sm:h-4 sm:w-4 w-5 h-5" />
                          </button>
                        </div>
                        {/* Date pickers on first row */}
                        <div className="flex gap-1 ">
                          <div className="flex-grow   ml-2">
                            <DatePicker
                              selected={fromDate}
                              onChange={(date) => setFromDate(date)}
                              placeholderText="From Date"
                              customInput={<CustomDateInput />}
                              isClearable
                            />
                          </div>
                          <div className="flex-grow">
                            <DatePicker
                              selected={toDate}
                              onChange={(date) => {
                                if (fromDate && date < fromDate) {
                                  setToDate(null);
                                } else {
                                  setToDate(date);
                                }
                              }}
                              minDate={fromDate}
                              placeholderText="To Date"
                              customInput={<CustomDateInput />}
                              isClearable
                            />
                          </div>
                        </div>
                        
                        {/* Buttons on second row */}
                        <div className="flex gap-15 sm:gap-2">
                          <div className="w-[80px] ml-[12px] sm:w-[120px] shrink-0">
                            <button
                              onClick={handleFilterSearch}
                              className="w-full flex items-center justify-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-[10px] sm:text-[12px]"
                            >
                              <Search className="w-3 h-3" />
                              Search
                            </button>
                          </div>
                          <div className="w-[80px]  sm:w-[120px] shrink-0">
                            <button
                              onClick={handleReset}
                              style={{ backgroundColor: "#f0e2da" }}
                              className="w-full flex items-center justify-center gap-1 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-[10px] sm:text-[12px]"
                            >
                              <RotateCcw className="w-3 h-3" />
                              Reset
                            </button>
                          </div>
                        </div>
                      </div>
        
                      {/* Desktop Layout - Everything including header on one line */}
                      <div className="hidden md:flex md:items-center">
                        <h3 className="text-[14px] sm:text-[16px] font-semibold text-gray-900 whitespace-nowrap mr-4">
                          Filter Options
                        </h3>
                        <div className="flex-grow">
                          <DatePicker
                            selected={fromDate}
                            onChange={(date) => setFromDate(date)}
                            placeholderText="From Date"
                            customInput={<CustomDateInput />}
                            isClearable
                          />
                        </div>
                        <div className="flex-grow ml-1">
                          <DatePicker
                            selected={toDate}
                            onChange={(date) => {
                              if (fromDate && date < fromDate) {
                                setToDate(null);
                              } else {
                                setToDate(date);
                              }
                            }}
                            minDate={fromDate}
                            placeholderText="To Date"
                            customInput={<CustomDateInput />}
                            isClearable
                          />
                        </div>
                        <div className="w-[120px] shrink-0 ml-2">
                          <button
                            onClick={handleFilterSearch}
                            className="w-full flex items-center justify-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-[10px] sm:text-[12px]"
                          >
                            <Search className="w-3 h-3" />
                            Search
                          </button>
                        </div>
                        <div className="w-[120px] shrink-0 ml-2">
                          <button
                            onClick={handleReset}
                            style={{ backgroundColor: "#f0e2da" }}
                            className="w-full flex items-center justify-center gap-1 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-[10px] sm:text-[12px]"
                          >
                            <RotateCcw className="w-3 h-3" />
                            Reset
                          </button>
                        </div>
                        <button
                          onClick={() => setIsFilterOpen(false)}
                          className="text-gray-400 hover:text-gray-600 ml-4"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  )}

          {/* Table Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] text-center">
                <thead style={{ backgroundColor: "#f0e2da" }}>
                  <tr>
                    <th className=" sticky left-0 z-20 bg-gray-200 whitespace-nowrap px-1.5 sm:px-2 py-1 sm:py-1.5 font-semibold border-r border-gray-300 text-black text-[12px] sm:text-[14px]">
                      Created At
                    </th>
                       <th className=" sticky left-0 z-10 bg-gray-200 whitespace-nowrap px-1.5 sm:px-2 py-1 sm:py-1.5 font-semibold border-r border-gray-300 text-black text-[12px] sm:text-[14px]">
                      Paisas
                    </th>
                    <th className=" sticky left-[100px] bg-gray-200  z-25 whitespace-nowrap px-1.5 sm:px-2 py-1 sm:py-1.5 font-semibold border-r border-gray-300 text-black text-[12px] sm:text-[14px]">
                      Amount 
                    </th>
                    <th className="px-1.5 sm:px-2 py-1 sm:py-1.5 font-semibold text-black text-[12px] sm:text-[14px]">
                      Remarks
                    </th>
                      <th className="px-1.5 sm:px-2 py-1 sm:py-1.5 font-semibold text-black text-[12px] sm:text-[14px]">
                      Remarks
                    </th>  <th className="px-1.5 sm:px-2 py-1 sm:py-1.5 font-semibold text-black text-[12px] sm:text-[14px]">
                      Remarks
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {transactionHistoryData.length > 0 ? (
                    transactionHistoryData.map((transaction, index) => (
                      <tr
                        key={index}
                        className={`${
                          index % 2 === 0 ? "bg-gray-50" : "bg-white"
                        } hover:bg-blue-50 transition-colors`}
                      >
                        <td className=" sticky left-0 z-26 bg-white whitespace-nowrap px-1.5 sm:px-2 py-1 sm:py-1.5 text-gray-700 border-r border-gray-200 text-[10px] sm:text-[12px]">
                          {transaction.createdAt} {transaction.createdTime}
                        </td>
                        <td className=" sticky z-20 px-1.5 sm:px-2 py-1 sm:py-1.5 text-gray-700 border-r border-gray-200 text-[10px] sm:text-[12px]">
                          {transaction.transactionAmount}
                        </td>
                        <td className=" sticky left-[120px] z-24 px-1.5 sm:px-2 py-1 sm:py-1.5 text-gray-700 text-[10px] sm:text-[12px]">
                          {transaction.remarks}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="3"
                        className="px-3 sm:px-6 py-8 text-center text-gray-500 text-[12px] sm:text-[15px]"
                      >
                        No records found matching your criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {transactionHistoryData.length > 0 && (
              <div className="px-4 sm:px-6 py-3 border-t border-gray-200">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
                  {/* Pagination Info & Rows per Page */}
                  <div className="flex flex-row sm:flex-row items-center gap-9 sm:gap-6 text-[10px] sm:text-[12px] text-gray-700 w-full lg:w-auto   lg:justify-start">
                    <div className="whitespace-nowrap">
                      Showing {startIndex + 1} to {Math.min(endIndex, totalCount)} of {totalCount} results
                    </div>
                    <div className="flex items-center gap-2 justify-end">
                      <label htmlFor="rowsPerPage" className="whitespace-nowrap">
                        Rows per page:
                      </label>
                      <select
                        id="rowsPerPage"
                        value={rowsPerPage}
                        onChange={handleRowsPerPageChange}
                        className="border border-gray-300 rounded-lg px-0 sm:px-2 py-1 text-[10px] sm:text-[12px] focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                      >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                        <option value={100}>100</option>
                      </select>
                    </div>
                  </div>

                  {/* Custom Pagination Component */}
                  <div className="w-full lg:w-auto flex justify-center lg:justify-end">
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                      onJumpToFirst={jumpToFirst}
                      onJumpToLast={jumpToLast}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default TransactionHistoryReport;