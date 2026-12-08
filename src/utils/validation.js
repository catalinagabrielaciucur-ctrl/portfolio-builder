const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const namePattern = /^[\p{L} .'-]+$/u
const phonePattern = /^[0-9+\s()-]{7,20}$/
const currentYear = new Date().getFullYear()

export function isValidUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function checkYear(value) {
  if (!/^\d{4}$/.test(value)) return 'Scrie anul cu 4 cifre.'
  const year = Number(value)
  if (year < 1950 || year > currentYear + 8) return 'An în afara intervalului permis.'
  return ''
}

export function validateProfile(profile) {
  const errors = {}
  const name = profile.fullName.trim()

  if (!name) errors.fullName = 'Numele este obligatoriu.'
  else if (name.length < 2) errors.fullName = 'Numele trebuie să aibă cel puțin 2 caractere.'
  else if (!namePattern.test(name)) errors.fullName = 'Folosește doar litere, spații și cratime.'

  if (profile.headline.length > 80) errors.headline = 'Maxim 80 de caractere.'

  if (!profile.email.trim()) errors.email = 'Emailul este obligatoriu.'
  else if (!emailPattern.test(profile.email.trim())) errors.email = 'Adresa de email nu este validă.'

  if (profile.phone.trim() && !phonePattern.test(profile.phone.trim())) {
    errors.phone = 'Doar cifre, spații, +, - și paranteze (7-20 caractere).'
  }

  if (profile.about.length > 600) errors.about = 'Maxim 600 de caractere.'

  return errors
}

export function validateSkill(name, skills) {
  const value = name.trim()
  if (!value) return 'Scrie numele abilității.'
  if (value.length > 40) return 'Maxim 40 de caractere.'
  const exists = skills.some(skill => skill.name.toLowerCase() === value.toLowerCase())
  if (exists) return 'Abilitatea există deja în listă.'
  return ''
}

export function validateEducation(item) {
  const errors = {}
  if (!item.school.trim()) errors.school = 'Instituția este obligatorie.'
  if (!item.degree.trim()) errors.degree = 'Specializarea este obligatorie.'

  const startError = checkYear(item.startYear.trim())
  if (startError) errors.startYear = startError

  if (item.endYear.trim()) {
    const endError = checkYear(item.endYear.trim())
    if (endError) errors.endYear = endError
    else if (!startError && Number(item.endYear) < Number(item.startYear)) {
      errors.endYear = 'Anul de absolvire nu poate fi înainte de început.'
    }
  }

  if (item.description.length > 300) errors.description = 'Maxim 300 de caractere.'
  return errors
}

export function validateExperience(item) {
  const errors = {}
  if (!item.role.trim()) errors.role = 'Postul este obligatoriu.'
  if (!item.company.trim()) errors.company = 'Firma este obligatorie.'

  const startError = checkYear(item.startYear.trim())
  if (startError) errors.startYear = startError

  if (item.endYear.trim()) {
    const endError = checkYear(item.endYear.trim())
    if (endError) errors.endYear = endError
    else if (!startError && Number(item.endYear) < Number(item.startYear)) {
      errors.endYear = 'Anul de final nu poate fi înainte de început.'
    }
  }

  if (item.description.length > 400) errors.description = 'Maxim 400 de caractere.'
  return errors
}

export function validateProject(item) {
  const errors = {}
  const title = item.title.trim()
  if (!title) errors.title = 'Titlul este obligatoriu.'
  else if (title.length < 2) errors.title = 'Titlul trebuie să aibă cel puțin 2 caractere.'

  if (!item.description.trim()) errors.description = 'Adaugă o scurtă descriere.'
  else if (item.description.length > 400) errors.description = 'Maxim 400 de caractere.'

  if (item.url.trim() && !isValidUrl(item.url.trim())) {
    errors.url = 'Linkul trebuie să înceapă cu http:// sau https://'
  }
  return errors
}

export function validateLink(item) {
  const errors = {}
  if (!item.label.trim()) errors.label = 'Numele linkului este obligatoriu.'
  else if (item.label.length > 30) errors.label = 'Maxim 30 de caractere.'

  if (!item.url.trim()) errors.url = 'Adresa este obligatorie.'
  else if (!isValidUrl(item.url.trim())) errors.url = 'Linkul trebuie să înceapă cu http:// sau https://'
  return errors
}
