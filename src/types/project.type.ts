export type ProjectType = "featured" | "regular"

export interface ProjectMetrics {
    value: string
    label: string
}

export interface Project {
    id: string
    title: string
    description: string
    type: ProjectType
    image: string
    video?: string
    technologies: string[]
    metrics?: ProjectMetrics
    link?: string
    category?: string
}
