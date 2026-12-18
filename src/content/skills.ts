import type { LocalizedText } from './projects';

export const skillGroups: { label: LocalizedText; items: LocalizedText[] }[] = [
  {
    label: { en: 'Hands-on experience', ru: 'Практический опыт' },
    items: [
      { en: 'PC assembly and maintenance', ru: 'Сборка и обслуживание ПК' },
      { en: 'Component repair', ru: 'Ремонт компонентов' },
      { en: 'Equipment inventory', ru: 'Учёт оборудования' },
      { en: 'Technical documentation', ru: 'Техническая документация' },
    ],
  },
  {
    label: { en: 'Practical exposure', ru: 'Практическое знакомство' },
    items: [{ en: 'Windows Server and 1C databases', ru: 'Windows Server и базы 1С' }],
  },
  {
    label: { en: 'Currently learning', ru: 'Сейчас изучаю' },
    items: [
      { en: 'Windows', ru: 'Windows' },
      { en: 'Linux (Debian)', ru: 'Linux (Debian)' },
      { en: 'Virtualization', ru: 'Виртуализация' },
    ],
  },
];
