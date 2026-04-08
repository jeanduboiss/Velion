export type MetricsPeriod = '7d' | '30d' | '90d'

export interface TrafficKPI {
  pageviews: number
  sessions: number
  uniqueUsers: number
  bounceRate: number
  avgTimeOnPage: number
}

export interface TimeSeriesPoint {
  date: string
  pageviews: number
  sessions: number
  uniqueUsers: number
}

export interface BehaviorMetrics {
  avgScrollDepth: number
  rageClicks: number
  deadClicks: number
  excessiveScrolls: number
}

export interface TopPage {
  pagePath: string
  pageviews: number
  avgTimeOnPage: number
  bounceRate: number
}

export interface DeviceBreakdown {
  device: 'desktop' | 'mobile' | 'tablet'
  sessions: number
  percentage: number
}

export interface ClarityEvent {
  eventName: string
  count: number
  uniqueUsers: number
}

export interface MetricsFunnelStep {
  pagePath: string
  pageviews: number
  dropoffRate: number
}

export interface ClarityDashboardData {
  kpis: TrafficKPI
  kpisDelta: Partial<TrafficKPI>
  timeSeries: TimeSeriesPoint[]
  behavior: BehaviorMetrics
  behaviorDelta: Partial<BehaviorMetrics>
  topPages: TopPage[]
  devices: DeviceBreakdown[]
  events: ClarityEvent[]
  pageFunnel: MetricsFunnelStep[]
}

export interface ProjectForMetrics {
  id: string
  project_name: string
  project_slug: string
  logo_url: string | null
  clarity_project_id: string
}
