'use client'

import { useState, useEffect } from 'react'
import { MotorSpec, MotorCategory } from '@/types'
import { PRESET_MOTORS, getUserMotors, saveUserMotor, deleteUserMotor } from '@/data/motors'
import { MOTOR_CATEGORIES } from '@/data/parameters'
import MotorCard from '@/components/MotorCard'
import ViewToggle, { ViewMode } from '@/components/ViewToggle'

const CATEGORY_OPTIONS = MOTOR_CATEGORIES.map((c) => ({ key: c.key as MotorCategory, label: c.label }))

function emptyMotor(): Omit<MotorSpec, 'id' | 'source'> {
  return {
    name: '',
    manufacturer: '',
    model: '',
    category: 'stepper',
    rotorType: 'rotary',
    brushType: 'brushless',
    hasGearbox: false,
    voltageMin: 0,
    voltageMax: 0,
    ratedCurrent: 0,
    stallCurrent: 0,
    noLoadSpeed: 0,
    ratedSpeed: 0,
    ratedTorque: 0,
    stallTorque: 0,
    efficiency: 0,
    dimensions: {},
    weight: 0,
    temperatureMin: -20,
    temperatureMax: 80,
    scores: {
      speed: 5,
      torque: 5,
      precision: 5,
      efficiency: 5,
      response: 5,
      costEffectiveness: 5,
    },
    description: '',
    useCases: [],
  }
}

export default function LibraryPage() {
  const [userMotors, setUserMotors] = useState<MotorSpec[]>([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<Omit<MotorSpec, 'id' | 'source'>>(emptyMotor())
  const [useCaseInput, setUseCaseInput] = useState('')
  const [filterCat, setFilterCat] = useState<string>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  useEffect(() => {
    setUserMotors(getUserMotors())
  }, [])

  function handleDelete(id: string) {
    deleteUserMotor(id)
    setUserMotors(getUserMotors())
  }

  function handleSubmit() {
    if (!form.name || !form.model) return
    const motor: MotorSpec = {
      ...form,
      id: `user-${Date.now()}`,
      source: 'user',
      useCases: useCaseInput
        .split(/[,，]/)
        .map((s) => s.trim())
        .filter(Boolean),
    }
    saveUserMotor(motor)
    setUserMotors(getUserMotors())
    setShowForm(false)
    setForm(emptyMotor())
    setUseCaseInput('')
  }

  function updateForm(key: string, value: unknown) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function updateScore(key: string, value: number) {
    setForm((prev) => ({ ...prev, scores: { ...prev.scores, [key]: value } }))
  }

  function updateDimension(key: string, value: string) {
    const num = parseFloat(value)
    setForm((prev) => ({
      ...prev,
      dimensions: { ...prev.dimensions, [key]: isNaN(num) ? undefined : num },
    }))
  }

  const allMotors = [...PRESET_MOTORS, ...userMotors]
  const filtered =
    filterCat === 'all' ? allMotors : allMotors.filter((m) => m.category === filterCat)

  const SCORE_LABELS: Record<string, string> = {
    speed: '转速', torque: '扭矩', precision: '精度',
    efficiency: '效率', response: '响应速度', costEffectiveness: '性价比',
  }

  const filterBtn = (active: boolean) => ({
    padding: '6px 14px',
    borderRadius: 980,
    fontSize: 13,
    fontWeight: 500,
    border: 'none',
    cursor: 'pointer',
    transition: 'background 0.15s, color 0.15s',
    background: active ? 'var(--blue)' : 'white',
    color: active ? 'white' : 'var(--text-secondary)',
    boxShadow: active ? 'none' : 'var(--shadow-sm)',
  } as const)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* 头部 */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: 4 }}>
            电机库
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-tertiary)' }}>
            共 {allMotors.length} 个型号 · 预置 {PRESET_MOTORS.length} · 自定义 {userMotors.length}
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          style={{
            padding: '10px 20px',
            background: 'var(--blue)',
            color: 'white',
            border: 'none',
            borderRadius: 980,
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'background 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--blue-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--blue)')}
        >
          + 添加电机
        </button>
      </div>

      {/* 分类过滤 + 视图切换 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button onClick={() => setFilterCat('all')} style={filterBtn(filterCat === 'all')}>
            全部 ({allMotors.length})
          </button>
          {CATEGORY_OPTIONS.map((opt) => {
            const count = allMotors.filter((m) => m.category === opt.key).length
            return (
              <button key={opt.key} onClick={() => setFilterCat(opt.key)} style={filterBtn(filterCat === opt.key)}>
                {opt.label} ({count})
              </button>
            )
          })}
        </div>
        <ViewToggle value={viewMode} onChange={setViewMode} />
      </div>

      {/* 电机列表 */}
      {viewMode === 'grid' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {filtered.map((motor) => (
            <MotorCard key={motor.id} motor={motor} viewMode="grid" showDetail onDelete={motor.source === 'user' ? handleDelete : undefined} />
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((motor) => (
            <MotorCard key={motor.id} motor={motor} viewMode="list" showDetail onDelete={motor.source === 'user' ? handleDelete : undefined} />
          ))}
        </div>
      )}

      {/* 添加表单 Modal */}
      {showForm && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          <div
            style={{
              background: 'white',
              borderRadius: 22,
              width: '100%',
              maxWidth: 640,
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            {/* Modal 头部 */}
            <div
              style={{
                position: 'sticky',
                top: 0,
                background: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(10px)',
                borderBottom: '1px solid rgba(0,0,0,0.06)',
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderRadius: '22px 22px 0 0',
              }}
            >
              <span style={{ fontSize: 17, fontWeight: 600, color: 'var(--text-primary)' }}>添加自定义电机</span>
              <button
                onClick={() => setShowForm(false)}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: 'rgba(0,0,0,0.06)',
                  border: 'none',
                  fontSize: 16,
                  cursor: 'pointer',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ×
              </button>
            </div>

            <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* 基本信息 */}
              <section>
                <div className="section-label">基本信息</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <Field label="电机名称 *" type="text" placeholder="NEMA 17 步进" onChange={(v) => updateForm('name', v)} />
                  <Field label="厂商" type="text" placeholder="奥松" onChange={(v) => updateForm('manufacturer', v)} />
                  <Field label="型号 *" type="text" placeholder="17HS4401" onChange={(v) => updateForm('model', v)} />
                  <div>
                    <label style={{ fontSize: 13, color: 'var(--text-tertiary)', display: 'block', marginBottom: 6 }}>电机类别</label>
                    <select
                      className="apple-input"
                      onChange={(e) => updateForm('category', e.target.value)}
                    >
                      {CATEGORY_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.key}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 20, marginTop: 12 }}>
                  {[
                    { label: '带减速箱', onChange: (c: boolean) => updateForm('hasGearbox', c) },
                    { label: '有刷电机', onChange: (c: boolean) => updateForm('brushType', c ? 'brushed' : 'brushless') },
                  ].map(({ label, onChange }) => (
                    <label key={label} style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', fontSize: 14, color: 'var(--text-secondary)' }}>
                      <input type="checkbox" style={{ accentColor: 'var(--blue)', width: 14, height: 14 }} onChange={(e) => onChange(e.target.checked)} />
                      {label}
                    </label>
                  ))}
                </div>
              </section>

              {/* 电气参数 */}
              <section>
                <div className="section-label">电气参数</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <Field label="最低电压 (V)" type="number" onChange={(v) => updateForm('voltageMin', parseFloat(v) || 0)} />
                  <Field label="最高电压 (V)" type="number" onChange={(v) => updateForm('voltageMax', parseFloat(v) || 0)} />
                  <Field label="额定电流 (A)" type="number" onChange={(v) => updateForm('ratedCurrent', parseFloat(v) || 0)} />
                  <Field label="堵转电流 (A)" type="number" onChange={(v) => updateForm('stallCurrent', parseFloat(v) || 0)} />
                </div>
              </section>

              {/* 性能参数 */}
              <section>
                <div className="section-label">性能参数</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <Field label="空载转速 (RPM)" type="number" onChange={(v) => updateForm('noLoadSpeed', parseFloat(v) || 0)} />
                  <Field label="额定转速 (RPM)" type="number" onChange={(v) => updateForm('ratedSpeed', parseFloat(v) || 0)} />
                  <Field label="额定扭矩 (mN·m)" type="number" onChange={(v) => updateForm('ratedTorque', parseFloat(v) || 0)} />
                  <Field label="堵转扭矩 (mN·m)" type="number" onChange={(v) => updateForm('stallTorque', parseFloat(v) || 0)} />
                  <Field label="效率 (%)" type="number" onChange={(v) => updateForm('efficiency', parseFloat(v) || 0)} />
                  <Field label="参考价格 (¥)" type="number" onChange={(v) => updateForm('price', parseFloat(v) || undefined)} />
                </div>
              </section>

              {/* 物理尺寸 */}
              <section>
                <div className="section-label">物理尺寸</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <Field label="外径/宽度 (mm)" type="number" placeholder="圆形填直径" onChange={(v) => updateDimension('diameter', v)} />
                  <Field label="轴向长度 (mm)" type="number" onChange={(v) => updateDimension('length', v)} />
                  <Field label="重量 (g)" type="number" onChange={(v) => updateForm('weight', parseFloat(v) || 0)} />
                  <Field label="工作温度 (°C)" type="text" placeholder="-20~80" onChange={(v) => {
                    const [min, max] = v.split('~').map(Number)
                    if (!isNaN(min)) updateForm('temperatureMin', min)
                    if (!isNaN(max)) updateForm('temperatureMax', max)
                  }} />
                </div>
              </section>

              {/* 特性评分 */}
              <section>
                <div className="section-label">特性评分 (0–10)</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {Object.entries(SCORE_LABELS).map(([key, label]) => (
                    <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: 13, color: 'var(--text-secondary)', width: 60, flexShrink: 0 }}>{label}</span>
                      <input
                        type="range" min={0} max={10} step={1} defaultValue={5}
                        style={{ flex: 1, accentColor: 'var(--blue)' }}
                        onChange={(e) => updateScore(key, parseInt(e.target.value))}
                      />
                      <span style={{ fontSize: 13, color: 'var(--blue)', fontWeight: 500, width: 18, textAlign: 'right' }}>
                        {form.scores[key]}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 描述 */}
              <section>
                <div className="section-label">描述与用途</div>
                <textarea
                  rows={2}
                  placeholder="电机简介..."
                  style={{ width: '100%', marginBottom: 10, resize: 'none' }}
                  className="apple-input"
                  onChange={(e) => updateForm('description', e.target.value)}
                />
                <Field label="典型应用（逗号分隔）" type="text" placeholder="3D打印机, CNC, 机器人" onChange={(v) => setUseCaseInput(v)} />
              </section>
            </div>

            {/* 底部按钮 */}
            <div
              style={{
                position: 'sticky',
                bottom: 0,
                background: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(10px)',
                borderTop: '1px solid rgba(0,0,0,0.06)',
                padding: '14px 24px',
                display: 'flex',
                gap: 10,
                borderRadius: '0 0 22px 22px',
              }}
            >
              <button
                onClick={handleSubmit}
                style={{
                  flex: 1,
                  padding: '11px',
                  background: 'var(--blue)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 10,
                  fontSize: 15,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                保存
              </button>
              <button
                onClick={() => setShowForm(false)}
                style={{
                  flex: 1,
                  padding: '11px',
                  background: 'rgba(0,0,0,0.05)',
                  color: 'var(--text-secondary)',
                  border: 'none',
                  borderRadius: 10,
                  fontSize: 15,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Field({ label, type, placeholder, onChange }: {
  label: string; type: string; placeholder?: string; onChange: (v: string) => void
}) {
  return (
    <div>
      <label style={{ fontSize: 13, color: 'var(--text-tertiary)', display: 'block', marginBottom: 6 }}>{label}</label>
      <input type={type} placeholder={placeholder} className="apple-input" onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}
