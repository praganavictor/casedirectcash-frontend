import { useState } from 'react'
import type { EventFilters as EventFiltersType } from '../types/event'

interface EventFiltersProps {
  onFilterChange: (filters: EventFiltersType) => void
}

export const EventFilters = ({ onFilterChange }: EventFiltersProps) => {
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const handleFilter = () => {
    const filters: EventFiltersType = {}
    if (dateFrom) filters.date_from = dateFrom
    if (dateTo) filters.date_to = dateTo
    onFilterChange(filters)
  }

  const handleClearFilters = () => {
    setDateFrom('')
    setDateTo('')
    onFilterChange({})
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Filtros</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="date_from" className="block text-sm font-medium text-gray-700 mb-1">
            Data Início
          </label>
          <input
            id="date_from"
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label htmlFor="date_to" className="block text-sm font-medium text-gray-700 mb-1">
            Data Fim
          </label>
          <input
            id="date_to"
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={handleFilter}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Filtrar
          </button>
        </div>

        <div className="flex items-end">
          <button
            onClick={handleClearFilters}
            className="w-full bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
          >
            Limpar Filtros
          </button>
        </div>
      </div>
    </div>
  )
}
