import React, { useState } from "react";
import { MdArrowBack } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";

const sources = [
  "Kozhikode",
  "Ernakulam",
  "Thrissur",
  "Palakkad",
];
const destinations = [
  "Thiruvananthapuram",
  "Kollam",
  "Alappuzha",
  "Kottayam",
];
const quotas = [
  "GENERAL",
  "LADIES",
  "TATKAL",
  "PREMIUM TATKAL",
];

const seatData = [
  {
    date: "27 Jun",
    day: "Fri",
    CC: {
      status: "TRAIN DEPARTED",
      note: "No More Booking",
      time: "7 hour ago",
      color: "text-red-500",
      percent: null,
      available: null,
    },
    S2: {
      status: "TRAIN DEPARTED",
      note: "No More Booking",
      time: "2 hour ago",
      color: "text-red-500",
      percent: null,
      available: null,
    },
  },
  {
    date: "28 Jun",
    day: "Sat",
    CC: {
      status: "GNWL52/WL32",
      percent: "35%",
      color: "text-yellow-600",
      time: "30 min ago",
      available: null,
    },
    S2: {
      status: "GNWL103/WL56",
      percent: "37%",
      color: "text-yellow-600",
      time: "1 hour ago",
      available: null,
    },
  },
  {
    date: "29 Jun",
    day: "Sun",
    CC: {
      status: "GNWL57/WL45",
      percent: "41%",
      color: "text-yellow-600",
      time: "checked now",
      available: null,
    },
    S2: {
      status: "GNWL149/WL105",
      percent: "38%",
      color: "text-yellow-600",
      time: "21 min ago",
      available: null,
    },
  },
  {
    date: "30 Jun",
    day: "Mon",
    CC: {
      status: "GNWL35/WL28",
      percent: "56%",
      color: "text-yellow-600",
      time: "30 min ago",
      available: null,
    },
    S2: {
      status: "GNWL44/WL34",
      percent: "56%",
      color: "text-yellow-600",
      time: "21 min ago",
      available: null,
    },
  },
  {
    date: "01 Jul",
    day: "Tue",
    CC: {
      status: "GNWL9/WL7",
      percent: "85%",
      color: "text-green-600",
      time: "30 min ago",
      available: null,
    },
    S2: {
      status: "AVAILABLE-0386",
      percent: null,
      color: "text-green-600",
      time: "21 min ago",
      available: "Available",
    },
  },
  {
    date: "02 Jul",
    day: "Wed",
    CC: {
      status: "GNWL1/WL1",
      percent: "91%",
      color: "text-green-600",
      time: "30 min ago",
      available: null,
    },
    S2: {
      status: "AVAILABLE-0479",
      percent: null,
      color: "text-green-600",
      time: "21 min ago",
      available: "Available",
    },
  },
  {
    date: "03 Jul",
    day: "Thu",
    CC: {
      status: "GNWL13/WL12",
      percent: "75%",
      color: "text-green-600",
      time: "30 min ago",
      available: null,
    },
    S2: {
      status: "AVAILABLE-0482",
      percent: null,
      color: "text-green-600",
      time: "21 min ago",
      available: "Available",
    },
  },
  {
    date: "04 Jul",
    day: "Fri",
    CC: {
      status: "GNWL15/WL14",
      percent: "74%",
      color: "text-green-600",
      time: null,
      available: null,
    },
    S2: {
      status: "AVAILABLE-0282",
      percent: null,
      color: "text-green-600",
      time: null,
      available: "Available",
    },
  },
];

export default function SeatAvailability() {
  const [source, setSource] = useState(sources[0]);
  const [destination, setDestination] = useState(destinations[0]);
  const [quota, setQuota] = useState(quotas[0]);

  return (
    <div className="min-h-screen bg-white text-[14px] sm:text-base">
      {/* Header */}
      <div className="flex items-center justify-between px-2 sm:px-3 py-2  shadow-sm">
        <button className="p-1">
          <MdArrowBack size={22} className="sm:size-[26px]" />
        </button>
        <div className="font-semibold text-base sm:text-lg text-gray-800 flex-1 text-center -ml-6 sm:-ml-8">
          Seat Availability Calendar
        </div>
        <button className="p-1">
          <FaWhatsapp size={18} className="text-green-500 sm:size-[22px]" />
        </button>
      </div>

      {/* Train Info */}
      <div className="px-2 sm:px-4 py-2">
        <div className="font-bold text-base sm:text-lg text-gray-800">12075 - TVC JANSHATABDI</div>
        <div className="flex items-center gap-1 sm:gap-2 mt-1">
          <span className="text-gray-600 text-xs sm:text-sm">Runs On :</span>
          <span className="text-green-600 font-semibold text-sm sm:text-base tracking-widest">M T W T F S S</span>
        </div>
        {/* Responsive row for selectors */}
        <div className="flex flex-row gap-2 sm:gap-6 mt-2 w-full">
          <div className="flex-1 min-w-0">
            <div className="text-[11px] sm:text-xs text-gray-400">Source</div>
            <select
              className="font-semibold text-gray-700   rounded px-1 py-1 bg-white w-full text-xs sm:text-sm"
              value={source}
              onChange={e => setSource(e.target.value)}
            >
              {sources.map(src => (
                <option key={src} value={src}>{src}</option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] sm:text-xs text-gray-400">Destination</div>
            <select
              className="font-semibold text-gray-700 border rounded px-1 py-1 bg-white w-full text-xs sm:text-sm"
              value={destination}
              onChange={e => setDestination(e.target.value)}
            >
              {destinations.map(dest => (
                <option key={dest} value={dest}>{dest}</option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] sm:text-xs text-gray-400">Quota</div>
            <select
              className="font-semibold text-gray-700  rounded px-1 py-1 bg-white w-full text-xs sm:text-sm"
              value={quota}
              onChange={e => setQuota(e.target.value)}
            >
              {quotas.map(q => (
                <option key={q} value={q}>{q}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto px-1 sm:px-2">
        <table className="min-w-full  rounded-lg  text-xs sm:text-sm">
          <thead>
            <tr>
              <th className="py-1 px-1 sm:py-2 sm:px-2 bg-gray-100 text-left font-bold text-gray-700 "> </th>
              <th className="py-1 px-1 sm:py-2 sm:px-2 bg-gray-100 text-center font-bold text-gray-700 ">CC</th>
              <th className="py-1 px-1 sm:py-2 sm:px-2 bg-gray-100 text-center font-bold text-gray-700 ">2S</th>
            </tr>
          </thead>
          <tbody>
            {seatData.map((row, idx) => (
              <tr key={row.date} className={idx % 2 === 0 ? "bg-white" : "bg-white-50"}>
                {/* Date & Day */}
                <td className="py-1 px-1 sm:py-2 sm:px-2  align-top">
                  <div className="font-bold text-[13px] sm:text-[15px] text-gray-700">{row.date}</div>
                  <div className="text-[11px] sm:text-xs text-gray-500">{row.day}</div>
                </td>
                {/* CC */}
                <td className="py-1 px-1 sm:py-2 sm:px-2  align-top text-center">
                  <div className={`font-semibold text-xs ${row.CC.color}`}>
                    {row.CC.status}
                  </div>
                  {row.CC.note && (
                    <div className="text-xs text-red-500">{row.CC.note}</div>
                  )}
                  {row.CC.percent && (
                    <div className="text-xs" style={{ color: row.CC.color.replace("text-", "") }}>
                      [{row.CC.percent}]
                    </div>
                  )}
                  {row.CC.available && (
                    <div className="text-xs text-green-600">{row.CC.available}</div>
                  )}
                  {row.CC.time && (
                    <div className="text-[11px] text-gray-500 mt-1">({row.CC.time})</div>
                  )}
                </td>
                {/* 2S */}
                <td className="py-1 px-1 sm:py-2 sm:px-2  align-top text-center">
                  <div className={`font-semibold text-xs ${row.S2.color}`}>
                    {row.S2.status}
                  </div>
                  {row.S2.note && (
                    <div className="text-xs text-red-500">{row.S2.note}</div>
                  )}
                  {row.S2.percent && (
                    <div className="text-xs" style={{ color: row.S2.color.replace("text-", "") }}>
                      [{row.S2.percent}]
                    </div>
                  )}
                  {row.S2.available && (
                    <div className="text-xs text-green-600">{row.S2.available}</div>
                  )}
                  {row.S2.time && (
                    <div className="text-[11px] text-gray-500 mt-1">({row.S2.time})</div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="text-center text-[11px] sm:text-xs text-gray-500 py-2 sm:py-3">
        Tap on cells to Refresh Availability
      </div>
    </div>
  );
}