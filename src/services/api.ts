import axios from 'axios'
import type { Event, CreateEventDTO, EventFilters } from '../types/event'

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

export const createEvent = async (event: CreateEventDTO): Promise<Event> => {
  const response = await apiClient.post<Event>('/events', event)
  return response.data
}

export const getEvents = async (filters?: EventFilters): Promise<Event[]> => {
  const response = await apiClient.get<Event[]>('/events', { params: filters })
  return response.data
}
