
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

interface Props {
  onLogin: (user: User) => void;
}

const Login: React.FC<Props> = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleSimulatedGoogleLogin = () => {
    // In a real app, this would redirect to passport-google-oauth endpoint
    const mockUser: User = {
      id: "u123",
      name: "Sydney Admin",
      email: "admin@sydneyevents.au",
      googleId: "google-12345",
      role: 'admin'
    };
    onLogin(mockUser);
    navigate('/dashboard');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex justify-center items-center">
      <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-xl max-w-sm w-full text-center">
        <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 text-2xl mx-auto mb-6">
          <i className="fa fa-shield-halved"></i>
        </div>
        <h2 className="text-2xl font-black text-gray-900 mb-2">Admin Portal</h2>
        <p className="text-gray-500 mb-8">Securely sign in to manage the Sydney Events pipeline.</p>
        
        <button 
          onClick={handleSimulatedGoogleLogin}
          className="w-full flex items-center justify-center gap-3 bg-white border border-gray-200 py-4 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm"
        >
          <img src="https://www.google.com/favicon.ico" className="w-5 h-5" />
          Continue with Google
        </button>
        
        <p className="mt-8 text-xs text-gray-400 leading-relaxed uppercase tracking-widest font-bold">
          Authorized Admin Access Only
        </p>
      </div>
    </div>
  );
};

export default Login;
