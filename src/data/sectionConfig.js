import { validateEducation, validateExperience, validateLink, validateProject } from '../utils/validation.js'

export function formatYears(item) {
  if (!item.startYear) return ''
  return `${item.startYear} - ${item.endYear || 'prezent'}`
}

export const sectionConfig = {
  experience: {
    title: 'Experiență',
    itemName: 'experiență',
    emptyText: 'Nu ai adăugat încă nicio experiență profesională.',
    fields: [
      { name: 'role', label: 'Post / rol', required: true },
      { name: 'company', label: 'Firmă', required: true },
      { name: 'startYear', label: 'An început', required: true, half: true, inputMode: 'numeric' },
      { name: 'endYear', label: 'An final', half: true, inputMode: 'numeric', hint: 'Lasă gol dacă lucrezi încă aici.' },
      { name: 'description', label: 'Ce ai făcut acolo', multiline: true, maxLength: 400 },
    ],
    validate: validateExperience,
    getPrimary: item => item.role,
    getSecondary: item => `${item.company} · ${formatYears(item)}`,
  },
  education: {
    title: 'Educație',
    itemName: 'studii',
    emptyText: 'Nu ai adăugat încă nicio etapă de studii.',
    fields: [
      { name: 'school', label: 'Instituție', required: true },
      { name: 'degree', label: 'Specializare / diplomă', required: true },
      { name: 'startYear', label: 'An început', required: true, half: true, inputMode: 'numeric' },
      { name: 'endYear', label: 'An absolvire', half: true, inputMode: 'numeric', hint: 'Lasă gol dacă ești încă aici.' },
      { name: 'description', label: 'Detalii', multiline: true, maxLength: 300 },
    ],
    validate: validateEducation,
    getPrimary: item => item.degree,
    getSecondary: item => `${item.school} · ${formatYears(item)}`,
  },
  projects: {
    title: 'Proiecte',
    itemName: 'proiect',
    emptyText: 'Nu ai adăugat încă niciun proiect.',
    fields: [
      { name: 'title', label: 'Titlu', required: true },
      { name: 'description', label: 'Descriere', required: true, multiline: true, maxLength: 400 },
      { name: 'technologies', label: 'Tehnologii', hint: 'Separate prin virgulă, ex: React, CSS' },
      { name: 'url', label: 'Link (GitHub sau demo)', type: 'url' },
    ],
    validate: validateProject,
    getPrimary: item => item.title,
    getSecondary: item => item.technologies || item.description,
  },
  links: {
    title: 'Linkuri',
    itemName: 'link',
    emptyText: 'Nu ai adăugat încă niciun link.',
    fields: [
      { name: 'label', label: 'Nume (ex: GitHub)', required: true },
      { name: 'url', label: 'Adresă', required: true, type: 'url' },
    ],
    validate: validateLink,
    getPrimary: item => item.label,
    getSecondary: item => item.url,
  },
}
