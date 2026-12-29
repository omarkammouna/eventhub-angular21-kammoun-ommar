import { signal } from '@angular/core';

export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'TypeScript Workshop',
    category: 'Workshop',
    date: '2026-11-15',
    place: 'Campus',
    price: 0,
    imageUrl: 'assets/typescript.jpg',
    description: 'Introduction to TypeScript',
  },
  {
    id: 2,
    title: 'Photography Workshop',
    category: 'Workshop',
    date: '2027-01-16',
    place: 'Art Room',
    price: 12,
    imageUrl: 'assets/photography.jpg',
    description: 'Learn the basics of light, framing and focus with your own camera or phone.',
  },
  {
    id: 3,
    title: 'Introduction to AI',
    category: 'Talk',
    date: '2027-01-28',
    place: 'Main Hall',
    price: 0,
    imageUrl: 'assets/ai.jpg',
    description: 'What artificial intelligence can and cannot do today, explained simply.',
  },
  {
    id: 4,
    title: 'Start Your Own Business',
    category: 'Talk',
    date: '2027-02-11',
    place: 'Room 12',
    price: 5,
    imageUrl: 'assets/business.jpg',
    description: 'Three former students explain how they went from an idea to a company.',
  },
  {
    id: 5,
    title: 'Football Tournament',
    category: 'Sport',
    date: '2027-03-06',
    place: 'Stadium',
    price: 8,
    imageUrl: 'assets/football.jpg',
    description: 'Teams of five, short matches and a final at the end of the afternoon.',
  },
  {
    id: 6,
    title: 'Morning Run',
    category: 'Sport',
    date: '2027-03-20',
    place: 'City Park',
    price: 0,
    imageUrl: 'assets/run.jpg',
    description: 'A relaxed 5 km run for all levels.',
  },
];

// Ids of the favorite events. Kept here so they are not lost when the page changes.
export const favorites = signal<number[]>([]);
