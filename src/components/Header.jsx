import { Link } from 'react-router-dom';
import { Briefcase, Home } from 'lucide-react';
import '../App.css';
const Header = () => {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold hover:opacity-80 transition-opacity">
            <Briefcase className="h-8 w-8" />
            <span>JobHub</span>
          </Link>
          <nav>
            <Link 
              to="/" 
              className="flex items-center space-x-1 px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              <Home className="h-4 w-4" />
              <span>Jobs</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
