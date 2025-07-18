import Link from 'next/link';
import { Calendar, User, Eye, Download } from 'lucide-react';

interface JobCardProps {
  job: {
    id: number;
    title: string;
    department: string;
    posts: string;
    lastDate: string;
    isNew: boolean;
    isHot: boolean;
  };
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <div className="border border-gray-200 rounded-lg p-3 md:p-4 hover:shadow-md transition-shadow bg-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 md:gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-sm md:text-lg font-semibold text-gray-800 hover:text-blue-600 line-clamp-2">
              <Link href={`/jobs/${job.id}`}>{job.title}</Link>
            </h3>
            {job.isNew && (
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap">
                New
              </span>
            )}
            {job.isHot && (
              <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap">
                Hot
              </span>
            )}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs md:text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <User className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
              <span className="truncate">{job.department}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
              <span className="whitespace-nowrap">{job.posts}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
              <span className="whitespace-nowrap">Last Date: {job.lastDate}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Link
            href={`/jobs/${job.id}`}
            className="bg-blue-600 text-white px-3 md:px-4 py-2 rounded text-xs md:text-sm font-medium hover:bg-blue-700 transition-colors text-center"
          >
            View Details
          </Link>
          <button className="border border-gray-300 text-gray-700 px-3 md:px-4 py-2 rounded text-xs md:text-sm font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
            <Download className="h-3 w-3 md:h-4 md:w-4" />
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}