'use client'

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts'
import { MotorSpec, RadarDimension } from '@/types'
import { RADAR_DIMENSIONS } from '@/data/parameters'

interface Props {
  motors: MotorSpec[]           // 最多支持 3 个电机叠加对比
  dimensions?: RadarDimension[] // 自定义维度，默认用 RADAR_DIMENSIONS
  height?: number
}

const COLORS = ['#0071E3', '#34C759', '#FF9F0A']

export default function MotorRadarChart({
  motors,
  dimensions = RADAR_DIMENSIONS,
  height = 320,
}: Props) {
  const data = dimensions.map((dim) => {
    const entry: Record<string, string | number> = { dimension: dim.label }
    motors.forEach((motor) => {
      entry[motor.id] = motor.scores[dim.key] ?? 0
    })
    return entry
  })

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
        <PolarGrid stroke="rgba(0,0,0,0.08)" />
        <PolarAngleAxis
          dataKey="dimension"
          tick={{ fill: '#6E6E73', fontSize: 12, fontWeight: 500 }}
        />
        <Tooltip
          contentStyle={{
            background: 'rgba(30,30,35,0.92)',
            border: 'none',
            borderRadius: 12,
            color: '#F5F5F7',
            fontSize: 13,
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          }}
          formatter={(value: number | undefined, name: string | undefined) => {
            const motor = motors.find((m) => m.id === name)
            return [`${value ?? 0} / 10`, motor ? motor.name : (name ?? '')]
          }}
        />
        {motors.map((motor, i) => (
          <Radar
            key={motor.id}
            name={motor.id}
            dataKey={motor.id}
            stroke={COLORS[i % COLORS.length]}
            fill={COLORS[i % COLORS.length]}
            fillOpacity={0.15}
            strokeWidth={2}
          />
        ))}
        {motors.length > 1 && (
          <Legend
            formatter={(value) => {
              const motor = motors.find((m) => m.id === value)
              return motor ? motor.name : value
            }}
          />
        )}
      </RadarChart>
    </ResponsiveContainer>
  )
}
