import axios from 'axios'
import type { Event, CreateEventDTO, EventFilters } from '../types/event'

const baseURL = import.meta.env.VITE_API_BASE ?? 'http://localhost:3000'

const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const createEvent = async (event: CreateEventDTO): Promise<Event> => {
  const response = await apiClient.post<Event>('/api/events', event)
  return response.data
}

export const getEvents = async (filters?: EventFilters): Promise<Event[]> => {
  const response = await apiClient.get<Event[]>('/api/events', { params: filters })
  return response.data
}
