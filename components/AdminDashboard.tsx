
import React, { useState, useMemo } from 'react';
import { Event, EventStatus, User, TicketLead } from '../types';
import { STATUS_COLORS, SOURCES, CATEGORIES } from '../constants';
import { simulateScraper } from '../services/geminiService';

interface Props {
  events: Event[];
  setEvents: React.Dispatch<React.SetStateAction<Event[]>>;
  currentUser: User;
  leads: TicketLead[];
}

const AdminDashboard: React.FC<Props> = ({ events, setEvents, currentUser, leads }) => {
  const [activeTab, setActiveTab] = useState<'events' | 'leads'>('events');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSource, setFilterSource] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [scraping, setScraping] = useState(false);

  const filteredEvents = useMemo(() => {
    return events.filter(e => {
      const matchStatus = filterStatus === 'all' || e.status === filterStatus;
      const matchSource = filterSource === 'all' || e.sourceName === filterSource;
      const matchSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          e.venueName.toLowerCase().includes(searchTerm.toLowerCase());
      return matchStatus && matchSource && matchSearch;
    });
  }, [events, filterStatus, filterSource, searchTerm]);

  const handleScrape = async () => {
    setScraping(true);
    const newEvents = await simulateScraper();
    
    setEvents(prev => {
      const updated = [...prev];
      newEvents.forEach(fresh => {
        const existingIdx = updated.findIndex(u => u.title === fresh.title);
        if (existingIdx > -1) {
          if (updated[existingIdx].hash !== fresh.hash) {
            updated[existingIdx] = { 
              ...fresh, 
              status: EventStatus.UPDATED,
              id: updated[existingIdx].id 
            };
          }
        } else {
          updated.unshift(fresh);
        }
      });
      return updated;
    });
    setScraping(false);
    alert(`Successfully scraped ${newEvents.length} events!`);
  };

  const handleImport = (id: string) => {
    setEvents(prev => prev.map(e => 
      e.id === id ? { 
        ...e, 
        status: EventStatus.IMPORTED, 
        importedAt: new Date().toISOString(),
        importedBy: currentUser.name,
        importNotes: "Auto-imported via dashboard"
      } : e
    ));
    if (selectedEvent?.id === id) {
      setSelectedEvent(prev => prev ? { ...prev, status: EventStatus.IMPORTED } : null);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-[1600px] mx-auto p-4 md:p-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Admin Console</h1>
            <p className="text-gray-500">Manage data pipeline, leads, and event statuses.</p>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={handleScrape}
              disabled={scraping}
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {scraping ? <i className="fa fa-spinner fa-spin"></i> : <i className="fa fa-robot"></i>}
              Run Scraper
            </button>
            <div className="flex bg-white rounded-xl border border-gray-200 p-1 shadow-sm">
              <button 
                onClick={() => setActiveTab('events')}
                className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'events' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'}`}
              >
                Events
              </button>
              <button 
                onClick={() => setActiveTab('leads')}
                className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'leads' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'}`}
              >
                Leads
              </button>
            </div>
          </div>
        </header>

        {activeTab === 'events' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 flex flex-col gap-6">
              {/* Filters */}
              <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-wrap gap-4 items-center">
                <div className="relative flex-grow min-w-[200px]">
                  <i className="fa fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="text" 
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <select 
                  className="px-4 py-2 border rounded-xl outline-none"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  {Object.values(EventStatus).map(s => <option key={s} value={s}>{s.toUpperCase()}</option>)}
                </select>
                <select 
                  className="px-4 py-2 border rounded-xl outline-none"
                  value={filterSource}
                  onChange={(e) => setFilterSource(e.target.value)}
                >
                  <option value="all">All Sources</option>
                  {SOURCES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* Table */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold tracking-widest border-b">
                    <tr>
                      <th className="px-6 py-4">Event Details</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Source</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredEvents.map(event => (
                      <tr 
                        key={event.id}
                        onClick={() => setSelectedEvent(event)}
                        className={`hover:bg-indigo-50/50 cursor-pointer transition-colors ${selectedEvent?.id === event.id ? 'bg-indigo-50' : ''}`}
                      >
                        <td className="px-6 py-4">
                          <div className="font-bold text-gray-900 truncate max-w-[200px]">{event.title}</div>
                          <div className="text-xs text-gray-500 truncate max-w-[200px]">{event.venueName}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${STATUS_COLORS[event.status]}`}>
                            {event.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-xs font-semibold text-gray-600">{event.sourceName}</td>
                        <td className="px-6 py-4 text-xs text-gray-500">
                          {new Date(event.dateTime).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleImport(event.id); }}
                            className={`p-2 rounded-lg transition-colors ${event.status === EventStatus.IMPORTED ? 'text-green-500 bg-green-50' : 'text-gray-400 hover:text-indigo-600 hover:bg-gray-100'}`}
                          >
                            <i className={`fa ${event.status === EventStatus.IMPORTED ? 'fa-check-circle' : 'fa-download'}`}></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sidebar Preview */}
            <div className="lg:col-span-4">
              {selectedEvent ? (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
                  <div className="aspect-video rounded-xl overflow-hidden mb-6">
                    <img src={selectedEvent.imageUrl} className="w-full h-full object-cover" />
                  </div>
                  <h2 className="text-xl font-black text-gray-900 mb-2 leading-tight">{selectedEvent.title}</h2>
                  <div className="flex items-center gap-2 mb-6">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${STATUS_COLORS[selectedEvent.status]}`}>
                      {selectedEvent.status}
                    </span>
                    <span className="text-xs text-gray-400">Scraped: {new Date(selectedEvent.lastScrapedAt).toLocaleString()}</span>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-500 flex-shrink-0">
                        <i className="fa fa-calendar"></i>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Date & Time</div>
                        <div className="text-sm font-semibold text-gray-700">{new Date(selectedEvent.dateTime).toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-pink-50 flex items-center justify-center text-pink-500 flex-shrink-0">
                        <i className="fa fa-map-marker-alt"></i>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Venue</div>
                        <div className="text-sm font-semibold text-gray-700">{selectedEvent.venueName}</div>
                        <div className="text-xs text-gray-500">{selectedEvent.venueAddress}</div>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 leading-relaxed mb-8">
                    {selectedEvent.description}
                  </p>

                  {selectedEvent.status !== EventStatus.IMPORTED ? (
                    <button 
                      onClick={() => handleImport(selectedEvent.id)}
                      className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                    >
                      <i className="fa fa-download"></i>
                      Import to Platform
                    </button>
                  ) : (
                    <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-green-700 font-bold mb-1">
                        <i className="fa fa-check-circle"></i>
                        Imported
                      </div>
                      <div className="text-xs text-green-600">
                        By {selectedEvent.importedBy} on {new Date(selectedEvent.importedAt!).toLocaleDateString()}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center h-[500px] flex flex-col justify-center items-center">
                  <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mb-4">
                    <i className="fa fa-mouse-pointer text-2xl"></i>
                  </div>
                  <h3 className="font-bold text-gray-700">Select an event</h3>
                  <p className="text-sm text-gray-500">Click a row to view full details and manage the pipeline.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold tracking-widest border-b">
                <tr>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Event ID</th>
                  <th className="px-6 py-4">Captured At</th>
                  <th className="px-6 py-4">Consent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {leads.map(lead => (
                  <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-gray-900">{lead.email}</td>
                    <td className="px-6 py-4 text-xs font-mono text-gray-500">{lead.eventId}</td>
                    <td className="px-6 py-4 text-xs text-gray-500">{new Date(lead.createdAt).toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-green-100 text-green-700">
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
