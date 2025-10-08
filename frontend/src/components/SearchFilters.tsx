'use client'

import React from 'react'
import { Search, Filter, X } from 'lucide-react'

interface SearchFiltersProps {
  filters: {
    location: string
    service: string
    price_min: string
    price_max: string
    rating: string
    availability: string
    radius: string
  }
  onFilterChange: (filters: any) => void
}

export function SearchFilters({ filters, onFilterChange }: SearchFiltersProps) {
  const serviceTypes = [
    'General Construction',
    'Electrical',
    'Plumbing',
    'HVAC',
    'Roofing',
    'Flooring',
    'Painting',
    'Landscaping',
    'Kitchen Remodel',
    'Bathroom Remodel',
  ]

  const handleInputChange = (field: string, value: string) => {
    onFilterChange({
      ...filters,
      [field]: value,
    })
  }

  const clearFilters = () => {
    onFilterChange({
      location: '',
      service: '',
      price_min: '',
      price_max: '',
      rating: '',
      availability: '',
      radius: '25',
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Filter className="w-5 h-5 mr-2" />
          Filters
        </h3>
        <button
          onClick={clearFilters}
          className="text-sm text-primary-600 hover:text-primary-700 flex items-center"
        >
          <X className="w-4 h-4 mr-1" />
          Clear all
        </button>
      </div>

      <div className="space-y-6">
        {/* Location */}
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              id="location"
              value={filters.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="City, ZIP code"
            />
          </div>
        </div>

        {/* Search Radius */}
        <div>
          <label htmlFor="radius" className="block text-sm font-medium text-gray-700 mb-2">
            Search Radius: {filters.radius} miles
          </label>
          <input
            type="range"
            id="radius"
            min="5"
            max="100"
            step="5"
            value={filters.radius}
            onChange={(e) => handleInputChange('radius', e.target.value)}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>5 mi</span>
            <span>100 mi</span>
          </div>
        </div>

        {/* Service Type */}
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
            Service Type
          </label>
          <select
            id="service"
            value={filters.service}
            onChange={(e) => handleInputChange('service', e.target.value)}
            className="w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">All Services</option>
            {serviceTypes.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price Range (per hour)
          </label>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              placeholder="Min $"
              value={filters.price_min}
              onChange={(e) => handleInputChange('price_min', e.target.value)}
              className="border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent px-3 py-2"
            />
            <input
              type="number"
              placeholder="Max $"
              value={filters.price_max}
              onChange={(e) => handleInputChange('price_max', e.target.value)}
              className="border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent px-3 py-2"
            />
          </div>
        </div>

        {/* Rating */}
        <div>
          <label htmlFor="rating" className="block text-sm font-medium text-gray-700 mb-2">
            Minimum Rating
          </label>
          <select
            id="rating"
            value={filters.rating}
            onChange={(e) => handleInputChange('rating', e.target.value)}
            className="w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Any Rating</option>
            <option value="4.5">4.5+ Stars</option>
            <option value="4.0">4.0+ Stars</option>
            <option value="3.5">3.5+ Stars</option>
            <option value="3.0">3.0+ Stars</option>
          </select>
        </div>

        {/* Availability */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Availability
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="availability"
                value=""
                checked={filters.availability === ''}
                onChange={(e) => handleInputChange('availability', e.target.value)}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-2 text-sm text-gray-700">All Contractors</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="availability"
                value="true"
                checked={filters.availability === 'true'}
                onChange={(e) => handleInputChange('availability', e.target.value)}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-2 text-sm text-gray-700">Available Now</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}