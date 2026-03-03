import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SignedIn, SignedOut, SignIn, SignUp } from '@clerk/clerk-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import BrowseProfessionals from './pages/BrowseProfessionals';
import ProfessionalProfile from './pages/ProfessionalProfile';
import ClientDashboard from './pages/ClientDashboard';
import ProfessionalDashboard from './pages/ProfessionalDashboard';
import BookingPage from './pages/BookingPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import { useAuthSync } from './hooks/useAuthSync';

function App() {
  useAuthSync();
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/browse" element={<BrowseProfessionals />} />
            <Route path="/professional/:id" element={<ProfessionalProfile />} />
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/sign-up" element={<SignUpPage />} />
            <Route path="/dashboard" element={<SignedIn><ClientDashboard /></SignedIn>} />
            <Route path="/dashboard/pro" element={<SignedIn><ProfessionalDashboard /></SignedIn>} />
            <Route path="/book/:professionalId" element={<SignedIn><BookingPage /></SignedIn>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
