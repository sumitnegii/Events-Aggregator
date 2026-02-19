
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Event, User, TicketLead } from './types';
import { INITIAL_EVENTS } from './constants';
import PublicPage from './components/PublicPage';
import AdminDashboard from './components/AdminDashboard';
import RecommendationAssistant from './components/RecommendationAssistant';
import ProjectReport from './components/ProjectReport';
import Login from './components/Login';

const App: React.FC = () => {
  const [events, setEvents] = useState<Event[]>(() => {
    const saved = localStorage.getItem('sydney_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('sydney_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [leads, setLeads] = useState<TicketLead[]>(() => {
    const saved = localStorage.getItem('sydney_leads');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('sydney_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('sydney_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('sydney_leads', JSON.stringify(leads));
  }, [leads]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const addLead = (lead: TicketLead) => {
    setLeads(prev => [...prev, lead]);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Navigation Bar */}
        <nav className="bg-white border-b sticky top-0 z-50 px-4 py-3">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold group-hover:rotate-12 transition-transform">
                SE
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">Sydney<span className="text-indigo-600">Events</span></span>
            </Link>
            
            <div className="flex items-center gap-6">
              <Link to="/" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Discover</Link>
              {currentUser && (
                <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Dashboard</Link>
              )}
              {currentUser ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <img src={`https://ui-avatars.com/api/?name=${currentUser.name}&background=6366f1&color=fff`} className="w-8 h-8 rounded-full" />
                    <span className="text-sm font-semibold text-gray-700 hidden sm:inline">{currentUser.name}</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="text-xs bg-gray-100 px-3 py-1.5 rounded-full font-bold hover:bg-gray-200"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link to="/login" className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </nav>

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<PublicPage events={events} onAddLead={addLead} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/report" element={<ProjectReport />} />
            <Route 
              path="/dashboard" 
              element={
                currentUser ? (
                  <AdminDashboard 
                    events={events} 
                    setEvents={setEvents} 
                    currentUser={currentUser} 
                    leads={leads}
                  />
                ) : (
                  <Login onLogin={handleLogin} />
                )
              } 
            />
          </Routes>
        </main>

        <RecommendationAssistant events={events} />

        <footer className="bg-white border-t py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-500 text-sm mb-2">© 2024 Sydney Events Aggregator. Data aggregated from top Sydney sources.</p>
            <div className="flex justify-center gap-4">
              <Link to="/report" className="text-indigo-600 text-xs font-bold hover:underline">View Project Report</Link>
              <span className="text-gray-300">|</span>
              <a href="https://ai.google.dev" target="_blank" className="text-gray-400 text-xs hover:underline">Powered by Gemini AI</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
