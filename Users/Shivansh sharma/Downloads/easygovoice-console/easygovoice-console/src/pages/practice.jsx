import React, { useEffect, useState } from "react";
import {
  Edit2,
  X,
  Plus,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  Trash2,
} from "lucide-react";
import DeleteConfirmationModal from "../../../Components/DeleteConfirmationModal";
import { toast, ToastContainer } from "react-toastify";
import {
  AddNewAutoDialerUser,
  GetNewAutoDialerUser,
  EditUserAutoDialer,
  DeleteAutoDialerManageUserId
} from "../../../services/autoDialerManageUserService";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import { yearsToDays } from "date-fns/fp";
 

// Dummy user data for demonstration

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

export default function ManageUserAutoDialer() {
  const [searchTerm, setSearchTerm] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [editUser, setEditUser] = useState(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState("");
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [selectedUpdateId, setSelectedUpdateId] = useState(null);
  const [userList, setUserList] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [debouncedSearchInput, setDebouncedSearchInput] = useState(searchTerm);
  const [form, setForm] = useState({
    userid: "",
    dealer: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    status: "Active",
  });

  const [newForm, setNewForm] = useState({
    userid: "",
    password: "",
    dealer: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    date: null,
  });
  // const [error, setError] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchInput(searchTerm);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const fetchUsers = async () => {
    setLoading(true);
    //  setError('');
    try {
      let endpoint = `api/auto-dialer/manage/get-auto-dialer-cre?page=${page}&limit=${pageSize}`;
      if (debouncedSearchInput.trim()) {
        endpoint += `&search=${encodeURIComponent(
          debouncedSearchInput.trim()
        )}`;
      }
      const response = await GetNewAutoDialerUser(endpoint);
      if (response.success) {
        setUserList(response?.data ?? []);
        setTotalCount(response?.total ?? 0);
      }
    } catch (error) {
      console.error("API call failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, pageSize, debouncedSearchInput]);

  const handleDeleteUser = async () => {
    try {
      const response = await DeleteAutoDialerManageUserId(deleteTargetId);
      if (response?.success) {
        toast.success(response?.message ?? "User deleted successfully");
        setShowDeleteModal(false);
        fetchUsers();
      } else {
        toast.error(response?.message ?? "Failed to delete user");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Network error!");
    }
    setShowDeleteModal(false);
  };

  // Open modal and set form data
  const handleEdit = (user) => {
    setForm({
      userid: user.userId || "",
      accountName: user.name || "",
      mobile: user.mobile || "",
      email: user.email || "",
      address: user.address || "",
      city: user.city || "",
      state: user.state || "",
      pincode: user.pin || "",
      status: user.status || user.Status || "active",
      date: user.autoDialerExpiryDate || user.cDate || "",
      password: user.accountPassword || "",
    });
    setEditUser(user);
    setSelectedUpdateId(user.id);
  };

  // Handle form changes
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "radio" ? value : value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!selectedUpdateId) {
        toast.warning("Please select a user to update.");
        return;
      }

      // Prepare payload for edit
      const payload = {
        creId: form.userid,
        accountName: form.accountName,
        mobile: form.mobile,
        email: form.email,
        address: form.address,
        state: form.state,
        City: form.city,
        pinCode: form.pincode,
        autoDialerExpiryDate: form.date,
        status: form.status,
      };
      const response = await EditUserAutoDialer(selectedUpdateId, payload);
      if (response.success) {
        toast.success(response?.message ?? "User updated successfully");
      }
    } catch (error) {
      console.error("Error updating user:", error);
    } finally {
      setLoading(false);
      setEditUser(false);
    }
  };

  // Handle new modal changes
  const handleNewChange = (e) => {
    const { name, value } = e.target;
    setNewForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Date picker handler
  const handleDateChange = (date) => {
    setNewForm((prev) => ({
      ...prev,
      date: date,
    }));
  };

  // Handle new modal save (dummy)
  const handleNewSave = async (e) => {
    if (e) e.preventDefault();
    // Validate all fields are filled
    const requiredFields = [
      'userid', 'password', 'accountName', 'mobile', 'email', 'address', 'state', 'city', 'pincode', 'date'
    ];
    for (const field of requiredFields) {
      if (!newForm[field] || (typeof newForm[field] === 'string' && newForm[field].trim() === '')) {
        toast.error('All fields are required.');
        return;
      }
    }
     const mobilePattern = /^[6-9][0-9]{9}$/;
    if (!mobilePattern.test(newForm.mobile)) {
      toast.error('Mobile must be 10 digits and start with 9, 8, 7, or 6.');
      return;
    }
    setLoading(true);
    try {
      const payload = {
        creId: newForm.userid,
        accountPassword: newForm.password,
        accountName: newForm.accountName,
        mobile: newForm.mobile,
        email: newForm.email,
        address: newForm.address,
        state: newForm.state,
        City: newForm.city,
        pinCode: newForm.pincode,
        autoDialerExpiryDate: newForm.date ? format(newForm.date, 'yyyy-MM-dd') : ''
      };
      const response = await AddNewAutoDialerUser({ payload: payload });
      if (response?.success) {
        toast.success(response?.message);
        setShowNewModal(false);
        setNewForm({
          userid: '',
          password: '',
          dealer: '',
          mobile: '',
          email: '',
          address: '',
          city: '',
          state: '',
          pincode: '',
          date: null
        });
      }
    } catch (error) {
      console.log("Error on uploading data: ", error);
      toast.error(error?.response?.data?.error ?? 'Network Error!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto min-h-screen pt-2 pb-12 px-2 sm:px-4">
      <ToastContainer autoClose={3000} />
      {/* New Customer Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl mx-2 flex flex-col relative max-h-[95vh]">
            {/* Modal Header */}

            <div className="bg-gray-800 text-white text-lg font-semibold px-6 py-3 rounded-t-lg flex items-center justify-between">
              <span> Add New Customer</span>
              <button
                onClick={() => setShowNewModal(false)}
                className="text-gray-500 hover:text-red-600"
                aria-label="Close"
              >
                <X size={22} />
              </button>
            </div>
            {/* Scrollable Content */}
            <form
              className="flex-1 overflow-y-auto px-4 py-2"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <label className="block font-medium mb-1">User ID</label>
                  <input
                    type="text"
                    name="userid"
                    placeholder="Enter User Id"
                    value={newForm.userid}
                    onChange={handleNewChange}
                    className="w-full border border-gray-300 rounded px-2 py-1"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">
                    Enter Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter password"
                      value={newForm.password}
                      onChange={handleNewChange}
                      className="w-full border border-gray-300 rounded px-2 py-1 pr-10"
                      required
                    />
                    <button
                      type="button"
                      tabIndex={-1}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
                      onClick={() => setShowPassword((v) => !v)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block font-medium mb-1">Account Name</label>
                  <input
                    type="text"
                    name="accountName"
                    placeholder="Enter Account Name"
                    value={newForm.accountName}
                    onChange={handleNewChange}
                    className="w-full border border-gray-300 rounded px-2 py-1"
                  />
                </div>

                <div>
                  <label className="block font-medium mb-1">Mobile No</label>
                  <input
                    type="tel"
                    placeholder="Enter Valid Mobile No."
                    name="mobile"
                    value={newForm.mobile}
                    onChange={e => {
                      // Only allow numbers
                      const value = e.target.value.replace(/[^0-9]/g, "");
                      setNewForm(prev => ({ ...prev, mobile: value }));
                    }}
                    pattern="^[6-9][0-9]{9}$"
                    maxLength={10}
                    minLength={10}
                    required
                    className="w-full border border-gray-300 rounded px-2 py-1"
                  />
                  <span className="text-xs text-gray-500">Mobile must start with 9, 8, 7, or 6 and be 10 digits.</span>
                </div>

                <div>
                  <label className="block font-medium mb-1">Email ID</label>
                  <input
                    type="email"
                    placeholder="Enter Valid Email"
                    name="email"
                    value={newForm.email}
                    onChange={handleNewChange}
                    className="w-full border border-gray-300 rounded px-2 py-1"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Address</label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={newForm.address}
                    onChange={handleNewChange}
                    className="w-full border border-gray-300 rounded px-2 py-1"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">State</label>
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={newForm.state}
                    onChange={handleNewChange}
                    className="w-full border border-gray-300 rounded px-2 py-1"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={newForm.city}
                    onChange={handleNewChange}
                    className="w-full border border-gray-300 rounded px-2 py-1"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Pin Code</label>
                  <input
                    type="text"
                    name="pincode"
                    placeholder="Pin Code"
                    value={newForm.pincode}
                    onChange={handleNewChange}
                    className="w-full border border-gray-300 rounded px-2 py-1"
                  />
                </div>

                <div>
                  <label className="block font-medium mb-1">Select Date</label>
                  <DatePicker
                    selected={newForm.date}
                    onChange={handleDateChange}
                    dateFormat="dd-MM-yyyy"
                    placeholderText="Select date"
                    className="w-full border border-gray-300 rounded px-2 py-1"
                  />
                </div>
              </div>
            </form>

            <div className="sticky top-0 z-10 bg-white border-b border-gray-200 flex flex-col items-center pt-4 pb-2">
              <div className="flex w-full justify-between items-center px-4"></div>
              <button
                type="button"
                onClick={handleNewSave}
                className="mt-2 mb-1 bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded font-medium text-base transition-colors w-full max-w-[200px]"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl mx-2 p-0 sm:p-0 relative overflow-y-auto max-h-[95vh]">
            <div className="bg-gray-800 text-white text-lg font-semibold px-6 py-3 rounded-t-lg flex items-center justify-between">
              <span>User Details</span>
              <button
                onClick={() => setEditUser(null)}
                className="hover:text-red-400"
              >
                <X size={22} />
              </button>
            </div>
            <form onSubmit={handleUpdate} className="p-0 bg-white">
              <table className="w-full border border-gray-200">
                <tbody>
                  <tr>
                    <td className="py-2 px-3 border-b border-gray-200 w-1/3 font-medium">
                      User ID :
                    </td>
                    <td className="py-2 px-3 border-b border-gray-200">
                      <input
                        type="text"
                        name="userid"
                        value={form.userid}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-2 py-1 bg-[#dcdcdc9e] text-gray-500 cursor-not-allowed"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 border-b border-gray-200 font-medium">
                      Account Name :
                    </td>
                    <td className="py-2 px-3 border-b border-gray-200">
                      <input
                        type="text"
                        name="accountName"
                        value={form.accountName}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-2 py-1"
                      />
                    </td>
                  </tr>

                  <tr>
                    <td className="py-2 px-3 border-b border-gray-200 font-medium">
                      Mobile No :
                    </td>
                    <td className="py-2 px-3 border-b border-gray-200">
                      <input
                        type="text"
                        name="mobile"
                        value={form.mobile}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-2 py-1"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 border-b border-gray-200 font-medium">
                      Email ID :
                    </td>
                    <td className="py-2 px-3 border-b border-gray-200">
                      <input
                        type="text"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-2 py-1"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 border-b border-gray-200 font-medium">
                      Address :
                    </td>
                    <td className="py-2 px-3 border-b border-gray-200">
                      <input
                        type="text"
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-2 py-1"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 border-b border-gray-200 font-medium">
                      City :
                    </td>
                    <td className="py-2 px-3 border-b border-gray-200">
                      <input
                        type="text"
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-2 py-1"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 border-b border-gray-200 font-medium">
                      State :
                    </td>
                    <td className="py-2 px-3 border-b border-gray-200">
                      <input
                        type="text"
                        name="state"
                        value={form.state}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-2 py-1"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 border-b border-gray-200 font-medium">
                      Pin Code :
                    </td>
                    <td className="py-2 px-3 border-b border-gray-200">
                      <input
                        type="text"
                        name="pincode"
                        value={form.pincode}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-2 py-1"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 border-b border-gray-200 font-medium">
                      Date :
                    </td>
                    <td className="py-2 px-3 border-b border-gray-200">
                      <DatePicker
                        selected={form.date ? new Date(form.date) : null}
                        onChange={(date) =>
                          setForm((prev) => ({
                            ...prev,
                            date: date ? format(date, "dd-MM-yyyy") : "",
                          }))
                        }
                        dateFormat="yyyy-MM-dd"
                        placeholderText="Select date"
                        className="w-full border border-gray-300 rounded px-2 py-1"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 border-b border-gray-200 font-medium">
                      Status :
                    </td>
                    <td className="py-2 px-3 border-b border-gray-200">
                      <label className="mr-4">
                        <input
                          type="radio"
                          name="status"
                          value="active"
                          checked={form.status === "active"}
                          onChange={handleChange}
                          className="mr-1"
                        />
                        Active
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="status"
                          value="inactive"
                          checked={form.status === "inactive"}
                          onChange={handleChange}
                          className="mr-1"
                        />
                        Inactive
                      </label>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="flex justify-center mt-6 mb-2">
                <button
                  type="submit"
                  className="bg-green-700 hover:bg-green-800 text-white px-8 py-2 rounded font-semibold text-base transition-colors"
                >
                  UPDATE
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 rounded-lg mb-2">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3 gap-2">
            <div className="flex items-center space-x-3 sm:space-x-4 mb-2 md:mb-0">
              <div className="p-2 sm:p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg">
                <Plus className="w-5 h-5  text-white" />
              </div>
              <div>
                <h1 className="text-[14px] sm:text-[16px]  font-bold text-gray-900">
                  User Details
                </h1>
                <p className="text-[10px] sm:text-[12px] text-gray-600 mt-1">
                  View and manage your customer users below
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-4 sm:mt-0">
              <button
                className="flex items-center text-[11px] sm:text-[12px] gap-1 bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 font-medium shadow"
                onClick={() => setShowNewModal(true)}
              >
                <Plus size={18} /> New
              </button>
              <div className="relative sm:w-64 w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    className="text-gray-400"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search Users..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setPage(1);
                  }}
                  className="pl-10 pr-4 py-2 w-full text-[10px] sm:text-[12px] border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 px-2 md:px-4 lg:px-8">
        <div className="flex items-center mb-2 md:mb-0"></div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 ">
        <div className="overflow-x-auto">
          <table className="  divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                {/* <th className="px-6 py-5 text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase text-center tracking-wider whitespace-nowrap">S. No. </th> */}
                <th className="px-6 py-5 text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase tracking-wider text-center whitespace-nowrap">
                  User Id
                </th>
                <th className="px-6 py-5 text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase tracking-wider text-center whitespace-nowrap">
                  Dealer Name
                </th>
                <th className="px-6 py-5   text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                  Mobile
                </th>
                {/* <th className="px-6 py-5 text-left text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap">IMEI No.</th> */}
                <th className="px-6 py-5   text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                  Email ID
                </th>
                <th className="px-6 py-5   text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                  PIN
                </th>
                 <th className="px-6 py-5   text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                  Status
                </th>
                <th className="px-6 py-5   text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                  City
                </th>
                <th className="px-6 py-5   text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                  State
                </th>
                <th className="px-6 py-5   text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                  Date
                </th>
                <th className="px-6 py-5   text-[12px] sm:text-[13px] font-bold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {userList.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="text-center py-6 text-gray-500 text-xs sm:text-sm"
                  >
                    No data available in table
                  </td>
                </tr>
              ) : (
                userList.map((user, idx) => (
                  <tr key={user.id}>
                    {/* <td className="px-6 py-4 whitespace-nowrap text-[11px] sm:text-[12px] text-center text-gray-700">{(currentPage - 1) * rowsPerPage + idx + 1}</td> */}
                    <td className="px-6 py-4 whitespace-nowrap text-[11px] sm:text-[12px] text-center text-gray-700">
                      {user.userId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[11px] sm:text-[12px] text-center text-gray-700">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[11px] sm:text-[12px] text-center text-gray-700">
                      {user.mobile}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[11px] sm:text-[12px] text-center text-gray-700">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[11px] sm:text-[12px] text-center text-gray-700">
                      {user.pin}
                    </td>
                     <td className="px-6 py-4 whitespace-nowrap text-[11px] sm:text-[12px] text-center text-gray-700">
                      {user.Status}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[11px] sm:text-[12px] text-center text-gray-700">
                      {user.city}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[11px] sm:text-[12px] text-center text-gray-700">
                      {user.state}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-[11px] sm:text-[12px] text-center text-gray-700">
                      {user.cDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[11px] sm:text-[12px] text-center text-gray-700">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          className="text-blue-600 hover:text-blue-800"
                          title="Edit"
                          onClick={() => handleEdit(user)}
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          className="text-red-600 hover:text-red-800"
                          title="Delete"
                          onClick={() => {
                            setUserToDelete(user);
                            setDeleteTargetId(user.id);
                            setShowDeleteModal(true);
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls  */}
        {userList.length > 0 && (
          <div className="bg-white px-2 sm:px-4 py-3 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
              <div className="flex items-center text-[11px] sm:text-[12px] text-gray-700 mb-2 sm:mb-0">
                <span className="text-[11px] sm:text-[12px]">
                  Showing {(page - 1) * pageSize + 1} to{" "}
                  {Math.min(page * pageSize, totalCount)} of {totalCount}{" "}
                  results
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
                  className="border border-gray-300 rounded px-2 py-1 text-[11px] sm:text-[12px] focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white cursor-pointer"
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
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {(() => {
                  const pages = [];
                  const totalPages = Math.ceil(totalCount / pageSize);
                  const startPage = Math.max(1, page - 2);
                  const endPage = Math.min(totalPages, page + 2);
                  for (let i = startPage; i <= endPage; i++) {
                    pages.push(
                      <button
                        key={i}
                        onClick={() => setPage(i)}
                        className={`relative inline-flex items-center px-3 sm:px-4 py-2 rounded-md border text-[11px] sm:text-[12px] font-medium ${
                          page === i
                            ? "bg-blue-600 border-blue-600 text-white"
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
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Delete Confirmation Modal */}
        <DeleteConfirmationModal
          open={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDeleteUser}
          message={`Are you sure you want to delete user "${userToDelete?.userid}"?`}
        />
      </div>
    </div>
  );
}