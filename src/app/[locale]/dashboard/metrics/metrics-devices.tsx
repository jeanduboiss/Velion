'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { Monitor, Smartphone, Tablet } from 'lucide-react'
import { motion } from 'framer-motion'
import type { DeviceBreakdown } from '@/types/metrics'

const DEVICE_COLORS: Record<string, string> = {
  desktop: '#ff7a2e',
  mobile: '#f472b6',
  tablet: '#4ade80',
}

const DEVICE_ICONS: Record<string, React.ReactNode> = {
  desktop: <Monitor className="size-3.5" />,
  mobile: <Smartphone className="size-3.5" />,
  tablet: <Tablet className="size-3.5" />,
}

interface MetricsDevicesProps {
  devices: DeviceBreakdown[]
  labels: { title: string; desktop: string; mobile: string; tablet: string }
  delay?: number
}

export function MetricsDevices({ devices, labels, delay = 0 }: MetricsDevicesProps) {
  if (devices.length === 0) return null

  const deviceLabels: Record<string, string> = {
    desktop: labels.desktop,
    mobile: labels.mobile,
    tablet: labels.tablet,
  }

  const chartData = devices.map((d) => ({
    name: deviceLabels[d.device] ?? d.device,
    value: d.percentage,
    sessions: d.sessions,
    device: d.device,
  }))

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className="relative bg-[#141414] border border-white/[0.05] rounded-2xl p-5 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] h-full overflow-hidden"
    >
      <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none" />
      <h3 className="text-[10px] font-semibold text-white/30 tracking-[0.15em] uppercase mb-1">
        {labels.title}
      </h3>

      <div className="h-[170px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={76}
              dataKey="value"
              strokeWidth={0}
              paddingAngle={3}
              animationBegin={200}
              animationDuration={900}
            >
              {chartData.map((entry) => (
                <Cell key={entry.device} fill={DEVICE_COLORS[entry.device] ?? '#555'} />
              ))}
            </Pie>
            <Tooltip
              content={({ payload }) => {
                if (!payload?.length) return null
                const d = payload[0]?.payload as (typeof chartData)[0]
                return (
                  <div className="bg-[#1a1a1a] border border-white/[0.08] rounded-xl px-3 py-2 shadow-xl text-left">
                    <p className="text-[11px] text-white/40 mb-0.5">{d.name}</p>
                    <p className="text-[15px] text-white font-bold">{d.value}%</p>
                    <p className="text-[11px] text-white/30">{d.sessions.toLocaleString()} ses.</p>
                  </div>
                )
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-2.5 mt-1">
        {devices.map((d) => (
          <div key={d.device} className="flex items-center gap-2.5">
            <div
              className="flex items-center justify-center size-6 rounded-lg shrink-0"
              style={{ backgroundColor: `${DEVICE_COLORS[d.device]}18` }}
            >
              <span style={{ color: DEVICE_COLORS[d.device] }}>
                {DEVICE_ICONS[d.device]}
              </span>
            </div>
            <span className="text-[12px] text-white/50 flex-1">
              {deviceLabels[d.device] ?? d.device}
            </span>
            <span
              className="text-[16px] font-bold tabular-nums leading-none"
              style={{ color: DEVICE_COLORS[d.device] }}
            >
              {d.percentage}%
            </span>
            <span className="text-[11px] text-white/25 tabular-nums w-14 text-right">
              {d.sessions.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
