import React from 'react'
import Link from 'next/link'
import { ArrowRight, UserPlus, Briefcase } from 'lucide-react'

export function CtaSection() {
  return (
    <section className="py-16 bg-secondary-900 text-white">
      <div className="container-max section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-secondary-300 mb-12 max-w-2xl mx-auto">
            Join thousands of homeowners who have found trusted contractors through our platform. 
            Get started today and transform your vision into reality.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Homeowner CTA */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <UserPlus className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Find Contractors</h3>
              <p className="text-secondary-300 mb-6">
                Post your project and receive quotes from verified contractors in your area.
              </p>
              <Link
                href="/register?role=homeowner"
                className="btn-primary inline-flex items-center justify-center space-x-2 w-full"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Professional CTA */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Join as Professional</h3>
              <p className="text-secondary-300 mb-6">
                Expand your business and connect with homeowners looking for your services.
              </p>
              <Link
                href="/register?role=contractor"
                className="btn-accent inline-flex items-center justify-center space-x-2 w-full"
              >
                <span>Join Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}