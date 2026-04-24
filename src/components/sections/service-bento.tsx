"use client"

import { memo } from "react"
import type { LucideIcon } from "lucide-react"
import { InteractiveTerminal, type TerminalTab } from "@/components/ui/interactive-terminal"
import {
    MetricsVisual,
    PhoneVisual,
    WorkflowVisual,
    BrandVisual,
} from "@/components/ui/service-visuals"

export interface ServiceFeature {
    title: string
    description: string
}

interface ServiceBentoProps {
    index: number
    title: string
    description: string
    Icon: LucideIcon
    features: ServiceFeature[]
    isActive?: boolean
}

const STATS = [
    { value: "< 1s", label: "Tiempo de carga" },
    { value: "99.9 %", label: "Disponibilidad" },
    { value: "60 fps", label: "Rendimiento nativo" },
    { value: "10×", label: "Mas rapido que manual" },
    { value: "+340 %", label: "Aumento de conversion" },
]

const CHIPS = [
    ["Aplicaciones web", "Paneles", "Conexiones", "Marketplaces"],
    ["Suscripciones", "Cobros", "Accesos", "Administracion"],
    ["iPhone", "Android", "Notificaciones", "Sin internet"],
    ["Tareas automaticas", "Integraciones", "Extraccion", "Reportes"],
    ["Identidad", "Buscadores", "Landing pages", "Email"],
]

const TERMINAL_TABS: TerminalTab[][] = [
    [
        {
            name: "page.tsx",
            code: `export default async function Page() {
  const data = await fetchWithCache(
    '/api/services',
    { next: { revalidate: 3600 } }
  )
  return <ServiceGrid items={data} />
}`,
        },
        {
            name: "api/route.ts",
            code: `export async function GET() {
  const services = await db.service.findMany({
    where: { published: true },
    orderBy: { order: 'asc' },
  })
  return Response.json(services)
}`,
        },
    ],
    [
        {
            name: "checkout.ts",
            code: `const session = await stripe.checkout
  .sessions.create({
    mode: 'subscription',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: \`\${origin}/welcome\`,
    cancel_url:  \`\${origin}/pricing\`,
  })`,
        },
        {
            name: "webhooks.ts",
            code: `export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature')!
  const event = stripe.webhooks.constructEvent(
    await req.text(), sig, process.env.STRIPE_WH!
  )
  await handle(event)
  return new Response('ok')
}`,
        },
    ],
    [
        {
            name: "ContentView.swift",
            code: `struct ContentView: View {
  @StateObject var vm = HomeViewModel()
  var body: some View {
    NavigationStack {
      ServiceList(items: vm.services)
        .task { await vm.load() }
    }
  }
}`,
        },
        {
            name: "MainViewModel.kt",
            code: `class MainViewModel : ViewModel() {
  private val _state = MutableStateFlow(UiState())
  val state: StateFlow<UiState> = _state

  init { viewModelScope.launch { load() } }
  suspend fun load() = repo.fetchServices()
}`,
        },
    ],
    [
        {
            name: "workflow.json",
            code: `{
  "nodes": [
    { "type": "webhook",   "path": "/trigger" },
    { "type": "transform", "fn":   "normalise" },
    { "type": "http",      "url":  "{{$env.CRM_URL}}" },
    { "type": "slack",     "channel": "#alerts" }
  ]
}`,
        },
        {
            name: "trigger.ts",
            code: `export const onLeadCreated = defineTrigger({
  event: 'lead.created',
  async run({ payload }) {
    await enrich(payload)
    await syncToCRM(payload)
    await notifySlack('#sales', payload)
  },
})`,
        },
    ],
    [
        {
            name: "schema.ts",
            code: `export const metadata: Metadata = {
  title: brand.name,
  openGraph: {
    images: [{ url: '/og', width: 1200 }],
  },
  other: {
    'schema:type': 'Organization',
    'schema:name': brand.name,
  },
}`,
        },
        {
            name: "og.tsx",
            code: `export default function OG() {
  return new ImageResponse(
    (<div style={{ display: 'flex' }}>
      <h1>{brand.name}</h1>
    </div>),
    { width: 1200, height: 630 }
  )
}`,
        },
    ],
]

export const ServiceBento = memo(function ServiceBento({
    index,
    title,
    description,
    Icon,
    features,
    isActive = true,
}: ServiceBentoProps) {
    const num = String(index + 1).padStart(2, "0")
    const stat = STATS[index]
    const chips = CHIPS[index] ?? []
    const terminalTabs = TERMINAL_TABS[index] ?? [
        { name: "index.ts", code: "" },
    ]

    const [, f1, f2, f3] = features

    return (
        <div className="grid h-full gap-3 sm:gap-4 lg:grid-cols-3 lg:grid-rows-2">
            {/* bigLeft — row-span-2 */}
            <div className="relative lg:row-span-2">
                <div className="absolute inset-px rounded-2xl bg-white/[0.03] backdrop-blur-2xl lg:rounded-l-[2rem]" />
                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1rem+1px)] lg:rounded-l-[calc(2rem+1px)]">
                    <div className="flex-1 px-8 pt-10 pb-6 sm:px-10 sm:pt-12">
                        <span className="block font-mono text-[11px] tracking-[0.35em] uppercase text-[#ff5500]/70 mb-6">
                            {num}
                        </span>
                        <h3 className="font-title text-[clamp(2rem,4vw,3.25rem)] leading-[0.92] tracking-[-0.04em] text-white mb-4">
                            {title}
                        </h3>
                        <p className="font-sans text-sm leading-[1.65] text-white/50 max-w-[340px]">
                            {description}
                        </p>
                    </div>
                    <div className="relative flex items-end justify-end px-8 pb-8 sm:px-10 sm:pb-10 min-h-[160px]">
                        <div className="absolute inset-0 bg-gradient-to-t from-[#ff5500]/[0.04] to-transparent rounded-b-[calc(1rem+1px)] lg:rounded-bl-[calc(2rem+1px)]" />
                        <Icon
                            className="relative w-28 h-28 text-white/[0.07]"
                            strokeWidth={0.75}
                        />
                    </div>
                </div>
                <div className="pointer-events-none absolute inset-px rounded-2xl outline outline-white/[0.06] lg:rounded-l-[2rem]" />
            </div>

            {/* midTop */}
            <div className="relative max-lg:row-start-1">
                <div className="absolute inset-px rounded-2xl bg-white/[0.03] backdrop-blur-2xl max-lg:rounded-t-[2rem]" />
                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1rem+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
                    <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                        <p className="font-title text-lg tracking-[-0.03em] text-white">
                            {f1?.title ?? "Performance"}
                        </p>
                        <p className="mt-2 text-sm leading-[1.6] text-white/45 max-w-[320px]">
                            {f1?.description}
                        </p>
                    </div>
                    <div className="flex flex-1 items-center px-8 pb-8 sm:px-10 sm:pb-10 max-lg:pt-6 lg:pb-4">
                        <div>
                            <span className="block font-title text-[clamp(2.5rem,6vw,4rem)] leading-none tracking-[-0.04em] bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                                {stat?.value}
                            </span>
                            <span className="block font-mono text-[11px] tracking-[0.25em] uppercase text-white/35 mt-2">
                                {stat?.label}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="pointer-events-none absolute inset-px rounded-2xl outline outline-white/[0.06] max-lg:rounded-t-[2rem]" />
            </div>

            {/* midBot */}
            <div className="relative max-lg:row-start-3 lg:col-start-2 lg:row-start-2">
                <div className="absolute inset-px rounded-2xl bg-white/[0.03] backdrop-blur-2xl" />
                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1rem+1px)]">
                    <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                        <p className="font-title text-lg tracking-[-0.03em] text-white">
                            {f2?.title ?? "Stack"}
                        </p>
                        <p className="mt-2 text-sm leading-[1.6] text-white/45">
                            {f2?.description}
                        </p>
                    </div>
                    <div className="flex flex-1 items-end px-8 pb-8 sm:px-10 sm:pb-10 max-lg:py-6 lg:pb-6">
                        <div className="flex flex-wrap gap-2">
                            {chips.map((chip) => (
                                <span
                                    key={chip}
                                    className="inline-flex items-center px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] font-mono text-[11px] tracking-wide text-white/60"
                                >
                                    {chip}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="pointer-events-none absolute inset-px rounded-2xl outline outline-white/[0.06]" />
            </div>

            {/* bigRight — row-span-2 */}
            <div className="relative lg:row-span-2">
                <div className="absolute inset-px rounded-2xl bg-white/[0.03] backdrop-blur-2xl max-lg:rounded-b-[2rem] lg:rounded-r-[2rem]" />
                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1rem+1px)] max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-r-[calc(2rem+1px)]">
                    <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                        <p className="font-title text-lg tracking-[-0.03em] text-white">
                            {f3?.title ?? "Code"}
                        </p>
                        <p className="mt-2 text-sm leading-[1.6] text-white/45 max-w-[300px]">
                            {f3?.description}
                        </p>
                    </div>
                    <div className="relative flex-1 min-h-[200px]">
                        {index === 0 && <InteractiveTerminal tabs={terminalTabs} isActive={isActive} />}
                        {index === 1 && <MetricsVisual />}
                        {index === 2 && <PhoneVisual />}
                        {index === 3 && <WorkflowVisual />}
                        {index === 4 && <BrandVisual />}
                    </div>
                </div>
                <div className="pointer-events-none absolute inset-px rounded-2xl outline outline-white/[0.06] max-lg:rounded-b-[2rem] lg:rounded-r-[2rem]" />
            </div>
        </div>
    )
})
