import { MotorSpec, SelectionCriteria, SelectionResult } from '@/types'

// ─── IP 等级解析 (IPxx → 数字用于比较) ──────────────────────────
function parseIP(ip: string): number {
  const match = ip.match(/IP(\d+)/i)
  return match ? parseInt(match[1]) : 0
}

// ─── 硬性条件过滤 ────────────────────────────────────────────────
function passesHardConstraints(
  motor: MotorSpec,
  criteria: SelectionCriteria
): { pass: boolean; matched: string[]; warnings: string[] } {
  const matched: string[] = []
  const warnings: string[] = []

  // 1. 电压
  if (criteria.voltage !== undefined) {
    if (
      criteria.voltage < motor.voltageMin ||
      criteria.voltage > motor.voltageMax
    ) {
      return { pass: false, matched, warnings }
    }
    matched.push('电压匹配')
    // 临界提示（在额定电压的 10% 边界内）
    const margin = (motor.voltageMax - motor.voltageMin) * 0.1
    if (
      criteria.voltage <= motor.voltageMin + margin ||
      criteria.voltage >= motor.voltageMax - margin
    ) {
      warnings.push('电压接近边界，建议留余量')
    }
  }

  // 2. 最小扭矩（需求扭矩 ≤ 堵转扭矩）
  if (criteria.minTorque !== undefined) {
    if (motor.stallTorque < criteria.minTorque) {
      return { pass: false, matched, warnings }
    }
    matched.push('扭矩满足')
    if (motor.stallTorque < criteria.minTorque * 1.2) {
      warnings.push('扭矩裕量小于 20%，建议选更大扭矩型号')
    }
  }

  // 3. 最低转速（需求最低转速 ≤ 额定转速）
  if (criteria.minSpeed !== undefined) {
    if (motor.ratedSpeed < criteria.minSpeed) {
      return { pass: false, matched, warnings }
    }
    matched.push('转速满足')
  }

  // 4. 最高转速（需求最高转速 ≤ 空载转速）
  if (criteria.maxSpeed !== undefined) {
    if (motor.noLoadSpeed < criteria.maxSpeed) {
      return { pass: false, matched, warnings }
    }
    matched.push('最高转速满足')
    if (motor.noLoadSpeed < criteria.maxSpeed * 1.1) {
      warnings.push('转速接近空载上限，建议降额使用')
    }
  }

  // 5. 外形尺寸（宽/直径）
  if (criteria.maxWidth !== undefined) {
    const motorWidth = motor.dimensions.diameter ?? motor.dimensions.width
    if (motorWidth !== undefined && motorWidth > criteria.maxWidth) {
      return { pass: false, matched, warnings }
    }
    matched.push('外形尺寸匹配')
  }

  // 6. 轴向长度
  if (criteria.maxLength !== undefined) {
    const motorLength = motor.dimensions.length
    if (motorLength !== undefined && motorLength > criteria.maxLength) {
      return { pass: false, matched, warnings }
    }
    if (criteria.maxWidth !== undefined) {
      // 已在上面添加过了
    } else {
      matched.push('轴向长度匹配')
    }
  }

  // 7. 工作温度（最低）
  if (criteria.temperatureMin !== undefined) {
    if (motor.temperatureMin > criteria.temperatureMin) {
      return { pass: false, matched, warnings }
    }
    matched.push('低温工作范围满足')
  }

  // 8. 工作温度（最高）
  if (criteria.temperatureMax !== undefined) {
    if (motor.temperatureMax < criteria.temperatureMax) {
      return { pass: false, matched, warnings }
    }
    matched.push('高温工作范围满足')
  }

  // 9. IP 防护等级
  if (criteria.ipRating !== undefined) {
    const required = parseIP(criteria.ipRating)
    const actual = motor.ipRating ? parseIP(motor.ipRating) : 0
    if (actual < required) {
      return { pass: false, matched, warnings }
    }
    matched.push('防护等级满足')
  }

  // 10. 电机类别过滤
  if (criteria.categories && criteria.categories.length > 0) {
    if (!criteria.categories.includes(motor.category)) {
      return { pass: false, matched, warnings }
    }
  }

  // 11. 是否带减速箱
  if (criteria.hasGearbox !== undefined) {
    if (motor.hasGearbox !== criteria.hasGearbox) {
      return { pass: false, matched, warnings }
    }
  }

  return { pass: true, matched, warnings }
}

// ─── 软性加权评分 ─────────────────────────────────────────────────
function calcSoftScore(motor: MotorSpec, weights: SelectionCriteria['weights']): number {
  let totalWeight = 0
  let weightedScore = 0

  for (const [key, weight] of Object.entries(weights)) {
    if (weight > 0 && motor.scores[key] !== undefined) {
      weightedScore += motor.scores[key] * weight
      totalWeight += weight
    }
  }

  if (totalWeight === 0) return 0
  return (weightedScore / totalWeight / 10) * 100 // 归一化到 0~100
}

// ─── 主匹配函数 ───────────────────────────────────────────────────
export function selectMotors(
  motors: MotorSpec[],
  criteria: SelectionCriteria
): SelectionResult[] {
  const results: SelectionResult[] = []

  for (const motor of motors) {
    const { pass, matched, warnings } = passesHardConstraints(motor, criteria)
    if (!pass) continue

    const score = calcSoftScore(motor, criteria.weights)

    results.push({
      motor,
      score,
      matchedConstraints: matched,
      warnings,
    })
  }

  // 按综合评分降序排列
  results.sort((a, b) => b.score - a.score)
  return results
}

// ─── 默认权重 ─────────────────────────────────────────────────────
export const DEFAULT_WEIGHTS: SelectionCriteria['weights'] = {
  speed: 0.5,
  torque: 0.5,
  precision: 0.5,
  efficiency: 0.5,
  response: 0.5,
  costEffectiveness: 0.5,
}
