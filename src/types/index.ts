// ─── 电机分类 ───────────────────────────────────────────────────
export type RotorType = 'rotary' | 'linear'
export type BrushType = 'brushed' | 'brushless'

export type MotorCategory =
  | 'stepper'       // 步进电机
  | 'bldc'          // 无刷直流电机
  | 'brushed_dc'    // 有刷直流电机
  | 'coreless'      // 空心杯电机
  | 'servo'         // 伺服电机
  | 'linear'        // 线性电机

// ─── 雷达图参数维度 ─────────────────────────────────────────────
export interface RadarDimension {
  key: string
  label: string
  description: string
  unit?: string
  higherIsBetter: boolean // true=分数越高越好, false=越低越好(如噪音)
}

// ─── 电机雷达图评分 (0~10, 已归一化) ────────────────────────────
export interface MotorScores {
  speed: number           // 转速
  torque: number          // 扭矩
  precision: number       // 精度
  efficiency: number      // 效率
  response: number        // 响应速度
  costEffectiveness: number // 性价比
  [key: string]: number   // 支持自定义维度
}

// ─── 外形尺寸 ────────────────────────────────────────────────────
export interface Dimensions {
  diameter?: number   // mm, 圆形电机
  width?: number      // mm, 方形电机
  height?: number     // mm
  length?: number     // mm, 轴向长度
}

// ─── 电机型号 ────────────────────────────────────────────────────
export interface MotorSpec {
  id: string
  name: string
  manufacturer: string
  model: string
  category: MotorCategory

  // 物理特征
  rotorType: RotorType
  brushType: BrushType
  hasGearbox: boolean

  // 电气参数 (硬性条件)
  voltageMin: number      // V
  voltageMax: number      // V
  ratedCurrent: number    // A
  stallCurrent: number    // A

  // 性能参数 (硬性条件)
  noLoadSpeed: number     // RPM
  ratedSpeed: number      // RPM
  ratedTorque: number     // mN·m
  stallTorque: number     // mN·m
  efficiency: number      // %

  // 精度 (步进/伺服特有)
  stepAngle?: number      // °, 步进电机步距角
  encoderResolution?: number  // PPR, 编码器分辨率

  // 物理参数 (硬性条件)
  dimensions: Dimensions
  weight: number          // g

  // 环境参数 (硬性条件)
  temperatureMin: number  // °C
  temperatureMax: number  // °C
  ipRating?: string       // 防护等级, 如 "IP54"

  // 雷达图评分
  scores: MotorScores

  // 描述信息
  description: string
  useCases: string[]
  price?: number          // 参考价格 (CNY)

  // 数据来源
  source: 'preset' | 'user'  // 预置 or 用户录入
}

// ─── 选型条件 ────────────────────────────────────────────────────
export interface HardConstraint {
  key: string
  label: string
  description: string
  type: 'range' | 'min' | 'max' | 'exact' | 'ip'
  unit?: string
  enabled: boolean        // 是否启用此硬性条件
}

export interface SelectionCriteria {
  // 硬性条件
  voltage?: number                    // 需求电压 V
  minTorque?: number                  // 最小扭矩 mN·m
  minSpeed?: number                   // 最小转速 RPM
  maxSpeed?: number                   // 最大转速 RPM
  maxWidth?: number                   // 最大宽度/直径 mm
  maxLength?: number                  // 最大轴向长度 mm
  temperatureMin?: number             // 最低工作温度 °C
  temperatureMax?: number             // 最高工作温度 °C
  ipRating?: string                   // 最低防护等级

  // 软性权重 (0~1)
  weights: {
    speed: number
    torque: number
    precision: number
    efficiency: number
    response: number
    costEffectiveness: number
    [key: string]: number
  }

  // 过滤条件
  categories?: MotorCategory[]
  hasGearbox?: boolean
}

// ─── 选型结果 ────────────────────────────────────────────────────
export interface SelectionResult {
  motor: MotorSpec
  score: number             // 综合评分 0~100
  matchedConstraints: string[]   // 满足的硬性条件
  warnings: string[]        // 临界满足的提示
}
