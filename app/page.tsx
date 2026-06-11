import { Hero } from '@/components/home/hero'
import { WhatIsWakeboard } from '@/components/home/what-is-wakeboard'
import { TechniquesPreview } from '@/components/home/techniques-preview'
import { HistoryPreview } from '@/components/home/history-preview'
import { EquipmentPreview } from '@/components/home/equipment-preview'
import { SafetySection } from '@/components/home/safety-section'
import { FactsSection } from '@/components/home/facts-section'
import { TrainingSection } from '@/components/home/training-section'
import { BeginnerSection } from '@/components/home/beginner-section'
import { LakeSection } from '@/components/home/lake-section'
import { BlogPreview } from '@/components/home/blog-preview'

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatIsWakeboard />
      <TechniquesPreview />
      <HistoryPreview />
      <EquipmentPreview />
      <SafetySection />
      <FactsSection />
      <TrainingSection />
      <BeginnerSection />
      <LakeSection />
      <BlogPreview />
    </>
  )
}
