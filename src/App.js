import './App.css';
import RegisterLanding from './pages/RegisterLanding';
import CitizenLogin from './pages/CitizenLogin';
import ReporterDashboard from './pages/ReporterDashboard';
import ReportDisasterForm from './pages/ReportDisasterForm';
import NGOLogin from './pages/NGOLogin';
import CitizenDashboard from './pages/CitizenDashboard';
import NGODashboard from './pages/NGODashboard';
import MapPage from './pages/MapPage';
import AlertDetailsPage from './pages/AlertDetailsPage';
import MyReportsPage from './pages/MyReportsPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RegisterLanding />} />
        <Route path="/citizen-login" element={<CitizenLogin />} />
        <Route path="/dashboard" element={<ReporterDashboard />} />
        <Route path="/report-disaster" element={<ReportDisasterForm />} />
        <Route path="/ngo-login" element={<NGOLogin />} />
        <Route path="/control-center-login" element={<NGOLogin />} />
        <Route path="/citizen-dashboard" element={<CitizenDashboard />} />
        <Route path="/ngo-dashboard" element={<NGODashboard />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/alert/:id" element={<AlertDetailsPage />} />
        <Route path="/my-reports" element={<MyReportsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
