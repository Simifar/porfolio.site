import type { LocalizedText } from './projects';

export const skillGroups: { label: LocalizedText; items: LocalizedText[]; tools: LocalizedText }[] = [
  {
    label: { en: 'IT & EdTech', ru: 'IT и EdTech' },
    items: [
      { en: 'Workstation troubleshooting and PC maintenance', ru: 'Диагностика, сборка и обслуживание ПК' },
      { en: 'Webinar support, backup recordings and video delivery', ru: 'Вебинары, резервные записи и подготовка видео' },
      { en: 'Equipment inventory', ru: 'Учёт оборудования' },
    ],
    tools: { en: 'Windows · Mirapolis · FastStone Capture · Movavi · 1C (practical exposure) · Windows Server (practical exposure)', ru: 'Windows · Mirapolis · FastStone Capture · Movavi · 1С и Windows Server (практическое знакомство)' },
  },
  {
    label: { en: 'Product & analysis', ru: 'Продукт и аналитика' },
    items: [
      { en: 'Competitor and user research', ru: 'Исследования конкурентов и пользователей' },
      { en: 'UX audits and user scenarios', ru: 'UX-аудиты и пользовательские сценарии' },
      { en: 'Product documentation, roles and knowledge bases', ru: 'Продуктовая документация, роли и базы знаний' },
    ],
    tools: { en: 'Figma · spreadsheets · presentations · knowledge bases', ru: 'Figma · таблицы · презентации · базы знаний' },
  },
  {
    label: { en: 'Operations & communications', ru: 'Операции и коммуникации' },
    items: [
      { en: 'Client research and personalized B2B correspondence', ru: 'Поиск клиентов и персонализированная B2B-переписка' },
      { en: 'CRM, instructions, content and materials', ru: 'CRM, инструкции, контент и материалы' },
      { en: 'AI-assisted routine tasks and personal software projects', ru: 'Работа с ИИ для рутинных задач и личных программных проектов' },
    ],
    tools: { en: 'CRM · Google Sheets / Excel · Telegram · ChatGPT · Codex · OpenCode', ru: 'CRM · Google Sheets / Excel · Telegram · ChatGPT · Codex · OpenCode' },
  },
];
