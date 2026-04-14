export type ProjectType = "featured" | "regular"

export interface ProjectMetrics {
    value: string
    label: string
}

export interface Project {
    id: string
    title: string
    description: string
    longDescription?: {
        es: string
        en: string
    }
    launchDate?: string
    solution?: {
        es: string
        en: string
    }
    gallery?: string[]
    type: ProjectType
    image: string
    mobileImage?: string
    logo?: string
    video?: string
    bgColor?: string
    year?: string
    technologies: string[]
    metrics?: ProjectMetrics
    link?: string
    category?: string
}

