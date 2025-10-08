'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MapPin, Briefcase } from 'lucide-react'

export function SearchSection() {
  const router = useRouter()
  const [location, setLocation] = useState('')
  const [serviceType, setServiceType] = useState('')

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (location) params.append('location', location)
    if (serviceType) params.append('service', serviceType)
    
    router.push(`/search?${params.toString()}`)
  }

  return (
    <section className="bg-white py-16 -mt-8 relative z-10">
      <div className="container-max section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Find the Perfect Contractor for Your Project
            </h2>
            
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Location Input */}
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Enter your location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                {/* Service Type Select */}
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none bg-white"
                  >
                    <option value="">Select service type</option>
                    {serviceTypes.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center space-x-2 py-3"
              >
                <Search className="w-5 h-5" />
                <span>Search Contractors</span>
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Popular searches: 
                <button
                  onClick={() => setServiceType('General Construction')}
                  className="text-primary-600 hover:text-primary-700 mx-1"
                >
                  General Construction
                </button>
                •
                <button
                  onClick={() => setServiceType('Electrical')}
                  className="text-primary-600 hover:text-primary-700 mx-1"
                >
                  Electrical
                </button>
                •
                <button
                  onClick={() => setServiceType('Plumbing')}
                  className="text-primary-600 hover:text-primary-700 mx-1"
                >
                  Plumbing
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}