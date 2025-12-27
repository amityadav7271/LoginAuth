import { apiClient } from '../axios';
import { Event } from '../../redux/slices/favoritesSlice';
import { mockEvents } from '../../utils/mockData';

class EventsService {
  async getEvents(): Promise<Event[]> {
    try {
      const response = await apiClient.get<Event[]>('/events');
      return response;
    } catch (error: any) {
      // For development/testing purposes, return mock data if API fails
      console.warn('API call failed, using mock data:', error.message);
      return mockEvents;
    }
  }

  async getEventById(id: string): Promise<Event> {
    try {
      const response = await apiClient.get<Event>(`/events/${id}`);
      return response;
    } catch (error: any) {
      // For development/testing purposes, return mock data if API fails
      const mockEvent = mockEvents.find(event => event.id === id);
      if (mockEvent) {
        return mockEvent;
      }
      throw new Error(error.response?.data?.message || 'Failed to fetch event');
    }
  }
}

export const eventsService = new EventsService();