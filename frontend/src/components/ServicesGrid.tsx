import React from 'react'
import { Hammer, Zap, Wrench, Snowflake, Home, Palette, TreePine, Bath } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    name: 'General Construction',
    icon: Hammer,
    description: 'Complete construction services from foundation to finish',
    count: 450,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    name: 'Electrical',
    icon: Zap,
    description: 'Professional electrical installation and repair services',
    count: 320,
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    name: 'Plumbing',
    icon: Wrench,
    description: 'Expert plumbing solutions for residential and commercial',
    count: 280,
    color: 'bg-green-100 text-green-600',
  },
  {
    name: 'HVAC',
    icon: Snowflake,
    description: 'Heating, ventilation, and air conditioning services',
    count: 180,
    color: 'bg-cyan-100 text-cyan-600',
  },
  {
    name: 'Roofing',
    icon: Home,
    description: 'Roof installation, repair, and maintenance services',
    count: 220,
    color: 'bg-red-100 text-red-600',
  },
  {
    name: 'Painting',
    icon: Palette,
    description: 'Interior and exterior painting services',
    count: 350,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    name: 'Landscaping',
    icon: TreePine,
    description: 'Professional landscaping and outdoor design',
    count: 150,
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    name: 'Bathroom Remodel',
    icon: Bath,
    description: 'Complete bathroom renovation and remodeling',
    count: 200,
    color: 'bg-indigo-100 text-indigo-600',
  },
]

export function ServicesGrid() {
  return (
    <section className="py-16 bg-white">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Construction Services
          </h2>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            Find skilled professionals for every aspect of your construction project
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.name}
                href={`/search?service=${encodeURIComponent(service.name)}`}
                className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-primary-300 hover:shadow-lg transition-all duration-200"
              >
                <div className="text-center space-y-4">
                  <div className={`w-16 h-16 rounded-full ${service.color} flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {service.count} professionals
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}