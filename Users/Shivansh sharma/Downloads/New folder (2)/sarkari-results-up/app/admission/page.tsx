import Link from 'next/link';
import Navbar from '../../Components/Navbar';
import { Calendar, User, Eye, Download, FileText, ExternalLink, CheckCircle, BookOpen, GraduationCap, Clock } from 'lucide-react';

export default function AdmissionPage() {
  const allAdmissions = [
    {
      id: 1,
      title: "UP Medical College Admission 2025",
      organization: "Medical Education Department UP",
      date: "20-07-2025",
      lastDate: "30-07-2025",
      isNew: true,
      status: "Registration Open",
      admissionType: "Online Application",
      fees: "₹1,500",
      seats: 850,
      eligibility: "12th Pass with PCB",
      entrance: "NEET UG"
    },
    {
      id: 2,
      title: "UP Engineering College Admission 2025",
      organization: "Dr. APJ Abdul Kalam Technical University",
      date: "18-07-2025",
      lastDate: "28-07-2025",
      isNew: true,
      status: "Registration Open",
      admissionType: "Online Application",
      fees: "₹1,200",
      seats: 2500,
      eligibility: "12th Pass with PCM",
      entrance: "JEE Main / UPSEE"
    },
    {
      id: 3,
      title: "LLB 3 Year Course Admission 2025",
      organization: "UP Law Universities",
      date: "15-07-2025",
      lastDate: "25-07-2025",
      isNew: false,
      status: "Registration Open",
      admissionType: "Online Application",
      fees: "₹800",
      seats: 1200,
      eligibility: "Graduation in any stream",
      entrance: "CLAT / UP LSAT"
    },
    {
      id: 4,
      title: "B.Ed Course Admission 2025",
      organization: "UP Education Department",
      date: "12-07-2025",
      lastDate: "22-07-2025",
      isNew: false,
      status: "Registration Open",
      admissionType: "Online Application",
      fees: "₹600",
      seats: 3000,
      eligibility: "Graduation with 50% marks",
      entrance: "UP B.Ed JEE"
    },
    {
      id: 5,
      title: "Polytechnic Diploma Admission 2025",
      organization: "Board of Technical Education UP",
      date: "10-07-2025",
      lastDate: "20-07-2025",
      isNew: false,
      status: "Registration Open",
      admissionType: "Online Application",
      fees: "₹400",
      seats: 5000,
      eligibility: "10th Pass",
      entrance: "JEECUP"
    },
    {
      id: 6,
      title: "D.El.Ed (DTC) Admission 2025",
      organization: "State Council of Educational Research & Training",
      date: "08-07-2025",
      lastDate: "18-07-2025",
      isNew: false,
      status: "Registration Open",
      admissionType: "Online Application",
      fees: "₹500",
      seats: 2000,
      eligibility: "12th Pass",
      entrance: "UP D.El.Ed JEE"
    },
    {
      id: 7,
      title: "MBA Course Admission 2025",
      organization: "Various Universities UP",
      date: "05-07-2025",
      lastDate: "15-07-2025",
      isNew: false,
      status: "Registration Open",
      admissionType: "Online Application",
      fees: "₹1,000",
      seats: 1500,
      eligibility: "Graduation in any stream",
      entrance: "CAT / MAT / UP MBA CET"
    },
    {
      id: 8,
      title: "M.Ed Course Admission 2025",
      organization: "UP Universities",
      date: "03-07-2025",
      lastDate: "13-07-2025",
      isNew: false,
      status: "Registration Open",
      admissionType: "Online Application",
      fees: "₹700",
      seats: 800,
      eligibility: "B.Ed with 50% marks",
      entrance: "UP M.Ed JEE"
    },
    {
      id: 9,
      title: "ITI Course Admission 2025",
      organization: "Directorate of Training & Employment",
      date: "01-07-2025",
      lastDate: "11-07-2025",
      isNew: false,
      status: "Registration Open",
      admissionType: "Online Application",
      fees: "₹200",
      seats: 10000,
      eligibility: "8th/10th Pass",
      entrance: "Merit Based"
    },
    {
      id: 10,
      title: "Nursing Course Admission 2025",
      organization: "UP Nursing Council",
      date: "29-06-2025",
      lastDate: "09-07-2025",
      isNew: false,
      status: "Registration Open",
      admissionType: "Online Application",
      fees: "₹900",
      seats: 1200,
      eligibility: "12th Pass with PCB",
      entrance: "UP Nursing Entrance Test"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <Navbar />
      
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold mb-2">
              College Admissions
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-purple-100">
              Apply for various courses and get admission in top colleges across Uttar Pradesh.
            </p>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-purple-600 hover:text-purple-800">Home</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">Admission</span>
          </div>
        </div>
      </div>

      {/* All Admissions Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-3 md:p-4">
            <h2 className="text-sm md:text-lg font-bold text-center">All Open Admissions</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {allAdmissions.map((admission) => (
              <div key={admission.id} className="p-3 md:p-4 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
                  
                  {/* Admission Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start gap-2 mb-2">
                      <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-900 leading-tight">
                        {admission.title}
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        {admission.isNew && (
                          <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
                            NEW
                          </span>
                        )}
                        <span className="bg-green-500 text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
                          {admission.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 md:gap-2 text-xs text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3 text-purple-500" />
                        <span className="truncate">{admission.organization}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-blue-500" />
                        <span>Started: {admission.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-red-500" />
                        <span>Last Date: {admission.lastDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GraduationCap className="w-3 h-3 text-green-500" />
                        <span>Seats: {admission.seats}</span>
                      </div>
                    </div>

                    {/* Admission Details */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3 text-xs">
                      <div>
                        <span className="font-medium text-gray-700">Application Fee:</span>
                        <p className="text-purple-600 font-semibold mt-0.5">{admission.fees}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Eligibility:</span>
                        <p className="text-gray-600 mt-0.5">{admission.eligibility}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Entrance Exam:</span>
                        <p className="text-gray-600 mt-0.5">{admission.entrance}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2 lg:ml-3">
                    <Link 
                      href={`/admission/${admission.id}`}
                      className="bg-purple-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-purple-700 transition-colors text-center inline-flex items-center justify-center gap-1"
                    >
                      <Eye className="w-3 h-3" />
                      View Details
                    </Link>
                    <button className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-green-700 transition-colors inline-flex items-center justify-center gap-1">
                      <ExternalLink className="w-3 h-3" />
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="bg-gray-50 p-3 md:p-4 text-center">
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
              Load More Admissions
            </button>
          </div>
        </div>
      </div>

      {/* Admission Process */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6">
          <h3 className="text-sm md:text-base font-bold text-gray-800 mb-3 text-center">Admission Process</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-4">
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-1 text-xs font-bold">1</div>
              <h4 className="font-semibold text-gray-800 mb-1 text-xs">Check Eligibility</h4>
              <p className="text-xs text-gray-600">Verify eligibility criteria for the course</p>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-1 text-xs font-bold">2</div>
              <h4 className="font-semibold text-gray-800 mb-1 text-xs">Fill Application</h4>
              <p className="text-xs text-gray-600">Complete online application form</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-1 text-xs font-bold">3</div>
              <h4 className="font-semibold text-gray-800 mb-1 text-xs">Upload Documents</h4>
              <p className="text-xs text-gray-600">Upload required documents and photo</p>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <div className="w-6 h-6 bg-yellow-600 text-white rounded-full flex items-center justify-center mx-auto mb-1 text-xs font-bold">4</div>
              <h4 className="font-semibold text-gray-800 mb-1 text-xs">Pay Fee</h4>
              <p className="text-xs text-gray-600">Pay application fee online</p>
            </div>
            <div className="text-center p-3 bg-indigo-50 rounded-lg">
              <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-1 text-xs font-bold">5</div>
              <h4 className="font-semibold text-gray-800 mb-1 text-xs">Submit Form</h4>
              <p className="text-xs text-gray-600">Submit and download receipt</p>
            </div>
          </div>
        </div>
      </div>

      {/* Course Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-4 md:p-6">
          <h3 className="text-sm md:text-base font-bold text-purple-800 mb-4 text-center">Popular Course Categories</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            <div className="bg-white p-3 md:p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="text-center">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <GraduationCap className="w-4 h-4 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-1 text-xs">Engineering</h4>
                <p className="text-xs text-gray-600">B.Tech, Diploma, M.Tech</p>
                <p className="text-xs text-purple-600 mt-1">2500+ Seats Available</p>
              </div>
            </div>
            <div className="bg-white p-3 md:p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="text-center">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FileText className="w-4 h-4 text-red-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-1 text-xs">Medical</h4>
                <p className="text-xs text-gray-600">MBBS, BDS, BHMS</p>
                <p className="text-xs text-red-600 mt-1">850+ Seats Available</p>
              </div>
            </div>
            <div className="bg-white p-3 md:p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="text-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-1 text-xs">Education</h4>
                <p className="text-xs text-gray-600">B.Ed, D.El.Ed, M.Ed</p>
                <p className="text-xs text-blue-600 mt-1">5000+ Seats Available</p>
              </div>
            </div>
            <div className="bg-white p-3 md:p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="text-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <User className="w-4 h-4 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-1 text-xs">Management</h4>
                <p className="text-xs text-gray-600">MBA, MCA, BBA</p>
                <p className="text-xs text-green-600 mt-1">1500+ Seats Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Important Information */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 md:p-8">
          <h3 className="text-lg md:text-xl font-bold text-blue-800 mb-4 text-center">Important Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-sm md:text-base text-blue-700">
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Apply only through official websites to avoid fraud</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Keep all original documents ready for verification</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Check eligibility criteria carefully before applying</span>
              </li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Pay attention to application deadlines</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Take printout of submitted application form</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Follow counseling schedule for seat allotment</span>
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
                Your gateway to higher education and career opportunities in UP.
              </p>
            </div>
            <div>
              <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Quick Links</h3>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm">
                <li><Link href="/jobs" className="text-gray-300 hover:text-white transition-colors">Latest Jobs</Link></li>
                <li><Link href="/results" className="text-gray-300 hover:text-white transition-colors">Results</Link></li>
                <li><Link href="/admit-card" className="text-gray-300 hover:text-white transition-colors">Admit Cards</Link></li>
                <li><Link href="/answer-key" className="text-gray-300 hover:text-white transition-colors">Answer Keys</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Course Categories</h3>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm">
                <li><Link href="/admission?category=engineering" className="text-gray-300 hover:text-white transition-colors">Engineering</Link></li>
                <li><Link href="/admission?category=medical" className="text-gray-300 hover:text-white transition-colors">Medical</Link></li>
                <li><Link href="/admission?category=education" className="text-gray-300 hover:text-white transition-colors">Education</Link></li>
                <li><Link href="/admission?category=management" className="text-gray-300 hover:text-white transition-colors">Management</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Contact Info</h3>
              <div className="text-xs md:text-sm text-gray-300 space-y-1 md:space-y-2">
                <p>Email: admissions@sarkariresultup.com</p>
                <p>Phone: +91-9876543210</p>
                <p>Address: Lucknow, Uttar Pradesh</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-6 md:mt-8 pt-4 md:pt-8 text-center text-xs md:text-sm text-gray-300">
            <p>All admission information is subject to official notification by respective institutions.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
