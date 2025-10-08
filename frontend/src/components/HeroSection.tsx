import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Search, ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="hero-bg relative overflow-hidden">
      <div className="container-max section-padding py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Find Trusted
                <span className="text-gradient block">Contractors</span>
                <span className="text-secondary-700">& Skilled Workers</span>
              </h1>
              <p className="text-xl text-secondary-600 leading-relaxed max-w-lg">
                Connect with verified construction professionals for your home improvement projects. 
                From general contractors to specialized trades, find the right expertise for your needs.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/search" className="btn-primary inline-flex items-center justify-center space-x-2">
                <Search className="w-5 h-5" />
                <span>Find Contractors</span>
              </Link>
              <Link href="/register" className="btn-outline inline-flex items-center justify-center space-x-2">
                <span>Join as Professional</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">2,500+</div>
                <div className="text-sm text-secondary-600">Verified Contractors</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">10,000+</div>
                <div className="text-sm text-secondary-600">Completed Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">98%</div>
                <div className="text-sm text-secondary-600">Satisfaction Rate</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/hero-construction.jpg"
                alt="Professional construction work"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 animate-bounce-in">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-primary-600 rounded-full" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Project Completed</div>
                  <div className="text-sm text-secondary-600">Kitchen Renovation</div>
                </div>
              </div>
            </div>

            {/* Rating Badge */}
            <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-xl p-4 animate-bounce-in">
              <div className="flex items-center space-x-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <span className="font-semibold text-gray-900">4.9</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}