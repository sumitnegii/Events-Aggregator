
import React, { useState } from 'react';
import { Event, TicketLead } from '../types';
import { CATEGORIES } from '../constants';
import EventCard from './EventCard';
import LeadModal from './LeadModal';

interface Props {
  events: Event[];
  onAddLead: (lead: TicketLead) => void;
}

const PublicPage: React.FC<Props> = ({ events, onAddLead }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const filteredEvents = events.filter(e => {
    const matchesCategory = selectedCategory === 'All' || e.category === selectedCategory;
    const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         e.venueName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-12 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight">
          What's happening in <span className="text-indigo-600 underline decoration-indigo-200">Sydney</span>?
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Discover music, arts, food, and culture. Aggregated from across the web.
        </p>
      </section>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between">
        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
          <button 
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${selectedCategory === 'All' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
          >
            All Events
          </button>
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-72">
          <i className="fa fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input 
            type="text" 
            placeholder="Search events or venues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none shadow-sm"
          />
        </div>
      </div>

      {/* Event Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredEvents.map(event => (
            <EventCard 
              key={event.id} 
              event={event} 
              onGetTickets={() => setSelectedEvent(event)}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <div className="text-gray-300 text-6xl mb-4"><i className="fa fa-calendar-times"></i></div>
          <h3 className="text-xl font-bold text-gray-700">No events found</h3>
          <p className="text-gray-500">Try changing your search or category filters.</p>
        </div>
      )}

      {selectedEvent && (
        <LeadModal 
          event={selectedEvent} 
          onClose={() => setSelectedEvent(null)} 
          onSubmit={onAddLead}
        />
      )}
    </div>
  );
};

export default PublicPage;
