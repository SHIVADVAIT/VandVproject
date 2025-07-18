import Link from 'next/link';
import Navbar from '../../Components/Navbar';
import { Calendar, User, Eye, Download, FileText, ExternalLink, Shield, CreditCard, MapPin } from 'lucide-react';

export default function DocumentsPage() {
  const allDocuments = [
    {
      id: 1,
      title: "Voter ID Card Online Application 2025",
      organization: "Election Commission of India",
      date: "20-07-2025",
      isNew: true,
      type: "Identity Document",
      description: "Apply for new voter ID card or update existing voter details online through the official portal",
      eligibility: "Indian citizen above 18 years",
      processingTime: "30-45 days",
      fee: "Free",
      requiredDocs: ["Age Proof", "Address Proof", "Passport Size Photo"]
    },
    {
      id: 2,
      title: "Driving License Online Form 2025",
      organization: "Regional Transport Office",
      date: "18-07-2025",
      isNew: true,
      type: "License Document",
      description: "Apply for driving license - LMV, HMV, Transport Vehicle categories available",
      eligibility: "Age 18+ for LMV, 20+ for Commercial",
      processingTime: "15-30 days",
      fee: "₹500-₹1500",
      requiredDocs: ["Age Proof", "Address Proof", "Medical Certificate"]
    },
    {
      id: 3,
      title: "Aadhaar Card Registration Online 2025",
      organization: "Unique Identification Authority of India",
      date: "16-07-2025",
      isNew: false,
      type: "Identity Document",
      description: "New Aadhaar enrollment and correction services for demographic and biometric updates",
      eligibility: "All Indian residents",
      processingTime: "60-90 days",
      fee: "₹100 for updates",
      requiredDocs: ["Proof of Identity", "Proof of Address", "Date of Birth Proof"]
    },
    {
      id: 4,
      title: "PAN Card Online Application 2025",
      organization: "Income Tax Department",
      date: "14-07-2025",
      isNew: false,
      type: "Tax Document",
      description: "Apply for new PAN card or corrections in existing PAN details through NSDL/UTI portals",
      eligibility: "Indian citizens and NRIs",
      processingTime: "15-20 days",
      fee: "₹107 (Indian), ₹989 (Foreign)",
      requiredDocs: ["Identity Proof", "Address Proof", "Date of Birth Proof"]
    },
    {
      id: 5,
      title: "Passport Online Form 2025",
      organization: "Ministry of External Affairs",
      date: "12-07-2025",
      isNew: false,
      type: "Travel Document",
      description: "Fresh passport application and renewal services through Passport Seva Portal",
      eligibility: "Indian citizens",
      processingTime: "30-45 days",
      fee: "₹1500-₹3500",
      requiredDocs: ["Birth Certificate", "Address Proof", "ID Proof"]
    },
    {
      id: 6,
      title: "Birth Certificate Online 2025",
      organization: "Municipal Corporation",
      date: "10-07-2025",
      isNew: false,
      type: "Civil Document",
      description: "Apply for birth certificate from municipal corporation for births registered after 1970",
      eligibility: "All births registered in India",
      processingTime: "7-15 days",
      fee: "₹50-₹100",
      requiredDocs: ["Hospital Records", "Parent's ID", "Affidavit"]
    },
    {
      id: 7,
      title: "Income Certificate Online Form 2025",
      organization: "District Collector Office",
      date: "08-07-2025",
      isNew: false,
      type: "Income Document",
      description: "Apply for income certificate for various government schemes, scholarships, and reservations",
      eligibility: "All income groups",
      processingTime: "15-30 days",
      fee: "₹20-₹50",
      requiredDocs: ["Salary Slip", "ITR", "Land Records", "Affidavit"]
    },
    {
      id: 8,
      title: "Caste Certificate Online Application 2025",
      organization: "District Magistrate Office",
      date: "06-07-2025",
      isNew: false,
      type: "Social Document",
      description: "Apply for caste certificate - SC/ST/OBC categories for government job reservations",
      eligibility: "Scheduled Castes, Scheduled Tribes, OBC",
      processingTime: "30-60 days",
      fee: "₹30-₹100",
      requiredDocs: ["Caste Affidavit", "Community Certificate", "Revenue Records"]
    },
    {
      id: 9,
      title: "Domicile Certificate Online 2025",
      organization: "District Collector Office",
      date: "04-07-2025",
      isNew: false,
      type: "Residence Document",
      description: "Apply for domicile certificate to prove permanent residence in the state",
      eligibility: "State residents with 15+ years residence",
      processingTime: "15-30 days",
      fee: "₹30-₹100",
      requiredDocs: ["School Certificate", "Property Papers", "Residence Proof"]
    },
    {
      id: 10,
      title: "Marriage Certificate Online Form 2025",
      organization: "Registrar of Marriages",
      date: "02-07-2025",
      isNew: false,
      type: "Civil Document",
      description: "Apply for marriage certificate registration under Hindu Marriage Act or Special Marriage Act",
      eligibility: "Married couples with valid ceremony",
      processingTime: "7-15 days",
      fee: "₹100-₹500",
      requiredDocs: ["Marriage Photos", "ID Proofs", "Address Proofs", "Witnesses"]
    }
  ];

  const documentCategories = [
    { name: "Identity Documents", count: 3, icon: Shield, color: "bg-blue-500" },
    { name: "License Documents", count: 2, icon: CreditCard, color: "bg-green-500" },
    { name: "Civil Documents", count: 3, icon: FileText, color: "bg-purple-500" },
    { name: "Financial Documents", count: 2, icon: User, color: "bg-orange-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <Navbar />
      
      {/* Header Section */}
      <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-red-600 text-white py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-lg md:text-xl lg:text-2xl font-bold mb-1 md:mb-2">
              Government Documents
            </h1>
            <p className="text-xs md:text-sm text-rose-100">
              Apply online for various government documents including Identity Cards, Certificates, and Licenses.
            </p>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center space-x-2 text-xs">
            <Link href="/" className="text-rose-600 hover:text-rose-800">Home</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">Documents</span>
          </div>
        </div>
      </div>

      {/* Document Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        <h2 className="text-sm md:text-base font-bold text-gray-800 mb-3 md:mb-4 text-center">Document Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
          {documentCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div key={index} className={`${category.color} text-white p-4 md:p-6 rounded-xl text-center hover:scale-105 transition-transform shadow-lg`}>
                <IconComponent className="w-8 h-8 md:w-10 md:h-10 mx-auto mb-2" />
                <div className="text-sm md:text-base font-semibold">{category.name}</div>
                <div className="text-xs md:text-sm opacity-90">{category.count} Types</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* All Documents Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-rose-600 to-rose-700 text-white p-4 md:p-6">
            <h2 className="text-xl md:text-2xl font-bold text-center">All Government Documents</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {allDocuments.map((document) => (
              <div key={document.id} className="p-3 md:p-4 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
                  
                  {/* Document Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start gap-2 mb-2">
                      <h3 className="text-xs md:text-sm font-semibold text-gray-900 leading-tight">
                        {document.title}
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        {document.isNew && (
                          <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
                            NEW
                          </span>
                        )}
                        <span className="bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
                          {document.type}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-gray-600 mb-2 leading-relaxed">
                      {document.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 md:gap-2 text-xs text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3 text-rose-500" />
                        <span className="truncate">{document.organization}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-blue-500" />
                        <span>Available: {document.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FileText className="w-3 h-3 text-green-500" />
                        <span>Fee: {document.fee}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-purple-500" />
                        <span>Time: {document.processingTime}</span>
                      </div>
                    </div>

                    {/* Additional Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3 text-xs">
                      <div>
                        <span className="font-medium text-gray-700">Eligibility:</span>
                        <p className="text-gray-600 mt-0.5">{document.eligibility}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Required Documents:</span>
                        <ul className="text-gray-600 mt-1 list-disc list-inside">
                          {document.requiredDocs.slice(0, 3).map((doc, index) => (
                            <li key={index} className="text-xs">{doc}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2 lg:ml-4">
                    <Link 
                      href={`/documents/${document.id}`}
                      className="bg-rose-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-rose-700 transition-colors text-center inline-flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View Details
                    </Link>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors inline-flex items-center justify-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Apply Online
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="bg-gray-50 p-4 md:p-6 text-center">
            <button className="bg-rose-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-rose-700 transition-colors">
              Load More Documents
            </button>
          </div>
        </div>
      </div>

      {/* Application Process Guide */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 text-center">Document Application Process</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
            <div className="text-center p-4 bg-rose-50 rounded-lg">
              <div className="w-8 h-8 bg-rose-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">1</div>
              <h4 className="font-semibold text-gray-800 mb-2">Choose Document</h4>
              <p className="text-sm text-gray-600">Select the required document type from the list</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">2</div>
              <h4 className="font-semibold text-gray-800 mb-2">Prepare Documents</h4>
              <p className="text-sm text-gray-600">Gather all required documents and proofs</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">3</div>
              <h4 className="font-semibold text-gray-800 mb-2">Apply Online</h4>
              <p className="text-sm text-gray-600">Fill the online form and upload documents</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">4</div>
              <h4 className="font-semibold text-gray-800 mb-2">Track Status</h4>
              <p className="text-sm text-gray-600">Monitor application status and collect document</p>
            </div>
          </div>
        </div>
      </div>

      {/* Important Notes */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 md:p-8">
          <h3 className="text-lg md:text-xl font-bold text-yellow-800 mb-4 text-center">Important Notes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-sm md:text-base text-yellow-700">
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Always apply through official government portals only</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Keep all original documents ready for verification</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Processing time may vary based on document type and location</span>
              </li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Keep application reference number safe for tracking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Contact helpline for any queries or assistance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Beware of fake websites and unauthorized agents</span>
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
                Your trusted source for government document applications and services.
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
              <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Document Types</h3>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm">
                <li><Link href="/documents?type=identity" className="text-gray-300 hover:text-white transition-colors">Identity Documents</Link></li>
                <li><Link href="/documents?type=license" className="text-gray-300 hover:text-white transition-colors">License Documents</Link></li>
                <li><Link href="/documents?type=civil" className="text-gray-300 hover:text-white transition-colors">Civil Documents</Link></li>
                <li><Link href="/documents?type=financial" className="text-gray-300 hover:text-white transition-colors">Financial Documents</Link></li>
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
