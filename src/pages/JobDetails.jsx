import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, DollarSign, Building } from 'lucide-react';
import { jobs } from '../data/jobs';

const JobDetails = () => {
  const { id } = useParams();
  const job = jobs.find(j => j.id === id);

  if (!job) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Link to="/">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Jobs</span>
          </button>
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-gray-200">
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
              <div className="flex items-center text-gray-600 mb-4">
                <Building className="h-5 w-5 mr-2" />
                <span className="text-lg">{job.company}</span>
              </div>
            </div>
            <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded">
              {job.type}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-6 text-gray-600 mb-8">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              {job.location}
            </div>
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 mr-2" />
              {job.salary}
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              Posted {new Date(job.postedDate).toLocaleDateString()}
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Job Description</h3>
              <div className="prose prose-sm max-w-none">
                {job.fullDescription.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-3 text-gray-600 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {job.requirements.map((req, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm">
                    {req}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <Link to={`/apply/${job.id}`}>
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Apply for this Position
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
