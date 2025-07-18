import Link from 'next/link';
import Navbar from '../../Components/Navbar';
import { Calendar, User, Eye, Download, FileText, ExternalLink, CheckCircle, BookOpen } from 'lucide-react';

export default function AnswerKeyPage() {
  const allAnswerKeys = [
    {
      id: 1,
      title: "UP Police Constable Answer Key 2025",
      organization: "UP Police Recruitment Board",
      date: "18-07-2025",
      examDate: "15-07-2025",
      isNew: true,
      status: "Released",
      examType: "Computer Based Test",
      totalQuestions: 150,
      subjects: ["General Knowledge", "Hindi", "Mathematics", "General Science"]
    },
    {
      id: 2,
      title: "UPSSSC PET Answer Key 2025",
      organization: "UPSSSC",
      date: "16-07-2025",
      examDate: "13-07-2025",
      isNew: true,
      status: "Released",
      examType: "Online CBT",
      totalQuestions: 100,
      subjects: ["General Studies", "General Hindi", "Mathematics", "Reasoning"]
    },
    {
      id: 3,
      title: "Railway NTPC Answer Key 2025",
      organization: "Railway Recruitment Board",
      date: "14-07-2025",
      examDate: "11-07-2025",
      isNew: false,
      status: "Released",
      examType: "Computer Based Test",
      totalQuestions: 120,
      subjects: ["General Awareness", "Mathematics", "General Intelligence", "General Science"]
    },
    {
      id: 4,
      title: "UP Teacher Answer Key 2025",
      organization: "UP Basic Education Board",
      date: "12-07-2025",
      examDate: "09-07-2025",
      isNew: false,
      status: "Released",
      examType: "Written Exam",
      totalQuestions: 150,
      subjects: ["Child Development", "Language I", "Language II", "Mathematics", "Environmental Studies"]
    },
    {
      id: 5,
      title: "SSC CGL Answer Key 2025",
      organization: "Staff Selection Commission",
      date: "10-07-2025",
      examDate: "07-07-2025",
      isNew: false,
      status: "Released",
      examType: "Computer Based Examination",
      totalQuestions: 100,
      subjects: ["General Intelligence", "General Awareness", "Quantitative Aptitude", "English Comprehension"]
    },
    {
      id: 6,
      title: "IBPS PO Answer Key 2025",
      organization: "Institute of Banking Personnel Selection",
      date: "08-07-2025",
      examDate: "05-07-2025",
      isNew: false,
      status: "Released",
      examType: "Online Examination",
      totalQuestions: 100,
      subjects: ["English Language", "Quantitative Aptitude", "Reasoning Ability", "General Awareness", "Computer Knowledge"]
    },
    {
      id: 7,
      title: "UPSC CAPF Answer Key 2025",
      organization: "Union Public Service Commission",
      date: "06-07-2025",
      examDate: "03-07-2025",
      isNew: false,
      status: "Released",
      examType: "Written Examination",
      totalQuestions: 125,
      subjects: ["General Ability", "General Studies", "Comprehension", "Essay Writing"]
    },
    {
      id: 8,
      title: "UP Gram Panchayat Answer Key",
      organization: "UP Panchayati Raj Department",
      date: "04-07-2025",
      examDate: "01-07-2025",
      isNew: false,
      status: "Released",
      examType: "Written Test",
      totalQuestions: 100,
      subjects: ["General Knowledge", "Rural Development", "Panchayati Raj", "Current Affairs"]
    },
    {
      id: 9,
      title: "Railway Group D Answer Key 2025",
      organization: "Railway Recruitment Board",
      date: "02-07-2025",
      examDate: "29-06-2025",
      isNew: false,
      status: "Released",
      examType: "Computer Based Test",
      totalQuestions: 100,
      subjects: ["Mathematics", "General Intelligence", "General Science", "General Awareness"]
    },
    {
      id: 10,
      title: "UPSC Civil Services Answer Key 2025",
      organization: "Union Public Service Commission",
      date: "30-06-2025",
      examDate: "27-06-2025",
      isNew: false,
      status: "Released",
      examType: "Written Examination",
      totalQuestions: 100,
      subjects: ["Current Events", "Indian Polity", "Indian Economy", "Geography", "History"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <Navbar />
      
      {/* Header Section */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-lg md:text-xl lg:text-2xl font-bold mb-1 md:mb-2">
              Answer Keys
            </h1>
            <p className="text-xs md:text-sm text-amber-100">
              Download official answer keys for various government examinations and verify your answers.
            </p>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center space-x-2 text-xs">
            <Link href="/" className="text-amber-600 hover:text-amber-800">Home</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">Answer Key</span>
          </div>
        </div>
      </div>

      {/* All Answer Keys Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-amber-600 to-amber-700 text-white p-3 md:p-4">
            <h2 className="text-sm md:text-lg font-bold text-center">All Latest Answer Keys</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {allAnswerKeys.map((answerKey) => (
              <div key={answerKey.id} className="p-3 md:p-4 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
                  
                  {/* Answer Key Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start gap-2 mb-2">
                      <h3 className="text-xs md:text-sm font-semibold text-gray-900 leading-tight">
                        {answerKey.title}
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        {answerKey.isNew && (
                          <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
                            NEW
                          </span>
                        )}
                        <span className="bg-green-500 text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
                          {answerKey.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 md:gap-2 text-xs text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3 text-amber-500" />
                        <span className="truncate">{answerKey.organization}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-blue-500" />
                        <span>Released: {answerKey.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-orange-500" />
                        <span>Exam: {answerKey.examDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-green-500" />
                        <span>Questions: {answerKey.totalQuestions}</span>
                      </div>
                    </div>

                    {/* Exam Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3 text-xs">
                      <div>
                        <span className="font-medium text-gray-700">Exam Type:</span>
                        <p className="text-gray-600 mt-0.5">{answerKey.examType}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Subjects Covered:</span>
                        <div className="flex flex-wrap gap-1 mt-0.5">
                          {answerKey.subjects.slice(0, 3).map((subject, index) => (
                            <span key={index} className="bg-gray-100 text-gray-600 text-xs px-1.5 py-0.5 rounded">
                              {subject}
                            </span>
                          ))}
                          {answerKey.subjects.length > 3 && (
                            <span className="bg-gray-100 text-gray-600 text-xs px-1.5 py-0.5 rounded">
                              +{answerKey.subjects.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2 lg:ml-3">
                    <Link 
                      href={`/answer-key/${answerKey.id}`}
                      className="bg-amber-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-amber-700 transition-colors text-center inline-flex items-center justify-center gap-1"
                    >
                      <Eye className="w-3 h-3" />
                      View Details
                    </Link>
                    <button className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-green-700 transition-colors inline-flex items-center justify-center gap-1">
                      <Download className="w-3 h-3" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="bg-gray-50 p-4 md:p-6 text-center">
            <button className="bg-amber-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors">
              Load More Answer Keys
            </button>
          </div>
        </div>
      </div>

      {/* How to Use Answer Key */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 text-center">How to Use Answer Key</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
            <div className="text-center p-4 bg-amber-50 rounded-lg">
              <div className="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">1</div>
              <h4 className="font-semibold text-gray-800 mb-2">Download Key</h4>
              <p className="text-sm text-gray-600">Download the official answer key PDF file</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">2</div>
              <h4 className="font-semibold text-gray-800 mb-2">Match Answers</h4>
              <p className="text-sm text-gray-600">Compare your answers with the official key</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">3</div>
              <h4 className="font-semibold text-gray-800 mb-2">Calculate Score</h4>
              <p className="text-sm text-gray-600">Calculate your expected score based on marking scheme</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">4</div>
              <h4 className="font-semibold text-gray-800 mb-2">Raise Objections</h4>
              <p className="text-sm text-gray-600">Submit objections if you find any discrepancies</p>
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
                <span>Answer keys are released within 2-3 days after the exam</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Final answer key is released after considering objections</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Each correct answer carries positive marks as per scheme</span>
              </li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Negative marking applies for wrong answers in most exams</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Objections can be raised with supporting documents</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Official results are based on final answer key only</span>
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
                Your trusted source for latest exam answer keys and result analysis.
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
              <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Exam Categories</h3>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm">
                <li><Link href="/answer-key?category=ssc" className="text-gray-300 hover:text-white transition-colors">SSC Exams</Link></li>
                <li><Link href="/answer-key?category=railway" className="text-gray-300 hover:text-white transition-colors">Railway Exams</Link></li>
                <li><Link href="/answer-key?category=banking" className="text-gray-300 hover:text-white transition-colors">Banking Exams</Link></li>
                <li><Link href="/answer-key?category=upsc" className="text-gray-300 hover:text-white transition-colors">UPSC Exams</Link></li>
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
