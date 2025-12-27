import { Event } from '../redux/slices/favoritesSlice';

// Mock data for dance events
export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'ADICTO: Berlin Festival',
    description: 'Amazing dance festival in Berlin with international instructors',
    date: '2022-02-24T00:00:00Z',
    endDate: '2022-02-26T00:00:00Z',
    time: '€30 - €100',
    location: 'Berlin, Germany',
    category: 'Workshop',
    type: 'Bachata',
  },
  {
    id: '2',
    title: 'Bachata: Open level',
    description: 'Open level bachata class for all dancers',
    date: '2022-02-27T20:00:00Z',
    time: '@8pm',
    price: '€12',
    location: 'Berlin, Germany',
    category: 'Course',
    type: 'Bachata',
  },
  {
    id: '3',
    title: 'SSD Rovinj 2022',
    description: 'Summer Sensual Days in beautiful Croatia',
    date: '2022-06-07T00:00:00Z',
    endDate: '2022-06-13T00:00:00Z',
    time: '€65 - €450',
    location: 'Rovinj, Croatia',
    category: 'Festival',
    type: 'Bachata',
  },
  {
    id: '4',
    title: 'Berlin Sensual Nights',
    description: 'Sensual bachata nights in Berlin',
    date: '2022-02-29T21:00:00Z',
    endDate: '2022-03-01T04:00:00Z',
    time: '21:00 - 04:00',
    price: '€30 - €100',
    location: 'Berlin, Germany',
    category: 'Party',
    type: 'Bachata',
    additionalTypes: ['Salsa', 'Kizz'],
  },
  {
    id: '5',
    title: 'Salsa & Bachata Night',
    description: 'Saturday night party with live music',
    date: '2022-03-05T19:00:00Z',
    endDate: '2022-03-06T01:00:00Z',
    time: '19:00 - 01:00',
    price: '€7',
    location: 'Berlin, Germany',
    category: 'Course',
    type: 'Party',
    additionalTypes: ['Bachata', 'Salsa'],
  },
  {
    id: '6',
    title: 'Soda Social Club - Salsa, Bachata, ...',
    description: 'Social dancing club with multiple dance styles',
    date: '2022-03-06T19:00:00Z',
    endDate: '2022-03-07T02:00:00Z',
    time: '19:00 - 02:00',
    price: '€8',
    location: 'Berlin, Germany',
    category: 'Party',
    type: 'Bachata',
    additionalTypes: ['Salsa', 'Kiz'],
  },
];

// Mock user for testing
export const mockUser = {
  id: '1',
  email: 'test@example.com',
  name: 'Renzo',
};

// Mock login response
export const mockLoginResponse = {
  user: mockUser,
  token: 'mock-jwt-token-12345',
};