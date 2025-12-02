import { useState } from 'react'
import { EventForm } from './components/EventForm'
import { EventList } from './components/EventList'

export const App = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleEventCreated = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">DirectCash Event Tracker</h1>
          <p className="text-gray-600 mt-2">Gerencie eventos de pagamento e upsell</p>
        </header>

        <EventForm onEventCreated={handleEventCreated} />
        <EventList refreshTrigger={refreshTrigger} />
      </div>
    </div>
  )
}
