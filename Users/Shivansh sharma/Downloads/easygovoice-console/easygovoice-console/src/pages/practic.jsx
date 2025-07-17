import React, { useState } from 'react';
import { Phone, Search, Calendar ,  ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Filter} from 'lucide-react';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
  

// Dummy service types and status columns (replace with API data as needed)
const SERVICE_TYPES = [
  { label: "Service_Reminder", value: "Service_Reminder" },
  { label: "PSF", value: "PSF" },
  { label: "Lost Customer", value: "Lost_Customer" },
];

const STATUS_COLUMNS = [
  { key: "S.No", label: "S.No" },
  { key: "Employee", label: "Employee" },
  { key: "Sales_Enquiry", label: "Sales Enquiry" },
  { key: "SMR", label: "SMR" },
  { key: "LC", label: "LC" },
  { key: "AMC", label: "AMC" },
  { key: "SMR_Booking", label: "SMR Booking" },
  { key: "SMR_Conf_Booking", label: "SMR Conf Booking" },
  { key: "LC_Booking", label: "LC Booking" },
  { key: "LC_Conf_Booking", label: "LC Conf Booking" },
  { key: "PSF_Call", label: "PSF Call" },
  { key: "Satisfied", label: "Satisfied" },
  { key: "Dissatisfied", label: "Dissatisfied" },
  { key: "Loop_Closed", label: "Loop Closed" },
  { key: "Pending_Complaint", label: "Pending Complaint" },
];

const dummyData = [];

const PAGE_SIZE_OPTIONS = [5,10, 25, 50];

const Practic = () => {
  const [serviceType, setServiceType] = useState(SERVICE_TYPES[0].value);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
      const [searchTerm, setSearchTerm] = useState('');
   const handleMainSearch = (e) => {
    setSearchTerm(e.target.value);
    // Optionally trigger search/filter here
  };  

  // Date helpers
  const today = new Date();
  const minDate = new Date();
  minDate.setMonth(minDate.getMonth() - 2);

  // For DatePicker maxDate
  const maxDate = today;

  // Filtering and searching (dummy, as no row data)
  const filteredData = dummyData;

  // Pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  // Reset filters
  const resetFilters = () => {
    setFromDate(null);
    setToDate(null);
    setServiceType(SERVICE_TYPES[0].value);
    setCurrentPage(1);
  };

  // Search handler (dummy)
  const handleSearchByDate = () => {
    setCurrentPage(1);
    // Add API call/filter logic here if needed
  };

  return (
    <div className="    bg-white pb-8">
      {/* Header */}
      <div className="bg-white shadow-sm border-b overflow-auto border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl shadow-lg">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">User Wise Report</h1>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  View User wise report below
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

  


      {/* Table Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 px-2 md:px-4 lg:px-8">
        
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-x-auto mx-2 md:mx-4 lg:mx-8">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              {STATUS_COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className="px-6 py-5 text-left text-xs sm:text-sm font-medium font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={STATUS_COLUMNS.length} className="text-center py-6 text-gray-500">No data available in table</td>
              </tr>
            ) : (
              paginatedData.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  {STATUS_COLUMNS.map(col => (
                    <td key={col.key} className="px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-blue-700 font-semibold">
                      {row[col.key] ?? 0}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}

       {totalPages > 1 && (
               <div className="bg-white px-2 sm:px-4 py-3 border-t border-gray-200">
                 <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                   <div className="flex items-center text-xs sm:text-sm text-gray-700 mb-2 sm:mb-0">
                     <span>
                        Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, filteredSMS.length)} of {filteredSMS.length} results
                     </span>
                   </div>
                   <div className="flex items-center space-x-2">
                     <span className="text-xs sm:text-sm">Rows:</span>
                     <select
                       value={pageSize}
                       onChange={e => {
                         setPageSize(Number(e.target.value));
                         setPage(1);
                       }}
                       className="border border-gray-300 rounded px-2 py-1 text-xs sm:text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white cursor-pointer"
                     >
                       {PAGE_SIZE_OPTIONS.map(opt => (
                         <option key={opt} value={opt}>{opt}</option>
                       ))}
                     </select>
                     <button
                       onClick={() => setPage(page - 1)}
                       disabled={page === 1}
                       className="relative inline-flex items-center px-2 sm:px-3 py-2 rounded-md border border-gray-300 bg-white text-xs sm:text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                     >
                       <ChevronLeft className="w-4 h-4" />
                     </button>
                     {/* Dynamic pagination buttons */}
                     {(() => {
                       const pages = [];
                       const startPage = Math.max(1, page - 2);
                       const endPage = Math.min(totalPages, page + 2);
                       for (let i = startPage; i <= endPage; i++) {
                         pages.push(
                           <button
                             key={i}
                             onClick={() => setPage(i)}
                             className={`relative inline-flex items-center px-3 sm:px-4 py-2 rounded-md border text-xs sm:text-sm font-medium ${
                               page === i
                                 ? 'bg-blue-600 border-blue-600 text-white'
                                 : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                             }`}
                             disabled={page === i}
                           >
                             {i}
                           </button>
                         );
                       }
                       return pages;
                     })()}
                     <button
                       onClick={() => setPage(page + 1)}
                       disabled={page === totalPages}
                       className="relative inline-flex items-center px-2 sm:px-3 py-2 rounded-md border border-gray-300 bg-white text-xs sm:text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                     >
                       <ChevronRight className="w-4 h-4" />
                     </button>
                   </div>
                 </div>
               </div>
        )}
    
         
    </div>
  );
};

export default Practic;