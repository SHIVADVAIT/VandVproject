import React, { useState } from "react";
import { Calendar, Repeat2 } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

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
    const [from, setFrom] = useState("GZB - Ghaziabad");
    const [to, setTo] = useState("ALJN - Aligarh Jn");
    const [date, setDate] = useState("26 Jun, Thu");
    const [selectedDate, setSelectedDate] = useState(1); // index of selected date
    const navigate = useNavigate();

    // Example date options
    const dateOptions = [
        { label: "Wed, 25", sub: "Filling Fast" },
        { label: "Thu, 26", sub: "Filling Fast" },
        { label: "Fri, 27", sub: "Filling Fast" },
        { label: "Sat, 28", sub: "Filling Fast" },
        { label: "Sun, 29", sub: "Filling Fast" },
        { label: "Mon, 30", sub: "Filling Fast" },
        { label: "Tue, 1", sub: "Filling Fast" },
        { label: "Wed, 2", sub: "Filling Fast" },
    ];

    // Helper for class card color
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

    return (
        <div className="min-h-screen bg-[#f7f7fa] pb-16 sm:pb-4">
            {/* Top Search Header */}
            <div className="w-full flex flex-col items-center py-2 bg-[#f7f7fa]">
                <div className="w-full max-w-2xl px-2">
                    <div className="flex items-center justify-between mb-2">
                        <button className="text-xl text-gray-700 px-2">&#8592;</button>
                        <div className="flex-1 text-center font-semibold text-gray-700 truncate">
                            {from} <span className="text-gray-400">&#8594;</span> {to}
                        </div>
                        <div className="w-8"></div>
                    </div>
                    <div className="rounded-2xl bg-white shadow px-4 py-2 flex flex-col items-center">
                        <div className="text-xs text-gray-500">{date}</div>
                    </div>
                </div>
            </div>

            {/* Date Selector */}
            <div className="w-full overflow-x-auto bg-white border-b border-gray-100">
                <div className="flex min-w-max px-2 py-2 gap-2">
                    {dateOptions.map((d, i) => (
                        <button
                            key={d.label}
                            onClick={() => setSelectedDate(i)}
                            className={`flex flex-col items-center px-3 py-1 rounded-lg border transition-all min-w-[80px] ${
                                i === selectedDate
                                    ? "border-blue-500 bg-blue-50 text-blue-700 font-bold"
                                    : "border-gray-200 bg-white text-gray-700"
                            }`}
                        >
                            <span className="text-xs">{d.label.split(",")[1]?.trim() || ""}</span>
                            <span className="text-[10px]">{d.sub}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Train Results */}
            <div className="max-w-2xl mx-auto px-2 py-2">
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
                        <div className="flex gap-2 px-3 pb-3 overflow-x-auto scrollbar-thin">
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
        </div>
    );
}