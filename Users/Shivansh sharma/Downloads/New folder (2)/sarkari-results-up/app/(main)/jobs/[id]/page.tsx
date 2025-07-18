import { fetchJobById } from '@/lib/api';

export default async function JobPage({ params }: { params: { id: string } }) {
  const job = await fetchJobById(params.id);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">{job.title}</h1>
      <p>Last Date: {job.lastDate}</p>
      <a href={job.applyLink} className="text-blue-500">Apply Now</a>
    </div>
  );
}