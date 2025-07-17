import React, { useState, useEffect } from "react";
import { Database, Search } from "lucide-react";



// const STATUS_LIST = [
//   { label: "Not Answering(Ringing)", key: "not_answering", count: 0 },
//   { label: "Customer Not Interested", key: "not_interested", count: 0 },
//   { label: "Call Rescheduled", key: "rescheduled", count: 0 },
//   { label: "Not Reachable", key: "not_reachable", count: 0 },
//   { label: "Switched Off", key: "switched_off", count: 0 },
//   { label: "Call Disconnected", key: "disconnected", count: 0 },
//   { label: "Wrong Number", key: "wrong_number", count: 0 },
//   { label: "Booking", key: "booking", count: 0 },
//   { label: "Busy", key: "busy", count: 0 },
//   { label: "Vehicle Sold", key: "vehicle_sold", count: 0 },
// ];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];
const mockData = [];

const AutoDailerDataAllot = () => {
  const [dataType, setDataType] = useState("");
  const [qty, setQty] = useState("");
  const [serviceType, setServiceType] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [tableData, setTableData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
   const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];


  // Fetch data from API
 
  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, [dataType, page, pageSize]);


  const handleAllotData = async () => {
    let selectType = "";
    if (dataType === "Type1") selectType = "Lost Customer";
    else if (dataType === "Type2") selectType = "Active Customer";
    else selectType = "";

    // Build endpoint as requested
    let endpoint = `api/auto-dialer/cre/data/allot-data-l1`;


    // Prepare payload
    const payload = {
      uploadType: selectType,  
      quantity: parseInt(qty) 
      // serviceType,
      // fromDate,
      // toDate,
    };

    try {
      setLoading(true);
    //  const response = await PostAutoDialerAllotData(endpoint, {payload: payload});
    //  if(response.success){toast.success('Data allotted successfully!');}
       
    } catch (error) {
      // toast.error('Failed to allot data.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      let selectType = "";
      if (dataType === "Type1") selectType = "Lost Customer";
      else if (dataType === "Type2") selectType = "Active Customer";
      else selectType = "";

      // Build endpoint as requested
      let endpoint = `api/auto-dialer/cre/data/get-upload-data-type?uploadType=${encodeURIComponent(selectType)}&limit=${pageSize}`;
    //   const response = a
    //   if (response.success) {
    //     setTableData(response.data || []);
    //     setTotalCount(response.total || 0);
    //   } else {
    //     setTableData([]);
    //     setTotalCount(0);
    //   }
    } catch (error) {
      setTableData([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = () => {
    handleAllotData();
  };

  // Date helpers
  const today = new Date();
  const minDate = new Date();
  minDate.setMonth(minDate.getMonth() - 2);


  


  return (
    <div className="bg-white pb-4 ">
      {/* Header (Summary style) */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="p-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl shadow-lg">
                <Database className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-[14px] sm:text-[16px] font-bold text-gray-900">
                  Data Allot
                </h1>
                <p className="text-[10px] sm:text-[12px] text-gray-600 mt-1">
                  Allot data to agents with filters below
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar (Summary style) */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4 mb-6 mt-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {/* Data Type */}
          <div>
            <label className="text-gray-800 text-[12px] sm:text-[14px] font-medium mb-1 block">
              Select Data Type
            </label>
          <select
  className="rounded px-4 py-3 text-[10px] sm:text-[12px] border border-gray-200 bg-white w-full min-w-[150px]"
  value={dataType}
  onChange={(e) => {
    setDataType(e.target.value);
    alert("Data type changed to: " + e.target.value);
  }}
>

              <option value="">Select</option>
              <option value="Lost Customer">Lost Customer</option>
              <option value="Active Customer">Active Customer</option>
            </select>
          </div>
          {/* QTY */}
          <div>
            <label className="text-gray-800 text-[12px] sm:text-[14px] font-medium mb-1 block">
              QTY
            </label>
            <input
              type="number"
              className="rounded px-4 py-3 text-[10px] sm:text-[12px] border border-gray-200 bg-white text-center w-full min-w-[90px]"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              placeholder="QTY"
            />
          </div>
          {/* Service Type */}
          <div>
            <label className="text-gray-800 text-[12px] sm:text-[14px] font-medium mb-1 block">
              Service Type
            </label>
            <select
              className="rounded px-4 py-3 text-[10px] sm:text-[12px] border border-gray-200 bg-white w-full min-w-[150px]"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Service1">Service 1</option>
              <option value="Service2">Service 2</option>
            </select>
          </div>
          {/* From Date */}
          <div>
            <label className="text-gray-800 text-[12px] sm:text-[14px] font-medium mb-1 block">
              From Date
            </label>
            <input
              type="date"
              className="rounded px-4 py-3 text-[10px] sm:text-[12px] border border-gray-200 bg-white w-full min-w-[150px]"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              max={today.toISOString().split("T")[0]}
              min={minDate.toISOString().split("T")[0]}
            />
          </div>
          {/* To Date */}
          <div>
            <label className="text-gray-800 text-[12px] sm:text-[14px] font-medium mb-1 block">
              To Date
            </label>
            <input
              type="date"
              className="rounded px-4 py-3 text-[10px] sm:text-[12px] border border-gray-200 bg-white w-full min-w-[150px]"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              max={today.toISOString().split("T")[0]}
              min={minDate.toISOString().split("T")[0]}
            />
          </div>
          {/* Assign Button */}
          <div className="flex items-end">
            <button
              className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded text-[10px] sm:text-[12px] font-semibold shadow w-full min-w-[120px]"
              onClick={handleAssign}
            >
              Assign
            </button>
          </div>
        </div>
      </div>

      {/* Table Controls (Summary style) */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between mb-2 px-2 md:px-4 lg:px-8">
 
        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 text-[11px] sm:text-[12px]"
              placeholder="Search..."
            />
          </div>
        </div>
      </div>

      {/* Table (Summary style) */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-x-auto max-w-7xl mx-auto">
        {loading ? (
          <div className="py-12 text-center text-gray-500">Loading...</div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">S No.</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Frame_No</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Mobile</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Reg_No</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Model</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Due_date</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Service_Type</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tableData.length > 0 ? (
                tableData.map((row, idx) => (
                  <tr
                    key={row.id || idx}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#e5e6fa]"}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">{(page - 1) * pageSize + idx + 1}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{row.frameNumber}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{row.customerName}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{row.customerMobile}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{row.registrationNumber}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{row.model}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{row.DueDate}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{row.serviceType}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-8 text-center text-gray-500">No data available in table</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination Controls  */}
      {tableData.length > 0 && (
        <div className="bg-white px-2 sm:px-4 py-3 border-t border-gray-200 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center text-[11px] sm:text-[12px] text-gray-700 mb-2 sm:mb-0">
              <span className="text-[11px] sm:text-[12px]">
                Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, totalCount)} of {totalCount} results
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[11px] sm:text-[12px]">Rows:</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                className="border border-gray-300 rounded px-2 py-1 text-[11px] sm:text-[12px] focus:outline-none focus:ring-red-500 focus:border-red-500 bg-white cursor-pointer"
              >
                {PAGE_SIZE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="relative inline-flex items-center px-2 sm:px-3 py-2 rounded-md border border-gray-300 bg-white text-[11px] sm:text-[12px] font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {"<"}
              </button>
              {(() => {
                const pages = [];
                const totalPagesToShow = Math.ceil(totalCount / pageSize);
                const startPage = Math.max(1, page - 2);
                const endPage = Math.min(totalPagesToShow, page + 2);
                for (let i = startPage; i <= endPage; i++) {
                  pages.push(
                    <button
                      key={i}
                      onClick={() => setPage(i)}
                      className={`relative inline-flex items-center px-3 sm:px-4 py-2 rounded-md border text-[11px] sm:text-[12px] font-medium ${
                        page === i
                          ? "bg-red-500 border-red-500 text-white"
                          : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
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
                disabled={page === Math.ceil(totalCount / pageSize)}
                className="relative inline-flex items-center px-2 sm:px-3 py-2 rounded-md border border-gray-300 bg-white text-[11px] sm:text-[12px] font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {">"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutoDailerDataAllot;