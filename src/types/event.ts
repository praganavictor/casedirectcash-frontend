export type EventType = 'payment' | 'upsell'

export interface Event {
  id: string
  type: EventType
  name: string
  email: string
  value: number
  timestamp: string
}

export interface CreateEventDTO {
  type: EventType
  name: string
  email: string
  value: number
  timestamp?: string
}

export interface EventFilters {
  date_from?: string
  date_to?: string
}
