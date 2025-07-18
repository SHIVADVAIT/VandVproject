import Link from 'next/link';
import Navbar from '../../Components/Navbar';
import { Calendar, User, Eye, Download, FileText, ExternalLink, CheckCircle } from 'lucide-react';

export default function ResultsPage() {
  const allResults = [
    {
      id: 1,
      title: "UP Police Constable Result 2024",
      organization: "UP Police Recruitment Board",
      date: "15-07-2025",
      examDate: "20-05-2025",
      isNew: true,
      status: "Declared",
      totalCandidates: "25,00,000",
      selectedCandidates: "25,000"
    },
    {
      id: 2,
      title: "UPSSSC PET Result 2024", 
      organization: "Uttar Pradesh Subordinate Services Selection Commission",
      date: "12-07-2025",
      examDate: "15-05-2025",
      isNew: true,
      status: "Declared",
      totalCandidates: "50,00,000",
      selectedCandidates: "50,000"
    },
    {
      id: 3,
      title: "Railway Group D Result 2024",
      organization: "Railway Recruitment Board",
      date: "10-07-2025", 
      examDate: "10-05-2025",
      isNew: false,
      status: "Declared",
      totalCandidates: "35,00,000",
      selectedCandidates: "35,000"
    },
    {
      id: 4,
      title: "UP Teacher Eligibility Test Result",
      organization: "UP Basic Education Board",
      date: "08-07-2025",
      examDate: "05-05-2025", 
      isNew: false,
      status: "Declared",
      totalCandidates: "20,00,000",
      selectedCandidates: "20,000"
    },
    {
      id: 5,
      title: "UPSC Civil Services Result 2024",
      organization: "Union Public Service Commission",
      date: "05-07-2025",
      examDate: "01-04-2025",
      isNew: false,
      status: "Final",
      totalCandidates: "10,00,000",
      selectedCandidates: "1,000"
    },
    {
      id: 6,
      title: "SSC CGL Result 2024",
      organization: "Staff Selection Commission",
      date: "03-07-2025",
      examDate: "25-04-2025",
      isNew: false,
      status: "Declared",
      totalCandidates: "25,00,000",
      selectedCandidates: "18,000"
    },
    {
      id: 7,
      title: "IBPS PO Result 2024",
      organization: "Institute of Banking Personnel Selection",
      date: "01-07-2025",
      examDate: "20-04-2025",
      isNew: false,
      status: "Declared",
      totalCandidates: "15,00,000",
      selectedCandidates: "8,000"
    },
    {
      id: 8,
      title: "UP Lekhpal Result 2024",
      organization: "UP Revenue Department",
      date: "28-06-2025",
      examDate: "15-04-2025",
      isNew: false,
      status: "Declared",
      totalCandidates: "12,00,000",
      selectedCandidates: "12,000"
    },
    {
      id: 9,
      title: "Railway NTPC Result 2024",
      organization: "Railway Recruitment Board",
      date: "25-06-2025",
      examDate: "10-04-2025",
      isNew: false,
      status: "Declared",
      totalCandidates: "30,00,000",
      selectedCandidates: "25,000"
    },
    {
      id: 10,
      title: "UPSC CAPF Result 2024",
      organization: "Union Public Service Commission",
      date: "22-06-2025",
      examDate: "05-04-2025",
      isNew: false,
      status: "Final",
      totalCandidates: "5,00,000",
      selectedCandidates: "2,500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <Navbar />
      
      {/* Header Section */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-lg md:text-xl lg:text-2xl font-bold mb-1 md:mb-2">
              Latest Results
            </h1>
            <p className="text-xs md:text-sm text-emerald-100">
              Stay updated with the latest exam results from various government organizations across India.
            </p>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center space-x-2 text-xs">
            <Link href="/" className="text-emerald-600 hover:text-emerald-800">Home</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">Results</span>
          </div>
        </div>
      </div>

      {/* All Results Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white p-3 md:p-4">
            <h2 className="text-sm md:text-lg font-bold text-center">All Latest Results</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {allResults.map((result) => (
              <div key={result.id} className="p-4 md:p-6 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  
                  {/* Result Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start gap-2 mb-2">
                      <h3 className="text-sm md:text-base font-semibold text-gray-900 leading-tight">
                        {result.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {result.isNew && (
                          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                            NEW
                          </span>
                        )}
                        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                          {result.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 text-xs md:text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4 text-emerald-500" />
                        <span className="truncate">{result.organization}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span>Result Date: {result.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-orange-500" />
                        <span>Exam Date: {result.examDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Status: {result.status}</span>
                      </div>
                    </div>

                    {/* Statistics */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4 mt-3 text-xs md:text-sm text-gray-600">
                      <div>
                        <span className="font-medium text-gray-700">Total Candidates:</span> {result.totalCandidates}
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Selected:</span> {result.selectedCandidates}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2 lg:ml-4">
                    <Link 
                      href={`/results/${result.id}`}
                      className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors text-center inline-flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View Result
                    </Link>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors inline-flex items-center justify-center gap-2">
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
            <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors">
              Load More Results
            </button>
          </div>
        </div>
      </div>

      {/* Result Check Guide */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 text-center">How to Check Your Result</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div className="text-center p-4 bg-emerald-50 rounded-lg">
              <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">1</div>
              <h4 className="font-semibold text-gray-800 mb-2">Click on Result Link</h4>
              <p className="text-sm text-gray-600">Click on the "View Result" button for your exam</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">2</div>
              <h4 className="font-semibold text-gray-800 mb-2">Enter Details</h4>
              <p className="text-sm text-gray-600">Enter your roll number and other required details</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">3</div>
              <h4 className="font-semibold text-gray-800 mb-2">Download Result</h4>
              <p className="text-sm text-gray-600">View and download your result for future reference</p>
            </div>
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
                Your trusted source for latest government exam results and career opportunities.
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
