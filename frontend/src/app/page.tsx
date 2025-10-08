import React from 'react'
import { HeroSection } from '@/components/HeroSection'
import { SearchSection } from '@/components/SearchSection'
import { FeaturedContractors } from '@/components/FeaturedContractors'
import { ServicesGrid } from '@/components/ServicesGrid'
import { StatsSection } from '@/components/StatsSection'
import { CtaSection } from '@/components/CtaSection'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <SearchSection />
      <FeaturedContractors />
      <ServicesGrid />
      <StatsSection />
      <CtaSection />
    </div>
  )
}