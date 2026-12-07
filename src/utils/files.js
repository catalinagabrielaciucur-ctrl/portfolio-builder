import { emptyPortfolio, itemShapes } from '../data/defaultPortfolio.js'
import { colorOptions, fontOptions, defaultThemeSettings } from '../theme/themeOptions.js'

const MAX_JSON_SIZE = 2 * 1024 * 1024
const MAX_IMAGE_SIZE = 1024 * 1024

export function createId() {
  return crypto.randomUUID()
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function normalizeItem(item, shape) {
  const result = { id: typeof item.id === 'string' && item.id ? item.id : createId() }
  for (const key of Object.keys(shape)) {
    const value = item[key]
    if (typeof shape[key] === 'number') {
      const number = Number(value)
      result[key] = number >= 1 && number <= 5 ? Math.round(number) : shape[key]
    } else {
      result[key] = typeof value === 'string' || typeof value === 'number' ? String(value) : ''
    }
  }
  return result
}

// Verifica structura datelor (din localStorage sau din fisierul importat)
export function normalizePortfolio(data) {
  if (!isObject(data)) throw new Error('Fișierul nu conține un portofoliu valid.')

  const profile = data.profile ?? {}
  if (!isObject(profile)) throw new Error('Secțiunea „profile” trebuie să fie un obiect.')

  const result = { profile: {} }
  for (const key of Object.keys(emptyPortfolio.profile)) {
    result.profile[key] = typeof profile[key] === 'string' ? profile[key] : ''
  }

  for (const section of Object.keys(itemShapes)) {
    const list = data[section] ?? []
    if (!Array.isArray(list)) throw new Error(`Secțiunea „${section}” trebuie să fie o listă.`)
    result[section] = list.filter(isObject).map(item => normalizeItem(item, itemShapes[section]))
  }

  return result
}

export function normalizeThemeSettings(data) {
  if (!isObject(data)) return defaultThemeSettings
  return {
    color: colorOptions.some(c => c.id === data.color) ? data.color : defaultThemeSettings.color,
    font: fontOptions.some(f => f.id === data.font) ? data.font : defaultThemeSettings.font,
    mode: data.mode === 'dark' ? 'dark' : 'light',
  }
}

export function downloadJson(fileName, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}

export async function readJsonFile(file) {
  if (!file.name.toLowerCase().endsWith('.json')) {
    throw new Error('Alege un fișier cu extensia .json.')
  }
  if (file.size > MAX_JSON_SIZE) throw new Error('Fișierul este prea mare (maxim 2 MB).')

  const text = await file.text()
  try {
    return JSON.parse(text)
  } catch {
    throw new Error('Fișierul nu conține JSON valid.')
  }
}

export function readImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Alege o imagine (JPG, PNG sau WebP).'))
      return
    }
    // localStorage are in jur de 5 MB, deci limitam poza
    if (file.size > MAX_IMAGE_SIZE) {
      reject(new Error('Imaginea este prea mare (maxim 1 MB).'))
      return
    }
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Imaginea nu a putut fi citită.'))
    reader.readAsDataURL(file)
  })
}
