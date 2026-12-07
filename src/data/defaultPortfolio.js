export const emptyProfile = {
  fullName: '',
  headline: '',
  email: '',
  phone: '',
  location: '',
  about: '',
  avatar: '',
}

export const emptyPortfolio = {
  profile: emptyProfile,
  experience: [],
  projects: [],
  education: [],
  skills: [],
  links: [],
}

// Forma fiecarui element din liste, folosita si la import ca sa ignoram campuri straine
export const itemShapes = {
  experience: { role: '', company: '', startYear: '', endYear: '', description: '' },
  projects: { title: '', description: '', technologies: '', url: '' },
  education: { school: '', degree: '', startYear: '', endYear: '', description: '' },
  skills: { name: '', level: 3 },
  links: { label: '', url: '' },
}

export const skillLevels = [
  { value: 1, label: 'Începător' },
  { value: 2, label: 'Elementar' },
  { value: 3, label: 'Mediu' },
  { value: 4, label: 'Avansat' },
  { value: 5, label: 'Expert' },
]

export const samplePortfolio = {
  profile: {
    fullName: 'Catalina Ciucur',
    headline: 'UI & Design · Developer',
    email: 'catalinagabriela.ciucur@ulbsibiu.ro',
    phone: '',
    location: 'Sibiu',
    about:
      'Lucrez de 4 ani în UI & Design la Scriptics, unde sunt în echipă din prima zi. Îmi place să duc o idee de la schiță până la interfața finală și nu mă sperie task-urile lungi sau complicate. Colegii spun despre mine că am ochi de designer, că mă implic și că aduc energie și umor în echipă.',
    avatar: '',
  },
  experience: [
    {
      id: 'sample-exp-1',
      role: 'UI & Design',
      company: 'Scriptics',
      startYear: '2022',
      endYear: '',
      description:
        'Design de interfețe și implementarea lor în cod, alături de echipa de dezvoltare. Parte din echipă de la început.',
    },
  ],
  projects: [
    {
      id: 'sample-project-1',
      title: 'Student Portfolio Builder',
      description: 'Editor cu previzualizare live pentru portofoliul unui student, cu teme și export / import JSON.',
      technologies: 'React, Material UI, React Router, LocalStorage',
      url: 'https://github.com/catalinagabrielaciucur-ctrl/portfolio-builder',
    },
  ],
  education: [
    {
      id: 'sample-edu-1',
      school: 'Universitatea „Lucian Blaga” din Sibiu',
      degree: 'Studii de licență, anul III',
      startYear: '2024',
      endYear: '',
      description: '',
    },
  ],
  skills: [
    { id: 'sample-skill-1', name: 'UI Design', level: 5 },
    { id: 'sample-skill-2', name: 'Figma', level: 5 },
    { id: 'sample-skill-3', name: 'HTML & CSS', level: 5 },
    { id: 'sample-skill-4', name: 'JavaScript', level: 4 },
    { id: 'sample-skill-5', name: 'React', level: 3 },
    { id: 'sample-skill-6', name: 'Design systems', level: 4 },
  ],
  links: [
    { id: 'sample-link-1', label: 'GitHub', url: 'https://github.com/catalinagabrielaciucur-ctrl' },
  ],
}
