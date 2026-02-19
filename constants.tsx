
import React from 'react';

export const CATEGORIES = [
  "Music", "Nightlife", "Business", "Health", "Food & Drink", "Arts", "Sports"
];

export const SOURCES = [
  "Eventbrite Sydney", "TimeOut Sydney", "Meetup Sydney", "Sydney.com"
];

export const STATUS_COLORS = {
  new: "bg-blue-100 text-blue-700",
  updated: "bg-yellow-100 text-yellow-700",
  inactive: "bg-gray-100 text-gray-500",
  imported: "bg-green-100 text-green-700"
};

export const INITIAL_EVENTS = [
  {
    id: "1",
    title: "Vivid Sydney Night Walk",
    dateTime: "2024-05-24T18:00:00Z",
    venueName: "Circular Quay",
    venueAddress: "Sydney NSW 2000",
    city: "Sydney",
    description: "Experience the magic of light, music and ideas across the harbor.",
    category: "Arts",
    imageUrl: "https://picsum.photos/seed/vivid/800/600",
    sourceName: "Sydney.com",
    originalEventUrl: "https://www.sydney.com",
    lastScrapedAt: new Date().toISOString(),
    status: "new",
    hash: "vivid-initial-hash"
  },
  {
    id: "2",
    title: "Sydney Opera House Tour",
    dateTime: "2024-06-12T10:00:00Z",
    venueName: "Sydney Opera House",
    venueAddress: "Bennelong Point, Sydney NSW 2000",
    city: "Sydney",
    description: "Go behind the scenes of the world's most famous sails.",
    category: "Arts",
    imageUrl: "https://picsum.photos/seed/opera/800/600",
    sourceName: "TimeOut Sydney",
    originalEventUrl: "https://www.timeout.com",
    lastScrapedAt: new Date().toISOString(),
    status: "imported",
    hash: "opera-tour-hash"
  }
];
