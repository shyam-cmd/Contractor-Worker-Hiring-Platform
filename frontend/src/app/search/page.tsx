'use client'

import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import { ContractorCard } from '@/components/ContractorCard'
import { SearchFilters } from '@/components/SearchFilters'
import { useQuery } from 'react-query'
import apiService from '@/services/api'
import { ContractorProfile } from '@/types'
import { MapPin, List, Loader2 } from 'lucide-react'

const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="h-full flex items-center justify-center bg-gray-100">
      <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
    </div>
  ),
})

export default function SearchPage() {
  const searchParams = useSearchParams()
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list')
  const [filters, setFilters] = useState({
    location: searchParams.get('location') || '',
    service: searchParams.get('service') || '',
    price_min: '',
    price_max: '',
    rating: '',
    availability: '',
    radius: '25',
  })

  const { data: contractors, isLoading, error, refetch } = useQuery(
    ['contractors', filters],
    () => apiService.getContractors({
      location: filters.location || undefined,
      service_type: filters.service || undefined,
      price_min: filters.price_min ? Number(filters.price_min) : undefined,
      price_max: filters.price_max ? Number(filters.price_max) : undefined,
      rating: filters.rating ? Number(filters.rating) : undefined,
      availability: filters.availability === 'true' ? true : undefined,
      radius: filters.radius ? Number(filters.radius) : undefined,
    }),
    {
      enabled: true,
      staleTime: 5 * 60 * 1000,
    }
  )

  useEffect(() => {
    refetch()
  }, [filters, refetch])

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="container-max section-padding py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Find Contractors
              </h1>
              <p className="text-gray-600 mt-1">
                {contractors?.length || 0} professionals found
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'list'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <List className="w-4 h-4" />
                  <span>List</span>
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'map'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span>Map</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-max section-padding py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <SearchFilters
              filters={filters}
              onFilterChange={handleFilterChange}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {viewMode === 'list' ? (
              <div className="space-y-6">
                {isLoading ? (
                  <div className="flex justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
                  </div>
                ) : error ? (
                  <div className="text-center py-12">
                    <p className="text-gray-600">Error loading contractors</p>
                  </div>
                ) : contractors && contractors.length > 0 ? (
                  contractors.map((contractor: ContractorProfile) => (
                    <ContractorCard key={contractor.id} contractor={contractor} />
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-600">No contractors found matching your criteria</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-96 lg:h-[600px] rounded-lg overflow-hidden shadow-lg">
                <MapView contractors={contractors || []} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}