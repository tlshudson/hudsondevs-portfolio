// Language-independent data. Translatable content lives in content/pt.js and content/en.js.

export const contacts = {
  email: 'hudsonteles00@gmail.com',
  github: 'https://github.com/tlshudson',
  linkedin: 'https://www.linkedin.com/in/hudson-teles-381a451ab/',
  whatsappNumber: '5561985559961',
}

export const whatsappUrl = (message) =>
  `https://wa.me/${contacts.whatsappNumber}?text=${encodeURIComponent(message)}`

// Highlighted in the "featured" row and inside each skill group (matched by name).
export const featuredSkills = [
  'PHP',
  'Symfony',
  'Laravel',
  'Python',
  'LangGraph',
  'React',
  'Next.js',
  'TypeScript',
  'Oracle Database',
  'PostgreSQL',
  'Docker',
]
