import Link from 'next/link';
import Navbar from '../../../../Components/Navbar';
import { Calendar, User, MapPin, Clock, Download, ExternalLink } from 'lucide-react';

export default function JobDetail({ params }: { params: { id: string } }) {
  // Mock data - in real app, fetch based on params.id
  const job = {
    id: parseInt(params.id),
    title: "UP Police Constable Recruitment 2024",
    department: "UP Police Department",
    posts: "25000 Posts",
    lastDate: "15-08-2024",
    applicationFee: "₹500 (Gen/OBC), ₹250 (SC/ST)",
    ageLimit: "18-25 years",
    qualification: "10+2 from recognized board",
    location: "Uttar Pradesh",
    salary: "₹21,700 - ₹35,400",
    isNew: true,
    isHot: true,
    description: "UP Police Department is recruiting for 25,000 Constable positions across Uttar Pradesh. This is a great opportunity for candidates looking to serve in the police force.",
    importantDates: [
      { event: "Application Start Date", date: "01-07-2024" },
      { event: "Application End Date", date: "15-08-2024" },
      { event: "Exam Date", date: "To be announced" },
      { event: "Result Date", date: "To be announced" }
    ],
    eligibility: [
      "Minimum qualification: 10+2 from recognized board",
      "Age: 18-25 years (relaxation as per rules)",
      "Physical standards as per UP Police requirements",
      "Medical fitness certificate required"
    ],
    selectionProcess: [
      "Written Examination",
      "Physical Efficiency Test (PET)",
      "Physical Measurement Test (PMT)",
      "Medical Examination",
      "Document Verification"
    ],
    documents: [
      "10th Marksheet & Certificate",
      "12th Marksheet & Certificate",
      "Caste Certificate (if applicable)",
      "Income Certificate",
      "Domicile Certificate",
      "Passport size photographs",
      "Identity Proof (Aadhar/Voter ID/Passport)"
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Breadcrumb */}
        <nav className="flex text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/jobs" className="hover:text-blue-600">Jobs</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-800">{job.title}</span>
        </nav>

        {/* Job Header */}
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800">
                  {job.title}
                </h1>
                {job.isNew && (
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                    New
                  </span>
                )}
                {job.isHot && (
                  <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                    Hot
                  </span>
                )}
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 text-sm md:text-base text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-blue-600" />
                  <span>{job.department}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <span>Last Date: {job.lastDate}</span>
                </div>
              </div>
              
              <p className="text-sm md:text-base text-gray-700">{job.description}</p>
            </div>
            
            <div className="lg:w-64 flex flex-col gap-3">
              <button className="bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-sm md:text-base">
                <ExternalLink className="h-4 w-4" />
                Apply Online
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-sm md:text-base">
                <Download className="h-4 w-4" />
                Download PDF
              </button>
            </div>
          </div>
        </div>

        {/* Job Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Important Dates */}
            <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Important Dates</h2>
              <div className="space-y-3">
                {job.importantDates.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-sm md:text-base text-gray-700">{item.event}</span>
                    <span className="text-sm md:text-base font-semibold text-blue-600">{item.date}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Eligibility Criteria */}
            <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Eligibility Criteria</h2>
              <ul className="space-y-2">
                {job.eligibility.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm md:text-base text-gray-700">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Selection Process */}
            <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Selection Process</h2>
              <div className="space-y-3">
                {job.selectionProcess.map((step, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-semibold">
                      {index + 1}
                    </div>
                    <span className="text-sm md:text-base text-gray-700">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Required Documents */}
            <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Required Documents</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {job.documents.map((doc, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm md:text-base text-gray-700">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Info</h3>
              <div className="space-y-3 text-sm md:text-base">
                <div>
                  <span className="text-gray-600">Total Posts:</span>
                  <span className="font-semibold ml-2">{job.posts}</span>
                </div>
                <div>
                  <span className="text-gray-600">Application Fee:</span>
                  <span className="font-semibold ml-2">{job.applicationFee}</span>
                </div>
                <div>
                  <span className="text-gray-600">Age Limit:</span>
                  <span className="font-semibold ml-2">{job.ageLimit}</span>
                </div>
                <div>
                  <span className="text-gray-600">Qualification:</span>
                  <span className="font-semibold ml-2">{job.qualification}</span>
                </div>
                <div>
                  <span className="text-gray-600">Salary:</span>
                  <span className="font-semibold ml-2">{job.salary}</span>
                </div>
              </div>
            </div>

            {/* Related Jobs */}
            <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Related Jobs</h3>
              <div className="space-y-3">
                <Link href="/jobs/2" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <h4 className="font-semibold text-sm text-gray-800">UPSSSC PET Exam 2024</h4>
                  <p className="text-xs text-gray-600 mt-1">UPSSSC • 50000 Posts</p>
                </Link>
                <Link href="/jobs/3" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <h4 className="font-semibold text-sm text-gray-800">UP Teacher Recruitment</h4>
                  <p className="text-xs text-gray-600 mt-1">Education Board • 15000 Posts</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}