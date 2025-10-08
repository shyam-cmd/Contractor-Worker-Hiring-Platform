import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Star, Briefcase, Phone, Mail } from 'lucide-react'
import { ContractorProfile } from '@/types'
import { generateRatingStars, formatCurrency } from '@/lib/utils'

interface ContractorCardProps {
  contractor: ContractorProfile
}

export function ContractorCard({ contractor }: ContractorCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="md:flex">
        {/* Image Section */}
        <div className="md:w-48 md:flex-shrink-0">
          <div className="relative h-48 md:h-full">
            <Image
              src={contractor.portfolio_images?.[0] || '/contractor-team.jpg'}
              alt={contractor.company_name}
              fill
              className="object-cover"
            />
            {contractor.verified && (
              <div className="absolute top-4 left-4 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                Verified
              </div>
            )}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 flex-1">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {contractor.company_name}
              </h3>
              
              <div className="flex items-center space-x-4 mb-3">
                <div className="flex items-center space-x-1">
                  <span className="text-yellow-400">
                    {generateRatingStars(contractor.rating)}
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {contractor.rating}
                  </span>
                </div>
                <span className="text-sm text-gray-600">
                  ({contractor.review_count} reviews)
                </span>
              </div>

              <div className="flex items-center space-x-4 mb-3">
                <div className="flex items-center space-x-1 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{contractor.address}</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{contractor.phone}</span>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {contractor.description}
              </p>

              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {contractor.services.slice(0, 3).map((service) => (
                    <span
                      key={service}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                    >
                      <Briefcase className="w-3 h-3 mr-1" />
                      {service}
                    </span>
                  ))}
                  {contractor.services.length > 3 && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                      +{contractor.services.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="ml-4 text-right">
              <div className="text-lg font-semibold text-gray-900 mb-1">
                {contractor.price_range}
              </div>
              <div className="text-sm text-gray-600">per hour</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">Response time: &lt; 1 hour</span>
            </div>
            
            <Link
              href={`/contractor/${contractor.id}`}
              className="btn-primary"
            >
              View Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}