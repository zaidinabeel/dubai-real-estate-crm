import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import OffPlan from './pages/OffPlan';
import Admin from './pages/Admin';
import Insights from './pages/Insights';
import Guide from './pages/Guide';
import Calculator from './pages/Calculator';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/off-plan" element={<OffPlan />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/readme" element={<Guide />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>

        <Footer />

        {/* Floating WhatsApp Button - Global across pages */}
        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="Chat on WhatsApp">
          <MessageCircle size={32} />
        </a>
      </div>
    </Router>
  );
}

export default App;
