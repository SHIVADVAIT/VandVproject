import React, { useState, useEffect } from "react";
import { Download, AlertTriangle, Filter, X, RotateCcw, Calendar, Search } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import { FetchTransactionHistoryData, DownloadExportTransactionHistory } from "../../services/reporting";
import Pagination from '../../components/newPagination';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { parseError } from "../../utils/errorHandler";
import { format } from 'date-fns';

function TransactionHistoryReport() {
  const [transactionHistoryData, setTransactionHistoryData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // Filter states
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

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

  // Fetch data
  const fetchData = async () => {
    try {
        let endpoint = `api/reporting/transaction-history-data?page=${currentPage}&limit=${rowsPerPage}`;
        let formattedFromDate = fromDate ? format(fromDate, 'yyyy-MM-dd') : "";
        let formattedToDate = toDate ? format(toDate, 'yyyy-MM-dd') : "";

        if(formattedFromDate && formattedToDate) {
            endpoint += `&fromDate=${formattedFromDate}&toDate=${formattedToDate}`
        }
        const response = await FetchTransactionHistoryData(endpoint);
        if (response?.success) {
            setTransactionHistoryData(response?.data ?? []);
            setTotalCount(response?.total);
            setTotalPages(Math.ceil(response?.total / rowsPerPage));
        }
    } catch (error) {
      console.log("Error loading transaction history data: ", error);
      toast.error(parseError(error))
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, [currentPage, rowsPerPage]);

  useEffect(() => {
    setTotalPages(Math.ceil(totalCount / rowsPerPage));
  }, [totalCount, rowsPerPage]);

  // Filter actions
  const handleFilterSearch = async () => {
    try{
        if (!fromDate || !toDate){
            toast.warning("To filter data please select both dates.")
            return;
        }
        await fetchData();
    }catch(error){
        console.log("Error on filtering data: ", error);
        toast.error(parseError(error))
    }
  };

  const handleReset = () => {
    setFromDate(null);
    setToDate(null);
    setCurrentPage(1);
    fetchData();
  };

  const jumpToFirst = () => setCurrentPage(1);
  const jumpToLast = () => setCurrentPage(totalPages);

  const handleRowsPerPageChange = (e) => {
    const newRowsPerPage = Number(e.target.value);
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
  };

  const handleExport = async () => {
    try {
        let endpoint = "api/reporting/download-transaction-data";

        let formattedFromDate = fromDate ? format(fromDate, 'yyyy-MM-dd') : "";
        let formattedToDate = toDate ? format(toDate, 'yyyy-MM-dd') : "";

        if(formattedFromDate && formattedToDate) {
            endpoint += `?fromDate=${formattedFromDate}&toDate=${formattedToDate}`
        }

        const response = await DownloadExportTransactionHistory(endpoint);
        if (response?.success) {
            window.location.href = response?.url;
        }
    } catch (error) {
      toast.error(parseError(error))
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="mb-3 bg-white shadow-sm border-b border-gray-200 mt-1 rounded-sm">
            <div className="max-w-7xl mx-auto px-4 ps-2 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-4 space-y-4 sm:space-y-0">
                {/* Title Section */}
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <h1 className="text-[16px] sm:text-[18px] font-bold text-gray-900">
                    Transaction History Report
                  </h1>
                </div>
                {/* Actions Section */}
                <div className="flex flex-nowrap items-center justify-end gap-2 w-full sm:w-auto overflow-x-auto">
                  <button
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className={`flex items-center justify-center gap-1 h-7 sm:h-9 px-1 sm:px-3 text-[12px] sm:text-[14px] font-medium rounded-md transition-colors min-w-[90px] sm:min-w-[110px] whitespace-nowrap ${
                      isFilterOpen
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <Filter className="w-4 h-4" />
                    Filter
                  </button>
                  <button
                    onClick={handleExport}
                    className="flex items-center justify-center gap-1 h-7 sm:h-9 px-1 sm:px-3 bg-green-600 text-white text-[12px] sm:text-[14px] font-medium rounded-md hover:bg-green-700 transition-colors min-w-[90px] sm:min-w-[110px] whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    Expor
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
        <X className=" sm:h-4 sm:w-4 w-5 h-5" />
      </button>
    </div>
    {/* Date pickers on first row */}
    <div className="flex gap-1">
  <div className="flex-grow ml-2"> {/* Add left margin */}
    <DatePicker
      selected={fromDate}
      onChange={(date) => setFromDate(date)}
      selectsStart
      startDate={fromDate}
      endDate={toDate}
      placeholderText="From Date"
      dateFormat="MMM dd, yyyy"
      customInput={<CustomDateInput />}
      isClearable
      popperClassName="z-[1000]"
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
      selectsEnd
      startDate={fromDate}
      endDate={toDate}
      minDate={fromDate}
      placeholderText="To Date"
      dateFormat="MMM dd, yyyy"
      customInput={<CustomDateInput />}
      isClearable
      popperClassName="z-[1000]"
    />
  </div>
</div>

    
    {/* Buttons on second row */}
    <div className="flex gap-2">
      <div className="w-[120px] shrink-0">
        <button
          onClick={handleFilterSearch}
          className="w-full flex items-center justify-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-[10px] sm:text-[12px]"
        >
          <Search className="w-3 h-3" />
          Search
        </button>
      </div>
      <div className="w-[120px] shrink-0">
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
        selectsStart
        startDate={fromDate}
        endDate={toDate}
        placeholderText="From Date"
        dateFormat="MMM dd, yyyy"
        customInput={<CustomDateInput />}
        isClearable
        popperClassName="z-[1000]"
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
        selectsEnd
        startDate={fromDate}
        endDate={toDate}
        minDate={fromDate}
        placeholderText="To Date"
        dateFormat="MMM dd, yyyy"
        customInput={<CustomDateInput />}
        isClearable
        popperClassName="z-[1000]"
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
                    <th className="whitespace-nowrap px-1.5 sm:px-2 py-1 sm:py-1.5 font-semibold border-r border-gray-300 text-black text-[12px] sm:text-[14px]">
                      Created At
                    </th>
                    <th className="whitespace-nowrap px-1.5 sm:px-2 py-1 sm:py-1.5 font-semibold border-r border-gray-300 text-black text-[12px] sm:text-[14px]">
                      Amount
                    </th>
                    <th className="px-1.5 sm:px-2 py-1 sm:py-1.5 font-semibold text-black text-[12px] sm:text-[14px]">
                      Remarks
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {transactionHistoryData.length > 0 ? (
                    transactionHistoryData.map((error, index) => (
                      <tr
                        key={index}
                        className={`${
                          index % 2 === 0 ? "bg-gray-50" : "bg-white"
                        } hover:bg-blue-50 transition-colors`}
                      >
                        <td className="whitespace-nowrap px-1.5 sm:px-2 py-1 sm:py-1.5 text-gray-700 border-r border-gray-200 text-[10px] sm:text-[12px]">
                          {error.createdAt} {error.createdTime}
                        </td>
                        <td className="px-1.5 sm:px-2 py-1 sm:py-1.5 text-gray-700 border-r border-gray-200 text-[10px] sm:text-[12px]">
                          {error.transactionAmount}
                        </td>
                        <td className="px-1.5 sm:px-2 py-1 sm:py-1.5 text-gray-700 text-[10px] sm:text-[12px]">
                          {error.remarks}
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
                  <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-[10px] sm:text-[12px] text-gray-700 w-full lg:w-auto   lg:justify-start">
                    <div>
                      Showing {startIndex + 1} to {Math.min(endIndex, transactionHistoryData.length)} of {totalCount} results
                    </div>
                    <div className="flex items-center gap-2">
                      <label htmlFor="rowsPerPage" className="whitespace-nowrap">
                        Rows per page:
                      </label>
                      <select
                        id="rowsPerPage"
                        value={rowsPerPage}
                        onChange={handleRowsPerPageChange}
                        className="border border-gray-300 rounded-lg px-2 py-1 text-[10px] sm:text-[12px] focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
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
                      pageRangeDisplayed={1}
                      marginPagesDisplayed={1}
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

