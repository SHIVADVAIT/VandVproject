import React, { useState } from "react";
import { Calendar, Repeat2 } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { MdOutlineMyLocation } from "react-icons/md";
import { PiTicketLight } from "react-icons/pi";

// Updated train data (multiple trains, matching your screenshot style)
const trainResults = [
    
    {
        number: "12951",
        name: "Mumbai Rajdhani",
        from: "BCT",
        to: "NDLS",
        dep: "17:00",
        arr: "08:35",
        duration: "15hr 35min",
        dateDep: "Fri, 27 Jun",
        dateArr: "Sat, 28 Jun",
        runsOn: ["S", "M", "T", "W", "T", "F", "S"],
        runningStatus: "12951 Running Status",
        classes: [
            { type: "3A", tag: "Tatkal", price: "₹3200", status: "WL 2", chances: "60% Chances", guarantee: "", time: "a moment ago", available: false },
            { type: "2A", price: "₹4200", status: "Available 5", chances: "", guarantee: "Travel Guarantee", time: "a moment ago", available: true },
            { type: "1A", price: "₹6200", status: "Available 2", chances: "", guarantee: "Travel Guarantee", time: "a moment ago", available: true },
            { type: "3A", tag: "Tatkal", price: "₹3500", status: "WL 1", chances: "70% Chances", guarantee: "", time: "a moment ago", available: false },
        ],
    },
    {
        number: "12245",
        name: "Howrah Duronto",
        from: "HWH",
        to: "NDLS",
        dep: "18:30",
        arr: "11:00",
        duration: "16hr 30min",
        dateDep: "Fri, 27 Jun",
        dateArr: "Sat, 28 Jun",
        runsOn: ["S", "M", "T", "W", "T", "F", "S"],
        runningStatus: "12245 Running Status",
        classes: [
            { type: "3A", tag: "Tatkal", price: "₹2950", status: "WL 3", chances: "50% Chances", guarantee: "", time: "a moment ago", available: false },
            { type: "3A", tag: "Tatkal", price: "₹2950", status: "WL 3", chances: "50% Chances", guarantee: "", time: "a moment ago", available: false },
            { type: "2A", price: "₹3950", status: "Available 10", chances: "", guarantee: "Travel Guarantee", time: "a moment ago", available: true },
            { type: "1A", price: "₹5950", status: "NOT AVL", chances: "", guarantee: "", time: "2hr ago", available: false },
        ],
    },
];

export default function SearchResults() {
    const [from, setFrom] = useState("New Delhi (NDLS)");
    const [to, setTo] = useState("Howrah Jn (HWH)");
    const [date, setDate] = useState("27 Jun, Fri");
    const navigate = useNavigate();
	 const [startDate, setStartDate] = useState(new Date());

      function getClassCardStyle(cls) {
        if (cls.status.toLowerCase().includes("departed") || cls.status.toLowerCase().includes("not available")) {
            return "border-red-200 bg-red-50 text-red-600";
        }
        if (cls.status.toLowerCase().includes("available") || cls.guarantee) {
            return "border-green-200 bg-green-50 text-green-700";
        }
        if (cls.status.toLowerCase().includes("wl")) {
            return "border-green-200 bg-green-50 text-green-700";
        }
        return "border-gray-200 bg-white text-gray-700";
    }

    const handleSwap = () => {
        setFrom(to);
        setTo(from);
    };

    return (
        <div className="min-h-screen bg-[#f7f7fa] pb-16 sm:pb-4">
            {/* Top Search Header */}
            <div className="w-full flex justify-center py-2 sm:py-4 bg-[#f7f7fa]">
                <div className="w-full max-w-6xl px-2 sm:px-4">
                    {/* Search Bar Container */}
                    <div className="flex flex-col sm:flex-row w-full bg-gray-50 rounded-xl sm:rounded-2xl shadow-sm overflow-hidden relative">
                        {/* From */}
                        <div className="flex flex-1 items-center px-3 sm:px-4 py-2 sm:py-3 border-b sm:border-b-0 sm:border-r border-gray-200 min-w-0">
                            <span className="mr-2 flex-shrink-0">
                                <svg width="18" height="18" className="sm:w-[22px] sm:h-[22px]" fill="none" viewBox="0 0 24 24">
                                    <path d="M7 20v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" stroke="#222" strokeWidth="1.5" strokeLinecap="round" />
                                    <circle cx="12" cy="10" r="3" stroke="#222" strokeWidth="1.5" />
                                    <path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2" stroke="#222" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            </span>
                            <div className="min-w-0 flex-1">
                                <div className="text-xs sm:text-xs text-gray-500 font-medium">From</div>
                                <input
                                    type="text"
                                    value={from}
                                    onChange={e => setFrom(e.target.value)}
                                    className="bg-transparent border-none outline-none text-sm sm:text-base lg:text-lg font-semibold text-gray-900 leading-tight truncate w-full"
                                    placeholder="From Station"
                                />
                            </div>
                        </div>
                        {/* Swap */}
                        <div className="flex flex-col justify-center items-center absolute right-4 top-12 sm:relative sm:right-auto sm:top-auto z-10">
                            <button
                                className="bg-white shadow border border-gray-200 rounded-full p-1 sm:p-1.5 hover:bg-gray-100 transition"
                                onClick={handleSwap}
                                aria-label="Swap"
                            >
                                <Repeat2 className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
                            </button>
                        </div>
                        {/* To */}
                        <div className="flex flex-1 items-center px-3 sm:px-4 py-2 sm:py-3 border-b sm:border-b-0 sm:border-r border-gray-200 min-w-0">
                            <span className="mr-2 flex-shrink-0">
                                <svg width="18" height="18" className="sm:w-[22px] sm:h-[22px]" fill="none" viewBox="0 0 24 24">
                                    <path d="M7 20v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" stroke="#222" strokeWidth="1.5" strokeLinecap="round" />
                                    <circle cx="12" cy="10" r="3" stroke="#222" strokeWidth="1.5" />
                                    <path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2" stroke="#222" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            </span>
                            <div className="min-w-0 flex-1">
                                <div className="text-xs sm:text-xs text-gray-500 font-medium">To</div>
                                <input
                                    type="text"
                                    value={to}
                                    onChange={e => setTo(e.target.value)}
                                    className="bg-transparent border-none outline-none text-sm sm:text-base lg:text-lg font-semibold text-gray-900 leading-tight truncate w-full"
                                    placeholder="To Station"
                                />
                            </div>
                        </div>
                        {/* Date */}
                        <div className="flex items-center px-3 sm:px-4 py-2 sm:py-3 border-b sm:border-b-0 sm:border-r border-gray-200 min-w-0">
                            <div className="min-w-0 flex-1">
                                <div className="text-xs sm:text-xs text-gray-500 font-medium">Departure Date</div>
                                <input
                                    type="text"
                                    value={date}
                                    onChange={e => setDate(e.target.value)}
                                    className="bg-transparent border-none outline-none text-sm sm:text-base lg:text-lg font-semibold text-gray-900 leading-tight w-full"
                                    placeholder="Departure Date"
                                />
                            </div>
                        </div>
                        {/* Search Button */}
                        <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm sm:text-base lg:text-lg px-4 sm:px-7 py-3 sm:rounded-r-2xl transition whitespace-nowrap">
                            SEARCH
                        </button>
                    </div>
                </div>
            </div>

            {/* Date Selector */}
            <div className="max-w-5xl mx-auto flex flex-wrap gap-1 sm:gap-2 px-2 sm:px-6 py-2 text-xs sm:text-xs">
                {["Wed 25", "Thu 26", "Fri 27", "Sat 28", "Sun 29", "Mon 30", "Tue 1", "Wed 2"].map((d, i) => (
                    <button
                        key={d}
                        className={`px-2 sm:px-3 py-1 rounded-lg border text-xs sm:text-xs ${i === 2 ? "bg-orange-100 border-orange-400 text-orange-600 font-bold" : "bg-white border-gray-200 text-gray-700"} transition-all`}
                    >
                        {d}
                    </button>
                ))}
            </div>
 
{/* Status Cards Row */}
<div className="max-w-4xl mx-auto flex gap-3 px-2 py-3">
  {/* Running Status Card */}
  <div className="flex-1 flex items-center gap-2 border border-blue-200 bg-blue-50 rounded-xl px-3 py-2 shadow-sm cursor-pointer hover:bg-blue-100 transition">
    <MdOutlineMyLocation size={32} className="text-blue-600" />
    <div>
      <div className="font-semibold text-sm text-blue-900">Running Status</div>
      <div className="text-xs text-blue-700">Where's my train?</div>
    </div>
  </div>
  {/* PNR Status Card */}
  <div className="flex-1 flex items-center gap-2 border border-blue-200 bg-blue-50 rounded-xl px-3 py-2 shadow-sm cursor-pointer hover:bg-blue-100 transition">
    <PiTicketLight size={32} className="text-blue-600" />
    <div>
      <div className="font-semibold text-sm text-blue-900">PNR Status</div>
      <div className="text-xs text-blue-700">What's my trip status?</div>
    </div>
  </div>
</div>

            {/* Train Results */}
            <div className="max-w-4xl mx-auto px-2 py-2">
                {trainResults.map((train, idx) => (
                    <div key={train.number} className="bg-white rounded-xl shadow-sm mb-4 border overflow-hidden flex flex-col">
                        {/* Train Header */}
                        <div className="flex items-center justify-between px-3 pt-4 pb-1">
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-gray-800 text-base">{train.number}</span>
                                <span className="font-semibold text-gray-700 text-[14px]   sm:text-[16px] whitespace-nowrap">{train.name}</span>
                                <span className="ml-1 text-gray-400 text-xs">&#8594;</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">
                                    <svg width="14" height="14" fill="currentColor" className="text-yellow-400" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.122-6.545L.488 6.91l6.561-.955L10 0l2.951 5.955 6.561.955-4.756 4.635 1.122 6.545z"/></svg>
                                    {train.rating || "3.7"}
                                </span>
                                <button
                                    className="text-blue-600 underline text-xs font-medium"
                                    onClick={() => navigate('/schedule-of-train')}
                                >
                                    Schedule
                                </button>
                            </div>
                        </div>
                        {/* Timings Row */}
                        <div className="flex items-center justify-between px-3 pb-1">
                            <div className="flex flex-row items-center min-w-[60px] gap-2">
                                <span className="text-gray-700 font-bold sm:text-base text-xs">{train.dep}</span>
                                <span className="sm:text-base text-xs text-gray-500 font-bold">{train.from}</span>
                            </div>
                            <div className="flex flex-col items-center flex-1">
                                <span className="text-gray-400 font-semibold text-xs">{train.duration}</span>
                                <span className="w-23 sm:w-70 md:w-60 h-1 bg-gray-200 rounded-full my-1"></span>
                            </div>
                            <div className="flex flex-row items-center min-w-[60px] gap-2">
                                <span className="text-gray-700 font-bold sm:text-base text-xs">{train.arr}</span>
                                <span className="sm:text-base text-xs text-gray-500 font-bold">{train.to}</span>
                            </div>
                        </div>
                        {/* Classes - horizontally scrollable */}
                        <div className="flex gap-2 px-4 pb-3 overflow-x-auto scrollbar-thin">
                            {train.classes.map((cls, i) => (
                                <div key={i} className="flex flex-col items-center">
                                    {/* Time ago OUTSIDE the card */}
                                    <span className="text-[10px] text-gray-400 mb-1">{cls.time}</span>
                                    <div
                                        className={`flex flex-col justify-between border ${getClassCardStyle(cls)} rounded-lg px-3 py-3 min-w-[120px] w-[120px] h-[90px] items-start`}
                                    >
            <div className="flex justify-between items-center w-full mb-1">
  {/* Left: type + tag */}
  <div className="flex items-center gap-1">
    <span className="font-bold text-xs">{cls.type}</span>
    {cls.tag && (
      <span className="bg-green-100 text-green-700 rounded px-1 py-0.5 text-[10px] font-semibold">
        {cls.tag}
      </span>
    )}
  </div>

  {/* Right: price */}
  <div className="font-semibold text-xs text-gray-700">{cls.price}</div>
</div>


                                        <div className="font-bold text-xs mb-1">{cls.status}</div>
                                        {cls.status.toLowerCase().includes("departed") && (
                                            <div className="text-[11px] text-red-400">No more booking</div>
                                        )}
                                        {cls.chances && (
                                            <div className="text-[11px] text-orange-500 whitespace-nowrap">{cls.chances}</div>
                                        )}
                                        {cls.guarantee && (
                                            <div className="flex items-center gap-1 text-[11px] text-green-700 whitespace-nowrap">
                                                <span role="img" aria-label="guarantee">🛡️</span>
                                                <span>{cls.guarantee}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Bar (mobile only) */}
            <div className="fixed bottom-0 left-0 w-full bg-white border-t flex justify-around items-center py-2 text-xs z-40 sm:hidden">
                <div className="flex flex-col items-center">
                    <span role="img" aria-label="available">
                        ✅
                    </span>
                    <span>Available</span>
                </div>
                <div className="flex flex-col items-center">
                    <span role="img" aria-label="ac">
                        ❄️
                    </span>
                    <span>AC</span>
                </div>
                <div className="flex flex-col items-center">
                    <span role="img" aria-label="sort">
                        ↕️
                    </span>
                    <span>Sort</span>
                </div>
                <div className="flex flex-col items-center">
                    <span role="img" aria-label="filter">
                        ⚙️
                    </span>
                    <span>Filter</span>
                </div>
            </div>
        </div>
    );
}