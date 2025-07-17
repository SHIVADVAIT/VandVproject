import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ArrowLeftRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const stations = [
	{ id: 1, name: "New Delhi", code: "NDLS" },
	{ id: 2, name: "Mumbai Central", code: "BCT" },
	{ id: 3, name: "Chennai Central", code: "MAS" },
	{ id: 4, name: "Kolkata", code: "HWH" },
	{ id: 5, name: "Bangalore City", code: "SBC" },
	{ id: 6, name: "Hyderabad", code: "SC" },
	{ id: 7, name: "Pune Junction", code: "PUNE" },
	{ id: 8, name: "Ahmedabad", code: "ADI" },
	{ id: 9, name: "Jaipur", code: "JP" },
	{ id: 10, name: "Lucknow", code: "LJN" },
];

export default function SearchComponent() {
	const [selected, setSelected] = useState("book");
	const [fromStation, setFromStation] = useState("");
	const [toStation, setToStation] = useState("");
	const [fromDropdownOpen, setFromDropdownOpen] = useState(false);
	const [toDropdownOpen, setToDropdownOpen] = useState(false);
	const [fromSearchTerm, setFromSearchTerm] = useState("");
	const [toSearchTerm, setToSearchTerm] = useState("");
	const [travelDate, setTravelDate] = useState(new Date());
	const [dateOption, setDateOption] = useState("Tomorrow");
	  const navigate = useNavigate();


	// Filter stations for dropdowns
	const filteredFromStations = stations.filter(
		(station) =>
			station.name.toLowerCase().includes(fromSearchTerm.toLowerCase()) ||
			station.code.toLowerCase().includes(fromSearchTerm.toLowerCase())
	);
	const filteredToStations = stations.filter(
		(station) =>
			station.name.toLowerCase().includes(toSearchTerm.toLowerCase()) ||
			station.code.toLowerCase().includes(toSearchTerm.toLowerCase())
	);

	const handleFromStationSelect = (station) => {
		setFromStation(`${station.name} (${station.code})`);
		setFromDropdownOpen(false);
		setFromSearchTerm("");
	};

	const handleToStationSelect = (station) => {
		setToStation(`${station.name} (${station.code})`);
		setToDropdownOpen(false);
		setToSearchTerm("");
	};

	const handleSwapLocations = () => {
		const temp = fromStation;
		setFromStation(toStation);
		setToStation(temp);
	};

	const handleSearch = () => {
		navigate("/search");
	};

	// Date options logic
	const dateOptions = [
 		{ label: "Tomorrow", value: "Tomorrow" },
		{ label: "Day After Tomorrow", value: "DayAfterTomorrow" },
	];

	return (
		<div className="bg-red-50 rounded-2xl  shadow-lg px-2 py-4 sm:px-4 sm:py-6 md:px-6 md:py-8 max-w-full md:max-w-3xl lg:max-w-5xl mx-auto mt-4 mb-2">
			{/* Top Buttons */}
			<div className="hidden sm:flex md:flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0 mb-4 justify-center">
				<button
					onClick={() => setSelected("book")}
					className={`flex items-center space-x-2 px-4 py-1.5 rounded-full font-medium text-sm transition-all duration-200
            ${
							selected === "book"
								? "bg-blue-100 text-blue-600"
								: "bg-gray-100 text-gray-600"
						}
          `}
				>
					<span
						className={`w-4 h-4 rounded-full flex items-center justify-center border-2 border-blue-500 ${
							selected === "book" ? "bg-blue-500" : "bg-white"
						}`}
					>
						{selected === "book" && (
							<span className="w-1.5 h-1.5 rounded-full bg-white block"></span>
						)}
					</span>
					<span>Book Train tickets</span>
				</button>
				<button
					onClick={() => setSelected("pnr")}
					className={`flex items-center space-x-2 px-4 py-1.5 rounded-full font-medium text-sm transition-all duration-200
            ${
							selected === "pnr"
								? "bg-blue-100 text-blue-600"
								: "bg-gray-100 text-gray-600"
						}
          `}
				>
					<span
						className={`w-4 h-4 rounded-full flex items-center justify-center border-2 border-blue-500 ${
							selected === "pnr" ? "bg-blue-500" : "bg-white"
						}`}
					>
						{selected === "pnr" && (
							<span className="w-1.5 h-1.5 rounded-full bg-white block"></span>
						)}
					</span>
					<span>Check PNR Status</span>
				</button>
				<button
					onClick={() => setSelected("live")}
					className={`flex items-center space-x-2 px-4 py-1.5 rounded-full font-medium text-sm transition-all duration-200
            ${
							selected === "live"
								? "bg-blue-100 text-blue-600"
								: "bg-gray-100 text-gray-600"
						}
          `}
				>
					<span
						className={`w-4 h-4 rounded-full flex items-center justify-center border-2 border-blue-500 ${
							selected === "live" ? "bg-blue-500" : "bg-white"
						}`}
					>
						{selected === "live" && (
							<span className="w-1.5 h-1.5 rounded-full bg-white block"></span>
						)}
					</span>
					<span>Live Trains Status</span>
				</button>
			</div>

			{/* Responsive Search Fields */}
			<div className="flex flex-row flex-wrap gap-1 items-stretch whitespace-nowrap">
				{/* From */}
				<div className="flex-1 min-w-[110px] max-w-[180px] relative">
					<fieldset className="border border-gray-200 rounded-lg px-1 pt-0.5 pb-1 flex flex-col gap-0.5 h-full min-h-[44px]">
						<legend className="text-[11px] font-semibold text-gray-600 px-1">
							From
						</legend>
						<input
							type="text"
							value={fromDropdownOpen ? fromSearchTerm : fromStation}
							onChange={(e) => {
								setFromSearchTerm(e.target.value);
								setFromDropdownOpen(true);
							}}
							onFocus={() => {
								setFromDropdownOpen(true);
								setToDropdownOpen(false);
								setFromSearchTerm("");
							}}
							placeholder="Enter Source Name"
							className="w-full border-none outline-none text-xs font-medium text-gray-700 placeholder-gray-400 bg-transparent py-0.5 px-1"
							style={{ minHeight: 22, maxHeight: 28 }}
						/>
						{/* Dropdown */}
						{fromDropdownOpen && (
							<div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-md z-30 max-h-32 overflow-y-auto text-xs">
								{filteredFromStations.length > 0 ? (
									filteredFromStations.map((station) => (
										<div
											key={station.id}
											onClick={() => handleFromStationSelect(station)}
											className="px-2 py-1 hover:bg-gray-100 cursor-pointer border-b border-gray-200 last:border-b-0 transition-colors duration-150"
										>
											<div className="font-medium text-gray-900 text-xs">
												{station.name}
											</div>
											<div className="text-[10px] text-gray-500">
												{station.code}
											</div>
										</div>
									))
								) : (
									<div className="px-2 py-2 text-gray-500 text-xs">
										No stations found
									</div>
								)}
							</div>
						)}
					</fieldset>
				</div>

				{/* Swap Button */}
				<div className="flex items-center justify-center">
					<button
						onClick={handleSwapLocations}
						className="bg-white border border-gray-200 shadow p-1 rounded-full transition hover:bg-gray-100"
						title="Swap locations"
						style={{ minWidth: 28, minHeight: 28 }}
					>
						<ArrowLeftRight className="h-3.5 w-3.5 text-blue-500" />
					</button>
				</div>

				{/* To */}
				<div className="flex-1 min-w-[110px] max-w-[180px] relative">
					<fieldset className="border border-gray-200 rounded-lg px-1 pt-0.5 pb-1 flex flex-col gap-0.5 h-full min-h-[44px]">
						<legend className="text-[11px] font-semibold text-gray-600 px-1">
							To
						</legend>
						<input
							type="text"
							value={toDropdownOpen ? toSearchTerm : toStation}
							onChange={(e) => {
								setToSearchTerm(e.target.value);
								setToDropdownOpen(true); 
							}}
							onFocus={() => {
								setToDropdownOpen(true); 
								setFromDropdownOpen(false);
								setToSearchTerm("");
							}}
							placeholder="Enter Destination Name"
							className="w-full border-none outline-none text-xs font-medium text-gray-700 placeholder-gray-400 bg-transparent py-0.5 px-1"
							style={{ minHeight: 22, maxHeight: 28 }}
						/>
						{/* Dropdown */}
						{toDropdownOpen && (
							<div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-md z-30 max-h-32 overflow-y-auto text-xs">
								{filteredToStations.length > 0 ? (
									filteredToStations.map((station) => (
										<div
											key={station.id}
											onClick={() => handleToStationSelect(station)}
											className="px-2 py-1 hover:bg-gray-100 cursor-pointer border-b border-gray-200 last:border-b-0 transition-colors duration-150"
										>
											<div className="font-medium text-gray-900 text-xs">
												{station.name}
											</div>
											<div className="text-[10px] text-gray-500">
												{station.code}
											</div>
										</div>
									))
								) : (
									<div className="px-2 py-2 text-gray-500 text-xs">
										No stations found
									</div>
								)}
							</div>
						)}
					</fieldset>
				</div>

				{/* Departure Date */}
				<div className="flex-1 min-w-[110px] max-w-[150px]">
					<fieldset className="border border-gray-200 rounded-lg px-1 pt-0.5 pb-1 flex flex-col gap-0.5 h-full min-h-[44px]">
						<legend className="text-[11px] font-semibold text-gray-600 px-1">
							Departure
						</legend>
						<div className="flex flex-col">
							<DatePicker
								selected={travelDate}
								onChange={(date) => setTravelDate(date)}
								dateFormat="dd MMM''yy"
								className="w-full py-0.5 outline-none text-xs font-semibold text-gray-900 placeholder-gray-400 bg-transparent border-none"
								wrapperClassName="w-full"
								minDate={new Date()}
								style={{ minHeight: 22, maxHeight: 28 }}
							/>
							<span className="text-gray-500 text-[10px] mt-0.5">
								{travelDate.toLocaleDateString("en-US", { weekday: "long" })}
							</span>
						</div>
					</fieldset>
				</div>

				{/* Date Options */}
				<div className="flex-1 min-w-[110px] max-w-[180px] flex flex-col gap-2">
					<div className="flex flex-col sm:flex-row gap-2 justify-between">
						{dateOptions.map((opt) => (
							<div key={opt.value} className="flex flex-col items-center flex-1 min-w-0">
								<span className="bg-green-600 text-white px-2 py-0.5 rounded-full text-[9px] font-semibold mb-0.5 whitespace-nowrap">
									TATKAL OPEN
								</span>
								<label
									className={`flex items-center gap-1 px-1 py-0.5 rounded-lg cursor-pointer transition text-[10px] w-full justify-center whitespace-nowrap
                    ${
											dateOption === opt.value
										}
                  `}
									style={{ minHeight: 22 }}
								>
									<input
										type="radio"
										name="dateOption"
										value={opt.value}
										checked={dateOption === opt.value}
										onChange={() => setDateOption(opt.value)}
										className="accent-blue-500"
									/>
									{opt.label}
								</label>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Search Button */}
			<div className="flex justify-center mt-4">
				<button
					onClick={handleSearch}
					className="bg-orange-400 hover:bg-orange-500 px-6 py-2 rounded-xl font-bold text-white text-base shadow-lg transition-all w-full sm:w-auto"
				>
					SEARCH TRAINS
				</button>
			</div>

			{/* Click outside to close dropdowns */}
			{(fromDropdownOpen || toDropdownOpen) && (
				<div
					className="fixed inset-0 z-10"
					onClick={() => {
						setFromDropdownOpen(false);
						setToDropdownOpen(false);
					}}
				/>
			)}
		</div>
	);
}