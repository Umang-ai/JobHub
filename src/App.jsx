import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import JobListings from './pages/JobListings';
import JobDetails from './pages/JobDetails';
import ApplicationForm from './pages/ApplicationForm';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<JobListings />} />
            <Route path="/job/:id" element={<JobDetails />} />
            <Route path="/apply/:id" element={<ApplicationForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
