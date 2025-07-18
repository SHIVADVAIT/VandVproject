import Link from 'next/link';
import Navbar from '../../../Components/Navbar';
import { Calendar, User, Eye, Download, MapPin, Clock, FileText, ExternalLink } from 'lucide-react';

export default function JobsPage() {
  const allJobs = [
    {
      id: 1,
      title: "PPSC Senior Teacher Grade IV Online Form 2025 (6500 Posts)",
      organization: "Punjab Public Service Commission",
      posts: "6500 Posts",
      lastDate: "09 August 2025",
      isNew: true,
      isHot: true,
      examDate: "15 September 2025",
      ageLimit: "21-40 Years",
      qualification: "Bachelor's Degree with B.Ed",
      applicationFee: "₹500"
    },
    {
      id: 2,
      title: "Indian Bank Apprentice Online Form 2025 (1500 Posts)",
      organization: "Indian Bank",
      posts: "1500 Posts", 
      lastDate: "07 August 2025",
      isNew: true,
      isHot: false,
      examDate: "22 September 2025",
      ageLimit: "20-28 Years",
      qualification: "Graduate",
      applicationFee: "₹100"
    },
    {
      id: 3,
      title: "MPPSC State Service PSST Online Form 2025",
      organization: "Madhya Pradesh Public Service Commission",
      posts: "Start",
      lastDate: "",
      isNew: true,
      isHot: true,
      examDate: "TBA",
      ageLimit: "21-40 Years",
      qualification: "Graduate",
      applicationFee: "₹500"
    },
    {
      id: 4,
      title: "SGPGI Nursing Officer and Non Teaching Post Online Form 2025",
      organization: "Sanjay Gandhi Post Graduate Institute",
      posts: "Last Date Today",
      lastDate: "18 July 2025",
      isNew: false,
      isHot: true,
      examDate: "25 August 2025",
      ageLimit: "21-45 Years",
      qualification: "B.Sc Nursing",
      applicationFee: "₹1000"
    },
    {
      id: 5,
      title: "RSSB Village Development Officer VDO Online Form 2025",
      organization: "Rajasthan Subordinate and Ministerial Services Selection Board",
      posts: "Date Extend",
      lastDate: "18 July 2025",
      isNew: false,
      isHot: false,
      examDate: "05 September 2025",
      ageLimit: "18-40 Years",
      qualification: "Graduate",
      applicationFee: "₹450"
    },
    {
      id: 6,
      title: "DRDO RAC Scientist B Online Form 2025",
      organization: "Defence Research and Development Organisation",
      posts: "Date Extend",
      lastDate: "31 July 2025",
      isNew: false,
      isHot: true,
      examDate: "12 September 2025",
      ageLimit: "28 Years",
      qualification: "M.E/M.Tech",
      applicationFee: "No Fee"
    },
    {
      id: 7,
      title: "SSC 10+2 CHSL Online Form 2025",
      organization: "Staff Selection Commission",
      posts: "Last Date: 18 July 2025",
      lastDate: "18 July 2025",
      isNew: false,
      isHot: true,
      examDate: "01 October 2025",
      ageLimit: "18-27 Years",
      qualification: "12th Pass",
      applicationFee: "₹100"
    },
    {
      id: 8,
      title: "Indian Navy Civilian Online Form 2025",
      organization: "Indian Navy",
      posts: "Last Date: 18 July 2025",
      lastDate: "18 July 2025",
      isNew: true,
      isHot: false,
      examDate: "20 August 2025",
      ageLimit: "18-35 Years",
      qualification: "Graduate",
      applicationFee: "No Fee"
    },
    {
      id: 9,
      title: "WCDC Bihar Various Post Online Form 2025",
      organization: "Women and Child Development Corporation Bihar",
      posts: "Last Date: 18 July 2025",
      lastDate: "18 July 2025",
      isNew: false,
      isHot: false,
      examDate: "28 August 2025",
      ageLimit: "21-37 Years",
      qualification: "Graduate",
      applicationFee: "₹300"
    },
    {
      id: 10,
      title: "CSBC Bihar Police Constable Online Form 2025",
      organization: "Central Selection Board of Constable Bihar",
      posts: "",
      lastDate: "",
      isNew: true,
      isHot: true,
      examDate: "TBA",
      ageLimit: "18-25 Years",
      qualification: "12th Pass",
      applicationFee: "₹450"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <Navbar />
      
      {/* Header Section */}
      <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white py-6 md:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 md:mb-3">
              Latest Job
            </h1>
            <p className="text-sm md:text-lg text-violet-100">
              Welcome to Sarkari Result. Stay informed about the Latest Jobs of various competitive exams conducted by government bodies across India.
            </p>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-violet-600 hover:text-violet-800">Home</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">Latest Job</span>
          </div>
        </div>
      </div>

      {/* All Latest Jobs Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-4 md:p-6">
            <h2 className="text-xl md:text-2xl font-bold text-center">All Latest Jobs</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {allJobs.map((job) => (
              <div key={job.id} className="p-4 md:p-6 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  
                  {/* Job Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start gap-2 mb-2">
                      <h3 className="text-sm md:text-base font-semibold text-gray-900 leading-tight">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {job.isNew && (
                          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                            NEW
                          </span>
                        )}
                        {job.isHot && (
                          <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                            HOT
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 text-xs md:text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4 text-violet-500" />
                        <span className="truncate">{job.organization}</span>
                      </div>
                      {job.posts && (
                        <div className="flex items-center gap-1">
                          <FileText className="w-4 h-4 text-emerald-500" />
                          <span>{job.posts}</span>
                        </div>
                      )}
                      {job.lastDate && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4 text-red-500" />
                          <span>Last Date: {job.lastDate}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span>Exam: {job.examDate}</span>
                      </div>
                    </div>

                    {/* Additional Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 md:gap-4 mt-3 text-xs md:text-sm text-gray-600">
                      <div>
                        <span className="font-medium text-gray-700">Age Limit:</span> {job.ageLimit}
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Qualification:</span> {job.qualification}
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Fee:</span> {job.applicationFee}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2 lg:ml-4">
                    <Link 
                      href={`/jobs/${job.id}`}
                      className="bg-violet-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-violet-700 transition-colors text-center inline-flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View Details
                    </Link>
                    <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors inline-flex items-center justify-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="bg-gray-50 p-4 md:p-6 text-center">
            <button className="bg-violet-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-violet-700 transition-colors">
              Load More Jobs
            </button>
          </div>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 text-center">Job Application Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="text-center p-4 bg-violet-50 rounded-lg">
              <FileText className="w-8 h-8 text-violet-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-800 mb-2">Read Carefully</h4>
              <p className="text-sm text-gray-600">Always read the official notification thoroughly before applying</p>
            </div>
            <div className="text-center p-4 bg-emerald-50 rounded-lg">
              <Calendar className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-800 mb-2">Check Dates</h4>
              <p className="text-sm text-gray-600">Keep track of application and exam dates to avoid missing deadlines</p>
            </div>
            <div className="text-center p-4 bg-amber-50 rounded-lg">
              <User className="w-8 h-8 text-amber-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-800 mb-2">Verify Eligibility</h4>
              <p className="text-sm text-gray-600">Ensure you meet all eligibility criteria before applying</p>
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
                Your trusted source for latest government job notifications and career opportunities.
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
