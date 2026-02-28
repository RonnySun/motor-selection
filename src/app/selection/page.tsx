'use client'

import { useState } from 'react'
import { SelectionCriteria, SelectionResult, MotorCategory } from '@/types'
import { getAllMotors } from '@/data/motors'
import { HARD_CONSTRAINTS, MOTOR_CATEGORIES } from '@/data/parameters'
import { selectMotors, DEFAULT_WEIGHTS } from '@/lib/matching'
import MotorCard from '@/components/MotorCard'
import MotorRadarChart from '@/components/MotorRadarChart'

const CATEGORY_OPTIONS = MOTOR_CATEGORIES.map((c) => ({ key: c.key as MotorCategory, label: c.label }))

export default function SelectionPage() {
  const [criteria, setCriteria] = useState<SelectionCriteria>({
    weights: { ...DEFAULT_WEIGHTS },
  })
  const [enabledConstraints, setEnabledConstraints] = useState<Record<string, boolean>>({
    voltage: true,
    minTorque: true,
    minSpeed: true,
  })
  const [results, setResults] = useState<SelectionResult[] | null>(null)
  const [compareIds, setCompareIds] = useState<string[]>([])

  function updateField(key: string, value: string) {
    const num = parseFloat(value)
    setCriteria((prev) => ({
      ...prev,
      [key]: isNaN(num) ? undefined : num,
    }))
  }

  function toggleConstraint(key: string) {
    setEnabledConstraints((prev) => ({ ...prev, [key]: !prev[key] }))
    setCriteria((prev) => {
      const next = { ...prev }
      if (enabledConstraints[key]) {
        delete (next as Record<string, unknown>)[key]
      }
      return next
    })
  }

  function updateWeight(key: string, value: number) {
    setCriteria((prev) => ({
      ...prev,
      weights: { ...prev.weights, [key]: value },
    }))
  }

  function handleSearch() {
    const motors = getAllMotors()
    const filteredCriteria: SelectionCriteria = {
      weights: criteria.weights,
    }
    if (enabledConstraints.voltage && criteria.voltage) filteredCriteria.voltage = criteria.voltage
    if (enabledConstraints.minTorque && criteria.minTorque) filteredCriteria.minTorque = criteria.minTorque
    if (enabledConstraints.minSpeed && criteria.minSpeed) filteredCriteria.minSpeed = criteria.minSpeed
    if (enabledConstraints.maxSpeed && criteria.maxSpeed) filteredCriteria.maxSpeed = criteria.maxSpeed
    if (enabledConstraints.maxWidth && criteria.maxWidth) filteredCriteria.maxWidth = criteria.maxWidth
    if (enabledConstraints.maxLength && criteria.maxLength) filteredCriteria.maxLength = criteria.maxLength
    if (enabledConstraints.temperatureMin && criteria.temperatureMin !== undefined) filteredCriteria.temperatureMin = criteria.temperatureMin
    if (enabledConstraints.temperatureMax && criteria.temperatureMax !== undefined) filteredCriteria.temperatureMax = criteria.temperatureMax
    if (criteria.categories && criteria.categories.length > 0) filteredCriteria.categories = criteria.categories

    setResults(selectMotors(motors, filteredCriteria))
    setCompareIds([])
  }

  function toggleCompare(id: string) {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 3
        ? [...prev, id]
        : prev
    )
  }

  const compareMotors = results?.filter((r) => compareIds.includes(r.motor.id)).map((r) => r.motor) ?? []

  const WEIGHT_LABELS: Record<string, string> = {
    speed: '转速',
    torque: '扭矩',
    precision: '精度',
    efficiency: '效率',
    response: '响应速度',
    costEffectiveness: '性价比',
  }

  const panel = {
    background: 'white',
    borderRadius: 'var(--radius)',
    boxShadow: 'var(--shadow-sm)',
    padding: '20px',
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: 6 }}>
          选型工具
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)' }}>填写项目需求，自动推荐最匹配的电机型号</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 20, alignItems: 'start' }}>
        {/* 左侧条件面板 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* 硬性条件 */}
          <div style={panel}>
            <div className="section-label">硬性筛选条件</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {HARD_CONSTRAINTS.map((constraint) => {
                const enabled = enabledConstraints[constraint.key] ?? false
                return (
                  <div key={constraint.key}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginBottom: enabled ? 8 : 0 }}>
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={() => toggleConstraint(constraint.key)}
                        style={{ accentColor: 'var(--blue)', width: 14, height: 14, cursor: 'pointer' }}
                      />
                      <span style={{ fontSize: 14, color: 'var(--text-primary)', fontWeight: 500 }}>
                        {constraint.label}
                      </span>
                      {constraint.unit && (
                        <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{constraint.unit}</span>
                      )}
                    </label>
                    {enabled && constraint.type !== 'ip' && (
                      <input
                        type="number"
                        placeholder={`输入数值`}
                        className="apple-input"
                        onChange={(e) => updateField(constraint.key, e.target.value)}
                      />
                    )}
                    {enabled && constraint.type === 'ip' && (
                      <input
                        type="text"
                        placeholder="如 IP54"
                        className="apple-input"
                        onChange={(e) => setCriteria((prev) => ({ ...prev, ipRating: e.target.value }))}
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* 类型过滤 */}
          <div style={panel}>
            <div className="section-label">限定类型</div>
            <p style={{ fontSize: 12, color: 'var(--text-tertiary)', marginBottom: 10 }}>不选则搜索全部</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {CATEGORY_OPTIONS.map((opt) => (
                <label key={opt.key} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    style={{ accentColor: 'var(--blue)', width: 14, height: 14, cursor: 'pointer' }}
                    checked={criteria.categories?.includes(opt.key) ?? false}
                    onChange={(e) => {
                      setCriteria((prev) => {
                        const cats = prev.categories ?? []
                        return {
                          ...prev,
                          categories: e.target.checked ? [...cats, opt.key] : cats.filter((c) => c !== opt.key),
                        }
                      })
                    }}
                  />
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 软性权重 */}
          <div style={panel}>
            <div className="section-label">偏好权重</div>
            <p style={{ fontSize: 12, color: 'var(--text-tertiary)', marginBottom: 14 }}>调整各参数在综合评分中的比重</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {Object.entries(DEFAULT_WEIGHTS).map(([key]) => (
                <div key={key}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{WEIGHT_LABELS[key] ?? key}</span>
                    <span style={{ fontSize: 13, color: 'var(--blue)', fontWeight: 500 }}>
                      {((criteria.weights[key] ?? 0.5) * 2).toFixed(1)}×
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={criteria.weights[key] ?? 0.5}
                    onChange={(e) => updateWeight(key, parseFloat(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--blue)' }}
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleSearch}
            style={{
              width: '100%',
              padding: '13px',
              background: 'var(--blue)',
              color: 'white',
              border: 'none',
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background 0.15s',
              letterSpacing: '-0.01em',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--blue-hover)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--blue)')}
          >
            开始匹配
          </button>
        </div>

        {/* 右侧结果 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* 对比雷达图 */}
          {compareMotors.length > 0 && (
            <div style={panel}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>对比雷达图</div>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>已选 {compareMotors.length}/3 个型号</div>
                </div>
                <button
                  onClick={() => setCompareIds([])}
                  style={{ fontSize: 13, color: 'var(--text-tertiary)', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  清除
                </button>
              </div>
              <MotorRadarChart motors={compareMotors} height={280} />
            </div>
          )}

          {results === null ? (
            <div style={{ ...panel, padding: 56, textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 14 }}>◎</div>
              <p style={{ fontSize: 15, color: 'var(--text-tertiary)' }}>设置筛选条件后点击「开始匹配」</p>
            </div>
          ) : results.length === 0 ? (
            <div style={{ ...panel, padding: 56, textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 14 }}>−</div>
              <p style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 6 }}>没有找到匹配的电机</p>
              <p style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>请放宽筛选条件或在电机库中添加更多型号</p>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                  找到{' '}
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{results.length}</span>{' '}
                  个匹配型号
                  {compareIds.length > 0 && (
                    <span style={{ color: 'var(--blue)', marginLeft: 8 }}>· 已选 {compareIds.length} 个对比</span>
                  )}
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {results.map((result, idx) => (
                  <div
                    key={result.motor.id}
                    style={{ position: 'relative' }}
                    onClick={() => toggleCompare(result.motor.id)}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: -8,
                        left: -8,
                        zIndex: 10,
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: idx === 0 ? 'var(--blue)' : 'rgba(0,0,0,0.2)',
                        color: 'white',
                        fontSize: 11,
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {idx + 1}
                    </div>
                    <div
                      style={{
                        borderRadius: 'var(--radius)',
                        outline: compareIds.includes(result.motor.id) ? '2px solid var(--blue)' : '2px solid transparent',
                        cursor: 'pointer',
                        transition: 'outline 0.15s',
                      }}
                    >
                      <MotorCard motor={result.motor} score={result.score} warnings={result.warnings} showDetail />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
