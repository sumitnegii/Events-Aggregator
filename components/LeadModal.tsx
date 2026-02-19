
import React, { useState } from 'react';
import { Event, TicketLead } from '../types';

interface Props {
  event: Event;
  onClose: () => void;
  onSubmit: (lead: TicketLead) => void;
}

const LeadModal: React.FC<Props> = ({ event, onClose, onSubmit }) => {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !consent) return;

    setLoading(true);
    setTimeout(() => {
      const newLead: TicketLead = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        consent,
        eventId: event.id,
        createdAt: new Date().toISOString()
      };
      onSubmit(newLead);
      window.open(event.originalEventUrl, '_blank');
      setLoading(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="bg-indigo-600 p-6 text-white text-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white"
          >
            <i className="fa fa-xmark text-xl"></i>
          </button>
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fa fa-ticket-alt text-2xl"></i>
          </div>
          <h2 className="text-2xl font-bold">Secure Your Tickets</h2>
          <p className="text-indigo-100 text-sm mt-1">Join the waitlist or redirect to official booking</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-1">{event.title}</h3>
            <p className="text-sm text-gray-500">{event.venueName}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Your Email Address</label>
              <input 
                type="email" 
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300"
              />
              <span className="text-sm text-gray-600 leading-tight">
                I agree to the terms and consent to receive updates about Sydney events.
              </span>
            </label>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <i className="fa fa-spinner fa-spin"></i>
              ) : (
                <>
                  Continue to Booking
                  <i className="fa fa-external-link text-xs"></i>
                </>
              )}
            </button>
          </div>
          
          <p className="text-center text-xs text-gray-400 mt-6 uppercase tracking-widest font-bold">
            100% Secure • No Spam
          </p>
        </form>
      </div>
    </div>
  );
};

export default LeadModal;
