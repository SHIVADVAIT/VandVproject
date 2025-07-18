import Link from 'next/link';
import Navbar from '../../Components/Navbar';
import { Calendar, User, Eye, Download, FileText, ExternalLink, Clock } from 'lucide-react';

export default function AdmitCardPage() {
  const allAdmitCards = [
    {
      id: 1,
      title: "UP Police SI Admit Card 2025",
      organization: "UP Police Recruitment Board",
      date: "20-07-2025",
      examDate: "25-08-2025",
      isNew: true,
      status: "Available",
      examTime: "10:00 AM to 1:00 PM",
      venue: "Various Centers"
    },
    {
      id: 2,
      title: "UPSSSC JE Admit Card 2025", 
      organization: "Uttar Pradesh Subordinate Services Selection Commission",
      date: "18-07-2025",
      examDate: "22-08-2025",
      isNew: true,
      status: "Available",
      examTime: "2:00 PM to 5:00 PM",
      venue: "State Wide"
    },
    {
      id: 3,
      title: "Railway NTPC Admit Card 2025",
      organization: "Railway Recruitment Board",
      date: "16-07-2025", 
      examDate: "20-08-2025",
      isNew: false,
      status: "Available",
      examTime: "9:00 AM to 12:00 PM",
      venue: "Multiple Cities"
    },
    {
      id: 4,
      title: "UP Teacher Admit Card 2025",
      organization: "UP Basic Education Board",
      date: "14-07-2025",
      examDate: "18-08-2025", 
      isNew: false,
      status: "Available",
      examTime: "10:30 AM to 1:30 PM",
      venue: "District Wise"
    },
    {
      id: 5,
      title: "SSC CHSL Admit Card 2025",
      organization: "Staff Selection Commission",
      date: "12-07-2025",
      examDate: "15-08-2025",
      isNew: false,
      status: "Available",
      examTime: "Multiple Shifts",
      venue: "Computer Based"
    },
    {
      id: 6,
      title: "IBPS Clerk Admit Card 2025",
      organization: "Institute of Banking Personnel Selection",
      date: "10-07-2025",
      examDate: "12-08-2025",
      isNew: false,
      status: "Available",
      examTime: "9:00 AM to 12:00 PM",
      venue: "Online Centers"
    },
    {
      id: 7,
      title: "UPSC CAPF Admit Card 2025",
      organization: "Union Public Service Commission",
      date: "08-07-2025",
      examDate: "10-08-2025",
      isNew: false,
      status: "Available",
      examTime: "10:00 AM to 1:00 PM",
      venue: "Various Centers"
    },
    {
      id: 8,
      title: "UP Gram Panchayat Admit Card",
      organization: "UP Panchayati Raj Department",
      date: "06-07-2025",
      examDate: "08-08-2025",
      isNew: false,
      status: "Available",
      examTime: "2:00 PM to 5:00 PM",
      venue: "Block Level"
    },
    {
      id: 9,
      title: "Railway Group D Admit Card 2025",
      organization: "Railway Recruitment Board",
      date: "04-07-2025",
      examDate: "06-08-2025",
      isNew: false,
      status: "Available",
      examTime: "Multiple Shifts",
      venue: "Computer Based"
    },
    {
      id: 10,
      title: "UPSC Civil Services Admit Card 2025",
      organization: "Union Public Service Commission",
      date: "02-07-2025",
      examDate: "04-08-2025",
      isNew: false,
      status: "Available",
      examTime: "9:00 AM to 12:00 PM",
      venue: "State Capitals"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <Navbar />
      
      {/* Header Section */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white py-6 md:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 md:mb-3">
              Admit Cards
            </h1>
            <p className="text-sm md:text-lg text-cyan-100">
              Download your exam hall tickets and admit cards for various government examinations.
            </p>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-cyan-600 hover:text-cyan-800">Home</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">Admit Card</span>
          </div>
        </div>
      </div>

      {/* All Admit Cards Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 text-white p-4 md:p-6">
            <h2 className="text-xl md:text-2xl font-bold text-center">All Latest Admit Cards</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {allAdmitCards.map((admitCard) => (
              <div key={admitCard.id} className="p-4 md:p-6 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  
                  {/* Admit Card Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start gap-2 mb-2">
                      <h3 className="text-sm md:text-base font-semibold text-gray-900 leading-tight">
                        {admitCard.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {admitCard.isNew && (
                          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                            NEW
                          </span>
                        )}
                        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                          {admitCard.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 text-xs md:text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4 text-cyan-500" />
                        <span className="truncate">{admitCard.organization}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span>Available: {admitCard.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-orange-500" />
                        <span>Exam: {admitCard.examDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-green-500" />
                        <span>{admitCard.examTime}</span>
                      </div>
                    </div>

                    {/* Additional Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4 mt-3 text-xs md:text-sm text-gray-600">
                      <div>
                        <span className="font-medium text-gray-700">Exam Venue:</span> {admitCard.venue}
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Status:</span> {admitCard.status}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2 lg:ml-4">
                    <Link 
                      href={`/admit-card/${admitCard.id}`}
                      className="bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-cyan-700 transition-colors text-center inline-flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View Details
                    </Link>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors inline-flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="bg-gray-50 p-4 md:p-6 text-center">
            <button className="bg-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-cyan-700 transition-colors">
              Load More Admit Cards
            </button>
          </div>
        </div>
      </div>

      {/* Download Guide */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 text-center">How to Download Admit Card</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
            <div className="text-center p-4 bg-cyan-50 rounded-lg">
              <div className="w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">1</div>
              <h4 className="font-semibold text-gray-800 mb-2">Click Download</h4>
              <p className="text-sm text-gray-600">Click on the download button for your exam</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">2</div>
              <h4 className="font-semibold text-gray-800 mb-2">Enter Details</h4>
              <p className="text-sm text-gray-600">Enter registration number and date of birth</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">3</div>
              <h4 className="font-semibold text-gray-800 mb-2">Verify Details</h4>
              <p className="text-sm text-gray-600">Check all details on your admit card carefully</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">4</div>
              <h4 className="font-semibold text-gray-800 mb-2">Print & Carry</h4>
              <p className="text-sm text-gray-600">Take printout and carry to exam center</p>
            </div>
          </div>
        </div>
      </div>

      {/* Important Instructions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 md:p-8">
          <h3 className="text-lg md:text-xl font-bold text-yellow-800 mb-4 text-center">Important Instructions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-sm md:text-base text-yellow-700">
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Carry your admit card and a valid photo ID to the exam center</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Reach the exam center at least 30 minutes before the scheduled time</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Check exam date, time, and venue carefully on your admit card</span>
              </li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Mobile phones and electronic devices are strictly prohibited</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Follow all COVID-19 safety protocols at the exam center</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Contact the helpline for any queries or issues</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-6 md:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div>
              <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Sarkari Result UP</h3>
              <p className="text-xs md:text-sm text-gray-300">
                Your trusted source for downloading admit cards and exam hall tickets.
              </p>
            </div>
            <div>
              <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Quick Links</h3>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm">
                <li><Link href="/jobs" className="text-gray-300 hover:text-white transition-colors">Latest Jobs</Link></li>
                <li><Link href="/results" className="text-gray-300 hover:text-white transition-colors">Results</Link></li>
                <li><Link href="/admit-card" className="text-gray-300 hover:text-white transition-colors">Admit Cards</Link></li>
                <li><Link href="/syllabus" className="text-gray-300 hover:text-white transition-colors">Syllabus</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Categories</h3>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm">
                <li><Link href="/answer-key" className="text-gray-300 hover:text-white transition-colors">Answer Keys</Link></li>
                <li><Link href="/documents" className="text-gray-300 hover:text-white transition-colors">Documents</Link></li>
                <li><Link href="/admission" className="text-gray-300 hover:text-white transition-colors">Admission</Link></li>
                <li><Link href="/upsssc" className="text-gray-300 hover:text-white transition-colors">UPSSSC</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Contact Info</h3>
              <div className="text-xs md:text-sm text-gray-300 space-y-1 md:space-y-2">
                <p>Email: info@sarkariresultup.com</p>
                <p>Phone: +91-9876543210</p>
                <p>Address: Lucknow, Uttar Pradesh</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-6 md:mt-8 pt-4 md:pt-8 text-center text-xs md:text-sm text-gray-300">
            <p>All information provided is for educational purposes only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
