
export enum EventStatus {
  NEW = 'new',
  UPDATED = 'updated',
  INACTIVE = 'inactive',
  IMPORTED = 'imported'
}

export interface Event {
  id: string;
  title: string;
  dateTime: string;
  venueName: string;
  venueAddress: string;
  city: string;
  description: string;
  category: string;
  imageUrl: string;
  sourceName: string;
  originalEventUrl: string;
  lastScrapedAt: string;
  status: EventStatus;
  importedAt?: string;
  importedBy?: string;
  importNotes?: string;
  hash: string; // Used for change detection
}

export interface User {
  id: string;
  name: string;
  email: string;
  googleId: string;
  role: 'admin' | 'user';
}

export interface TicketLead {
  id: string;
  email: string;
  consent: boolean;
  eventId: string;
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
