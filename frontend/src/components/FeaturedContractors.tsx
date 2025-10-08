'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Star, MapPin, Briefcase } from 'lucide-react'
import { generateRatingStars } from '@/lib/utils'

const featuredContractors = [
  {
    id: '1',
    company_name: 'Elite Construction Co.',
    services: ['General Construction', 'Kitchen Remodel', 'Bathroom Remodel'],
    rating: 4.9,
    review_count: 127,
    location: 'Downtown District',
    price_range: '$50-100/hr',
    image: '/contractor-team.jpg',
  },
  {
    id: '2',
    company_name: 'Pro Electric Solutions',
    services: ['Electrical', 'Smart Home', 'Generator Installation'],
    rating: 4.8,
    review_count: 89,
    location: 'Westside',
    price_range: '$75-125/hr',
    image: '/skilled-worker.jpg',
  },
  {
    id: '3',
    company_name: 'Master Plumbing Services',
    services: ['Plumbing', 'Water Heater', 'Drain Cleaning'],
    rating: 4.9,
    review_count: 156,
    location: 'Eastside',
    price_range: '$60-95/hr',
    image: '/consultation.jpg',
  },
]

export function FeaturedContractors() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Featured Contractors
          </h2>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            Connect with top-rated construction professionals in your area
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredContractors.map((contractor) => (
            <div key={contractor.id} className="card-hover">
              <div className="relative h-48">
                <Image
                  src={contractor.image}
                  alt={contractor.company_name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 text-sm font-semibold text-gray-900">
                  {contractor.price_range}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {contractor.company_name}
                </h3>

                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400">{generateRatingStars(contractor.rating)}</span>
                    <span className="text-sm font-medium text-gray-900">{contractor.rating}</span>
                  </div>
                  <span className="text-sm text-gray-600">({contractor.review_count} reviews)</span>
                </div>

                <div className="flex items-center space-x-2 mb-4 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{contractor.location}</span>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {contractor.services.slice(0, 2).map((service) => (
                      <span
                        key={service}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                      >
                        <Briefcase className="w-3 h-3 mr-1" />
                        {service}
                      </span>
                    ))}
                    {contractor.services.length > 2 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                        +{contractor.services.length - 2} more
                      </span>
                    )}
                  </div>
                </div>

                <Link
                  href={`/contractor/${contractor.id}`}
                  className="w-full btn-primary text-center"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/search" className="btn-secondary inline-flex items-center">
            View All Contractors
          </Link>
        </div>
      </div>
    </section>
  )
}