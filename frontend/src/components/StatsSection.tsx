import React from 'react'
import { Users, Briefcase, Home, Star } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: '25,000+',
    label: 'Registered Users',
    description: 'Homeowners and professionals',
  },
  {
    icon: Briefcase,
    value: '2,500+',
    label: 'Verified Contractors',
    description: 'Background checked professionals',
  },
  {
    icon: Home,
    value: '10,000+',
    label: 'Projects Completed',
    description: 'Successful home improvements',
  },
  {
    icon: Star,
    value: '4.8/5',
    label: 'Average Rating',
    description: 'Customer satisfaction score',
  },
]

export function StatsSection() {
  return (
    <section className="py-16 bg-primary-50">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            Join our growing community of satisfied customers and skilled professionals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="text-center">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-lg font-semibold text-gray-900 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-secondary-600">
                  {stat.description}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}