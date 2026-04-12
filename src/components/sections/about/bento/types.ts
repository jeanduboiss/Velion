import type { ReactNode } from "react"

export interface ServiceCardProps {
  icon: ReactNode
  title: string
  description: string
  ctaLabel: string
  projectsLabel: string
  viewProjectsLabel: string
  tags: { icon: ReactNode; label: string; count: string }[]
}

export interface ExpertiseCardProps {
  icon: ReactNode
  title: string
  subtitle: string
  stats: { label: string; value: string }[]
  ctaLabel: string
}

export interface MemberData {
  name: string
  role: string
  socials: { icon: ReactNode; href: string; label: string }[]
  stats: { value: string; suffix: string; label: string; icon: ReactNode }[]
  service1: {
    icon: ReactNode
    title: string
    description: string
    tags: { icon: ReactNode; label: string; count: string }[]
  }
  service2: {
    icon: ReactNode
    title: string
    description: string
    tags: { icon: ReactNode; label: string; count: string }[]
  }
  expertises: {
    icon: ReactNode
    title: string
    subtitle: string
    stats: { label: string; value: string }[]
  }[]
  counter: { label: string; value: string; suffix: string }
  benefits: {
    eyebrow: string
    title: string
    items: { icon: ReactNode; label: string }[]
  }
}
