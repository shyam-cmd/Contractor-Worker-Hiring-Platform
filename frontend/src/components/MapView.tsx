'use client'

import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { ContractorProfile } from '@/types'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Star } from 'lucide-react'
import { generateRatingStars } from '@/lib/utils'

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/leaflet/marker-icon-2x.png',
  iconUrl: '/leaflet/marker-icon.png',
  shadowUrl: '/leaflet/marker-shadow.png',
})

// Custom marker icon
const createCustomIcon = (isVerified: boolean) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="relative">
        <div class="w-8 h-8 ${isVerified ? 'bg-green-500' : 'bg-primary-600'} rounded-full flex items-center justify-center shadow-lg border-2 border-white">
          <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
          </svg>
        </div>
        ${isVerified ? '<div class="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>' : ''}
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  })
}

interface MapViewProps {
  contractors: ContractorProfile[]
}

function MapController({ center }: { center: [number, number] }) {
  const map = useMap()
  
  useEffect(() => {
    map.setView(center, 12)
  }, [center, map])
  
  return null
}

export default function MapView({ contractors }: MapViewProps) {
  const [mapCenter, setMapCenter] = useState<[number, number]>([40.7128, -74.0060]) // Default to NYC
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null)

  useEffect(() => {
    // Try to get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords: [number, number] = [
            position.coords.latitude,
            position.coords.longitude,
          ]
          setUserLocation(coords)
          setMapCenter(coords)
        },
        (error) => {
          console.log('Geolocation error:', error)
        }
      )
    }

    // If we have contractors, center on their average location
    if (contractors.length > 0) {
      const avgLat = contractors.reduce((sum, c) => sum + (c.latitude || 40.7128), 0) / contractors.length
      const avgLng = contractors.reduce((sum, c) => sum + (c.longitude || -74.0060), 0) / contractors.length
      setMapCenter([avgLat, avgLng])
    }
  }, [contractors])

  return (
    <MapContainer
      center={mapCenter}
      zoom={12}
      style={{ height: '100%', width: '100%' }}
      className="rounded-lg"
    >
      <MapController center={mapCenter} />
      
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* User location marker */}
      {userLocation && (
        <Marker position={userLocation} icon={L.divIcon({
          className: 'user-location-marker',
          html: `
            <div class="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse">
              <div class="w-full h-full bg-blue-400 rounded-full animate-ping"></div>
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        })}>
          <Popup>
            <div className="text-center">
              <div className="font-semibold">Your Location</div>
            </div>
          </Popup>
        </Marker>
      )}

      {/* Contractor markers */}
      {contractors.map((contractor) => {
        if (!contractor.latitude || !contractor.longitude) return null
        
        return (
          <Marker
            key={contractor.id}
            position={[contractor.latitude, contractor.longitude]}
            icon={createCustomIcon(contractor.verified)}
          >
            <Popup>
              <div className="w-64">
                <div className="flex items-start space-x-3 mb-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0 overflow-hidden">
                    <Image
                      src={contractor.portfolio_images?.[0] || '/contractor-team.jpg'}
                      alt={contractor.company_name}
                      width={48}
                      height={48}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {contractor.company_name}
                    </h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">{contractor.rating}</span>
                      </div>
                      <span className="text-sm text-gray-600">
                        ({contractor.review_count})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{contractor.address}</span>
                  </div>
                  <div className="text-sm font-medium text-gray-900">
                    {contractor.price_range}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {contractor.services.slice(0, 2).map((service) => (
                      <span
                        key={service}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/contractor/${contractor.id}`}
                  className="w-full btn-primary text-center text-sm py-2"
                >
                  View Profile
                </Link>
              </div>
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  )
}