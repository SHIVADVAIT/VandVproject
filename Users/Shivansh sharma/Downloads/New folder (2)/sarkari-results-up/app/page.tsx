import Image from "next/image";
import Link from 'next/link';
import Navbar from '../Components/Navbar';
import JobCard from '../Components/JobCard';
import { Calendar, User, Eye, Download, FileText, Award, BookOpen, Users } from 'lucide-react';

export default function Home() {
  const resultsData = [
    { title: "UP Police Constable Result 2024", date: "15-07-2025", isNew: true },
    { title: "UPSSSC PET Result 2024", date: "12-07-2025", isNew: true },
    { title: "Railway Group D Result 2024", date: "10-07-2025", isNew: false },
    { title: "UP Teacher Eligibility Test Result", date: "08-07-2025", isNew: false },
    { title: "UPSC Civil Services Result 2024", date: "05-07-2025", isNew: false },
    { title: "SSC CGL Result 2024", date: "03-07-2025", isNew: false },
    { title: "IBPS PO Result 2024", date: "01-07-2025", isNew: false },
    { title: "UP Lekhpal Result 2024", date: "28-06-2025", isNew: false },
    { title: "Railway NTPC Result 2024", date: "25-06-2025", isNew: false },
    { title: "UPSC CAPF Result 2024", date: "22-06-2025", isNew: false },
    { title: "SSC CHSL Result 2024", date: "20-06-2025", isNew: false },
    { title: "IBPS Clerk Result 2024", date: "18-06-2025", isNew: false },
    { title: "UP Gram Panchayat Result 2024", date: "15-06-2025", isNew: false },
    { title: "Delhi Police Result 2024", date: "12-06-2025", isNew: false },
    { title: "CRPF Result 2024", date: "10-06-2025", isNew: false }
  ];

  const admitCardsData = [
    { title: "UP Police SI Admit Card 2025", date: "20-07-2025", isNew: true },
    { title: "UPSSSC JE Admit Card 2025", date: "18-07-2025", isNew: true },
    { title: "Railway NTPC Admit Card 2025", date: "16-07-2025", isNew: false },
    { title: "UP Teacher Admit Card 2025", date: "14-07-2025", isNew: false },
    { title: "SSC CHSL Admit Card 2025", date: "12-07-2025", isNew: false },
    { title: "IBPS Clerk Admit Card 2025", date: "10-07-2025", isNew: false },
    { title: "UPSC CAPF Admit Card 2025", date: "08-07-2025", isNew: false },
    { title: "UP Gram Panchayat Admit Card", date: "06-07-2025", isNew: false },
    { title: "Delhi Police Admit Card 2025", date: "04-07-2025", isNew: false },
    { title: "CRPF Admit Card 2025", date: "02-07-2025", isNew: false },
    { title: "BSF Admit Card 2025", date: "30-06-2025", isNew: false },
    { title: "CISF Admit Card 2025", date: "28-06-2025", isNew: false },
    { title: "ITBP Admit Card 2025", date: "26-06-2025", isNew: false },
    { title: "SSB Admit Card 2025", date: "24-06-2025", isNew: false },
    { title: "UPRVUNL Admit Card 2025", date: "22-06-2025", isNew: false }
  ];

  const latestJobsData = [
    { title: "UP Police Constable Recruitment 2025", posts: "25000 Posts", date: "25-08-2025", isNew: true, isHot: true },
    { title: "Railway Group D Recruitment 2025", posts: "35000 Posts", date: "30-08-2025", isNew: true, isHot: false },
    { title: "UPSSSC Junior Assistant Recruitment", posts: "15000 Posts", date: "22-08-2025", isNew: true, isHot: true },
    { title: "UP Teacher Recruitment 2025", posts: "20000 Posts", date: "28-08-2025", isNew: false, isHot: true },
    { title: "SSC CGL Recruitment 2025", posts: "18000 Posts", date: "20-08-2025", isNew: true, isHot: false },
    { title: "IBPS PO Recruitment 2025", posts: "8000 Posts", date: "18-08-2025", isNew: false, isHot: false },
    { title: "UPSC Civil Services 2025", posts: "1000 Posts", date: "15-08-2025", isNew: false, isHot: true },
    { title: "UP Lekhpal Recruitment 2025", posts: "12000 Posts", date: "26-08-2025", isNew: true, isHot: false },
    { title: "Delhi Police Recruitment 2025", posts: "5000 Posts", date: "24-08-2025", isNew: false, isHot: false },
    { title: "CRPF Recruitment 2025", posts: "8000 Posts", date: "21-08-2025", isNew: false, isHot: false },
    { title: "BSF Recruitment 2025", posts: "6000 Posts", date: "19-08-2025", isNew: false, isHot: false },
    { title: "CISF Recruitment 2025", posts: "4000 Posts", date: "17-08-2025", isNew: false, isHot: false },
    { title: "ITBP Recruitment 2025", posts: "3000 Posts", date: "16-08-2025", isNew: false, isHot: false },
    { title: "SSB Recruitment 2025", posts: "2500 Posts", date: "14-08-2025", isNew: false, isHot: false },
    { title: "UPRVUNL Recruitment 2025", posts: "1500 Posts", date: "12-08-2025", isNew: false, isHot: false }
  ];

  const answerKeysData = [
    { title: "UP Police Constable Answer Key 2025", date: "18-07-2025", isNew: true },
    { title: "UPSSSC PET Answer Key 2025", date: "16-07-2025", isNew: true },
    { title: "Railway NTPC Answer Key 2025", date: "14-07-2025", isNew: false },
    { title: "UP Teacher Answer Key 2025", date: "12-07-2025", isNew: false },
    { title: "SSC CGL Answer Key 2025", date: "10-07-2025", isNew: false },
    { title: "IBPS PO Answer Key 2025", date: "08-07-2025", isNew: false },
    { title: "UPSC CAPF Answer Key 2025", date: "06-07-2025", isNew: false },
    { title: "UP Gram Panchayat Answer Key", date: "04-07-2025", isNew: false },
    { title: "Delhi Police Answer Key 2025", date: "02-07-2025", isNew: false },
    { title: "CRPF Answer Key 2025", date: "30-06-2025", isNew: false },
    { title: "BSF Answer Key 2025", date: "28-06-2025", isNew: false },
    { title: "CISF Answer Key 2025", date: "26-06-2025", isNew: false },
    { title: "ITBP Answer Key 2025", date: "24-06-2025", isNew: false },
    { title: "SSB Answer Key 2025", date: "22-06-2025", isNew: false },
    { title: "UPRVUNL Answer Key 2025", date: "20-06-2025", isNew: false }
  ];

  const documentsData = [
    { 
      title: "Voter ID Card Online Application 2025", 
      date: "20-07-2025", 
      isNew: true, 
      type: "Identity Document",
      description: "Apply for new voter ID card or update existing details online"
    },
    { 
      title: "Driving License Online Form 2025", 
      date: "18-07-2025", 
      isNew: true, 
      type: "License Document",
      description: "Apply for driving license - LMV, HMV, Transport Vehicle"
    },
    { 
      title: "Aadhaar Card Registration Online 2025", 
      date: "16-07-2025", 
      isNew: false, 
      type: "Identity Document",
      description: "New Aadhaar enrollment and correction services"
    },
    { 
      title: "PAN Card Online Application 2025", 
      date: "14-07-2025", 
      isNew: false, 
      type: "Tax Document",
      description: "Apply for new PAN card or corrections in existing PAN"
    },
    { 
      title: "Passport Online Form 2025", 
      date: "12-07-2025", 
      isNew: false, 
      type: "Travel Document",
      description: "Fresh passport application and renewal services"
    },
    { 
      title: "Birth Certificate Online 2025", 
      date: "10-07-2025", 
      isNew: false, 
      type: "Civil Document",
      description: "Apply for birth certificate from municipal corporation"
    },
    { 
      title: "Income Certificate Online Form 2025", 
      date: "08-07-2025", 
      isNew: false, 
      type: "Income Document",
      description: "Apply for income certificate for various government schemes"
    },
    { 
      title: "Caste Certificate Online Application 2025", 
      date: "06-07-2025", 
      isNew: false, 
      type: "Social Document",
      description: "Apply for caste certificate - SC/ST/OBC categories"
    }
  ];

  const admissionData = [
    { title: "IIT JEE Main Admission 2025", date: "25-07-2025", isNew: true },
    { title: "NEET UG Admission 2025", date: "23-07-2025", isNew: true },
    { title: "UP Polytechnic Admission 2025", date: "21-07-2025", isNew: false },
    { title: "DU Admission 2025", date: "19-07-2025", isNew: false },
    { title: "JNU Admission 2025", date: "17-07-2025", isNew: false },
    { title: "BHU Admission 2025", date: "15-07-2025", isNew: false },
    { title: "AMU Admission 2025", date: "13-07-2025", isNew: false },
    { title: "IGNOU Admission 2025", date: "11-07-2025", isNew: false },
    { title: "UP Medical College Admission 2025", date: "09-07-2025", isNew: false },
    { title: "UP Engineering Admission 2025", date: "07-07-2025", isNew: false },
    { title: "LLB Admission 2025", date: "05-07-2025", isNew: false },
    { title: "B.Ed Admission 2025", date: "03-07-2025", isNew: false },
    { title: "MBA Admission 2025", date: "01-07-2025", isNew: false },
    { title: "M.Ed Admission 2025", date: "29-06-2025", isNew: false },
    { title: "ITI Admission 2025", date: "27-06-2025", isNew: false }
  ];

  const quickLinks = [
    { name: "Results", href: "/results", color: "bg-emerald-600", icon: Award },
    { name: "Admit Cards", href: "/admit-card", color: "bg-cyan-600", icon: FileText },
    { name: "Latest Jobs", href: "/jobs", color: "bg-violet-600", icon: Users },
    { name: "Answer Keys", href: "/answer-key", color: "bg-amber-600", icon: BookOpen },
    { name: "Syllabus", href: "/syllabus", color: "bg-rose-600", icon: BookOpen },
    { name: "Admission", href: "/admission", color: "bg-indigo-600", icon: User }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 md:mb-3">
              SARKARI RESULT UP
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-emerald-100 mb-3 md:mb-4">
              Latest Government Jobs, Results, Admit Cards & Answer Keys for Uttar Pradesh
            </p>
            <div className="flex flex-col sm:flex-row gap-2 md:gap-3 justify-center">
              <Link href="/jobs" className="bg-white text-emerald-600 px-3 md:px-4 py-2 rounded-lg font-semibold hover:bg-emerald-50 transition-colors text-xs md:text-sm">
                Latest Jobs
              </Link>
              <Link href="/results" className="border-2 border-white text-white px-3 md:px-4 py-2 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors text-xs md:text-sm">
                Check Results
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        <h2 className="text-sm md:text-lg font-bold text-gray-800 mb-3 md:mb-4 text-center">Quick Access</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
          {quickLinks.map((link) => {
            const IconComponent = link.icon;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`${link.color} text-white p-2 md:p-3 rounded-xl text-center hover:scale-105 transition-transform shadow-lg`}
              >
                <IconComponent className="w-4 h-4 md:w-6 md:h-6 mx-auto mb-1" />
                <div className="text-xs font-semibold">{link.name}</div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
        <div className="grid grid-cols-1 gap-4 md:gap-6">
          
          {/* First Row - Results, Admit Cards, Latest Jobs */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6">
            
            {/* Results Section */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-2 sm:p-3 md:p-4">
                <h3 className="text-xs sm:text-sm md:text-base font-bold text-center">Results</h3>
              </div>
              <div className="min-h-[500px] sm:min-h-[600px]">
                {resultsData.slice(0, 12).map((item, index) => (
                  <div key={index} className="border-b border-gray-100 p-2 sm:p-3 last:border-b-0 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col space-y-1">
                      <div className="flex items-start justify-between">
                        <h4 className="text-xs font-medium text-gray-800 line-clamp-2 pr-1">
                          {item.title}
                        </h4>
                        {item.isNew && (
                          <span className="bg-red-500 text-white text-xs px-1 py-0.5 rounded-full whitespace-nowrap">NEW</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>📅 {item.date}</span>
                        <span className="text-emerald-600 font-medium">View Result</span>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="p-2 sm:p-3 bg-gray-50 text-center border-t">
                  <Link href="/results" className="text-emerald-600 hover:text-emerald-700 font-medium text-xs">
                    View All Results →
                  </Link>
                </div>
              </div>
            </div>

            {/* Admit Cards Section */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white p-2 sm:p-3 md:p-4">
                <h3 className="text-xs sm:text-sm md:text-base font-bold text-center">Admit Cards</h3>
              </div>
              <div className="min-h-[500px] sm:min-h-[600px]">
                {admitCardsData.slice(0, 12).map((item, index) => (
                  <div key={index} className="border-b border-gray-100 p-2 sm:p-3 last:border-b-0 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col space-y-1">
                      <div className="flex items-start justify-between">
                        <h4 className="text-xs font-medium text-gray-800 line-clamp-2 pr-1">
                          {item.title}
                        </h4>
                        {item.isNew && (
                          <span className="bg-red-500 text-white text-xs px-1 py-0.5 rounded-full whitespace-nowrap">NEW</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>📅 {item.date}</span>
                        <span className="text-cyan-600 font-medium">Download</span>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="p-2 sm:p-3 bg-gray-50 text-center border-t">
                  <Link href="/admit-card" className="text-cyan-600 hover:text-cyan-700 font-medium text-xs">
                    View All Admit Cards →
                  </Link>
                </div>
              </div>
            </div>

            {/* Latest Jobs Section */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-violet-500 to-violet-600 text-white p-2 sm:p-3 md:p-4">
                <h3 className="text-xs sm:text-sm md:text-base font-bold text-center">Latest Jobs</h3>
              </div>
              <div className="min-h-[500px] sm:min-h-[600px]">
                {latestJobsData.slice(0, 12).map((item, index) => (
                  <div key={index} className="border-b border-gray-100 p-2 sm:p-3 last:border-b-0 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col space-y-1">
                      <div className="flex items-start justify-between">
                        <h4 className="text-xs font-medium text-gray-800 line-clamp-2 pr-1">
                          {item.title}
                        </h4>
                        <div className="flex gap-1">
                          {item.isNew && (
                            <span className="bg-red-500 text-white text-xs px-1 py-0.5 rounded-full">NEW</span>
                          )}
                          {item.isHot && (
                            <span className="bg-orange-500 text-white text-xs px-1 py-0.5 rounded-full">HOT</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>👥 {item.posts}</span>
                        <span>📅 {item.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="p-2 sm:p-3 bg-gray-50 text-center border-t">
                  <Link href="/jobs" className="text-violet-600 hover:text-violet-700 font-medium text-xs">
                    View All Jobs →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Second Row - Answer Keys, Documents, Admission */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6">
            
            {/* Answer Keys Section */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-2 sm:p-3 md:p-4">
                <h3 className="text-xs sm:text-sm md:text-base font-bold text-center">Answer Keys</h3>
              </div>
              <div className="min-h-[500px] sm:min-h-[600px]">
                {answerKeysData.slice(0, 12).map((item, index) => (
                  <div key={index} className="border-b border-gray-100 p-2 sm:p-3 last:border-b-0 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col space-y-1">
                      <div className="flex items-start justify-between">
                        <h4 className="text-xs font-medium text-gray-800 line-clamp-2 pr-1">
                          {item.title}
                        </h4>
                        {item.isNew && (
                          <span className="bg-red-500 text-white text-xs px-1 py-0.5 rounded-full whitespace-nowrap">NEW</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>📅 {item.date}</span>
                        <span className="text-amber-600 font-medium">Download</span>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="p-2 sm:p-3 bg-gray-50 text-center border-t">
                  <Link href="/answer-key" className="text-amber-600 hover:text-amber-700 font-medium text-xs">
                    View All Answer Keys →
                  </Link>
                </div>
              </div>
            </div>

            {/* Documents Section */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-rose-500 to-rose-600 text-white p-2 sm:p-3 md:p-4">
                <h3 className="text-xs sm:text-sm md:text-base font-bold text-center">Documents</h3>
              </div>
              <div className="min-h-[500px] sm:min-h-[600px]">
                {documentsData.slice(0, 12).map((item, index) => (
                  <div key={index} className="border-b border-gray-100 p-2 sm:p-3 last:border-b-0 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col space-y-1">
                      <div className="flex items-start justify-between">
                        <h4 className="text-xs font-medium text-gray-800 line-clamp-2 pr-1">
                          {item.title}
                        </h4>
                        {item.isNew && (
                          <span className="bg-red-500 text-white text-xs px-1 py-0.5 rounded-full whitespace-nowrap">NEW</span>
                        )}
                      </div>
                      <div className="text-xs text-gray-600 line-clamp-2">
                        {item.description}
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>🏷️ {item.type}</span>
                        <span>📅 {item.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="p-2 sm:p-3 bg-gray-50 text-center border-t">
                  <Link href="/documents" className="text-rose-600 hover:text-rose-700 font-medium text-xs">
                    View All Documents →
                  </Link>
                </div>
              </div>
            </div>

            {/* Admission Section */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-2 sm:p-3 md:p-4">
                <h3 className="text-xs sm:text-sm md:text-base font-bold text-center">Admission</h3>
              </div>
              <div className="min-h-[500px] sm:min-h-[600px]">
                {admissionData.slice(0, 12).map((item, index) => (
                  <div key={index} className="border-b border-gray-100 p-2 sm:p-3 last:border-b-0 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col space-y-1">
                      <div className="flex items-start justify-between">
                        <h4 className="text-xs font-medium text-gray-800 line-clamp-2 pr-1">
                          {item.title}
                        </h4>
                        {item.isNew && (
                          <span className="bg-red-500 text-white text-xs px-1 py-0.5 rounded-full whitespace-nowrap">NEW</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>📅 {item.date}</span>
                        <span className="text-indigo-600 font-medium">Apply Now</span>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="p-2 sm:p-3 bg-gray-50 text-center border-t">
                  <Link href="/admission" className="text-indigo-600 hover:text-indigo-700 font-medium text-xs">
                    View All Admissions →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white py-4 md:py-8 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 text-center">
            <div className="bg-white bg-opacity-10 rounded-xl p-3">
              <div className="text-lg md:text-2xl font-bold mb-1">50K+</div>
              <div className="text-xs text-emerald-100">Active Jobs</div>
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-3">
              <div className="text-lg md:text-2xl font-bold mb-1">2M+</div>
              <div className="text-xs text-emerald-100">Registered Users</div>
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-3">
              <div className="text-lg md:text-2xl font-bold mb-1">100+</div>
              <div className="text-xs text-emerald-100">Departments</div>
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-3">
              <div className="text-lg md:text-2xl font-bold mb-1">95%</div>
              <div className="text-xs text-emerald-100">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div>
              <h3 className="text-sm md:text-base font-semibold mb-2 md:mb-3">Sarkari Result UP</h3>
              <p className="text-xs text-gray-300">
                Your trusted source for latest government job notifications, results, and career opportunities in Uttar Pradesh.
              </p>
            </div>
            <div>
              <h3 className="text-sm md:text-base font-semibold mb-2 md:mb-3">Quick Links</h3>
              <ul className="space-y-1 text-xs">
                <li><Link href="/jobs" className="text-gray-300 hover:text-white transition-colors">Latest Jobs</Link></li>
                <li><Link href="/results" className="text-gray-300 hover:text-white transition-colors">Results</Link></li>
                <li><Link href="/admit-card" className="text-gray-300 hover:text-white transition-colors">Admit Cards</Link></li>
                <li><Link href="/syllabus" className="text-gray-300 hover:text-white transition-colors">Syllabus</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm md:text-base font-semibold mb-2 md:mb-3">Categories</h3>
              <ul className="space-y-1 text-xs">
                <li><Link href="/answer-key" className="text-gray-300 hover:text-white transition-colors">Answer Keys</Link></li>
                <li><Link href="/documents" className="text-gray-300 hover:text-white transition-colors">Documents</Link></li>
                <li><Link href="/admission" className="text-gray-300 hover:text-white transition-colors">Admission</Link></li>
                <li><Link href="/upsssc" className="text-gray-300 hover:text-white transition-colors">UPSSSC</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm md:text-base font-semibold mb-2 md:mb-3">Contact Info</h3>
              <div className="text-xs text-gray-300 space-y-1">
                <p>Email: info@sarkariresultup.com</p>
                <p>Phone: +91-9876543210</p>
                <p>Address: Lucknow, Uttar Pradesh</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-4 md:mt-6 pt-3 md:pt-6 text-center text-xs text-gray-300">
            <p>All information provided is for educational purposes only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
