// Skills checklist: status is 'checked', 'recurrent' or 'pending'
// A name is either one string (same in all languages) or an object per language
export const checklist = [
  {
    title: { de: 'Programmierung', en: 'Programming', nl: 'Programmeren' },
    items: [
      { name: 'Java', status: 'checked' },
      { name: 'SQL', status: 'checked' },
      { name: 'HTML & CSS', status: 'checked' },
      { name: 'JavaScript', status: 'recurrent' },
      { name: 'Python', status: 'recurrent' },
      { name: 'PHP', status: 'recurrent' },
    ],
  },
  {
    title: { de: 'Tools & Frameworks', en: 'Tools & frameworks', nl: 'Tools & frameworks' },
    items: [
      { name: 'Git & GitHub', status: 'checked' },
      { name: 'VS Code', status: 'checked' },
      { name: 'Java Swing', status: 'checked' },
      { name: 'SQLite', status: 'checked' },
      { name: 'Astro', status: 'checked' },
      { name: 'Pandas', status: 'recurrent' },
      { name: 'Spring Boot', status: 'pending' },
    ],
  },
    {
    title: { de: 'Methoden', en: 'Methods', nl: 'Methoden' },
    items: [
      { name: { de: 'Objektorientierte Programmierung', en: 'Object-oriented programming', nl: 'Objectgeoriënteerd programmeren' }, status: 'checked' },
      { name: 'Debugging', status: 'checked' },
      { name: { de: 'Datenstrukturen & Algorithmen', en: 'Data structures & algorithms', nl: 'Datastructuren & algoritmen' }, status: 'recurrent' },
      { name: 'Unit testing (JUnit)', status: 'pending' },
      { name: 'Agile / Scrum', status: 'recurrent' },
      { name: 'Docker', status: 'pending' },
    ],
  },
  {
    title: { de: 'Cockpit Skills', en: 'Cockpit skills', nl: 'Cockpit skills' },
    items: [
      {
        name: {
          de: 'Arbeiten mit Checklisten und Verfahren',
          en: 'Working with checklists and procedures',
          nl: 'Werken met checklists en procedures',
        },
        status: 'checked',
      },
      {
        name: {
          de: 'Entscheiden unter Druck',
          en: 'Decision making under pressure',
          nl: 'Beslissen onder druk',
        },
        status: 'checked',
      },
      {
        name: {
          de: 'Teamarbeit und Kommunikation (CRM)',
          en: 'Teamwork and communication (CRM)',
          nl: 'Samenwerken en communiceren (CRM)',
        },
        status: 'checked',
      },
      {
        name: {
          de: 'Mediation und Gewaltfreie Kommunikation',
          en: 'Mediation and nonviolent communication',
          nl: 'Mediation en geweldloze communicatie',
        },
        status: 'checked',
      },
      {
        name: {
          de: 'Analytisches Denken und Problemlösung',
          en: 'Analytical thinking and problem solving',
          nl: 'Analytisch denken en probleemoplossing',
        },
        status: 'checked',
      },
    ],
  },
  {
    title: { de: 'Sprachen', en: 'Languages', nl: 'Talen' },
    items: [
      { name: { de: 'Niederländisch', en: 'Dutch', nl: 'Nederlands' }, status: 'checked' },
      { name: { de: 'Deutsch', en: 'German', nl: 'Duits' }, status: 'checked' },
      { name: { de: 'Englisch', en: 'English', nl: 'Engels' }, status: 'checked' },
    ],
  },
];