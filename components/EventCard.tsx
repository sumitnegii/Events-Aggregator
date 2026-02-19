
import React from 'react';
import { Event } from '../types';

interface Props {
  event: Event;
  onGetTickets: () => void;
}

const EventCard: React.FC<Props> = ({ event, onGetTickets }) => {
  const date = new Date(event.dateTime);
  const formattedDate = date.toLocaleDateString('en-AU', { 
    weekday: 'short', 
    day: 'numeric', 
    month: 'short' 
  });
  const formattedTime = date.toLocaleTimeString('en-AU', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={event.imageUrl || `https://picsum.photos/seed/${event.id}/800/600`} 
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-lg text-xs font-bold text-gray-900 shadow-sm">
          {event.category}
        </div>
        <div className="absolute bottom-3 left-3 bg-indigo-600 text-white px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
          {event.sourceName}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="text-indigo-600 text-xs font-bold uppercase tracking-widest mb-1">
          {formattedDate} • {formattedTime}
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
          {event.title}
        </h3>
        <p className="text-sm text-gray-500 mb-4 line-clamp-3 leading-relaxed">
          {event.description}
        </p>
        
        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center gap-2 text-sm text-gray-600 mb-4">
          <i className="fa fa-location-dot text-indigo-400"></i>
          <span className="truncate font-medium">{event.venueName}</span>
        </div>

        <button 
          onClick={onGetTickets}
          className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-indigo-600 transition-colors flex items-center justify-center gap-2"
        >
          Get Tickets
          <i className="fa fa-arrow-right text-xs"></i>
        </button>
      </div>
    </div>
  );
};

export default EventCard;
