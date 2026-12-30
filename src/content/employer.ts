import type { LocalizedText } from './projects';
const L = (en: string, ru: string): LocalizedText => ({ en, ru });

// All four figures come from confirmed work history. Keep the audit count conservative.
export const employerMetrics = [
  { value: '2+', label: L('years at Potencial', 'года в «Потенциале»') },
  { value: '6', label: L('months of remote B2B SaaS work', 'месяцев удалённой работы в B2B SaaS') },
  { value: '100+', label: L('personalized outreach messages', 'персонализированных обращений') },
  { value: '10+', label: L('website UX audits', 'UX-аудитов сайтов') },
];

export const employerHero = {
  value: L('I help teams solve technical and digital challenges', 'Помогаю командам решать технические и цифровые задачи'),
  summary: L('IT support, digital products, research and documentation. I combine hands-on technical experience with remote work in B2B SaaS.', 'IT, цифровые продукты, исследования и документация. Совмещаю практический технический опыт и удалённую работу в B2B SaaS.'),
};

export const employerCases = [
  {
    id: 'potencial', company: L('Potencial Training Centre', 'УЦ «Потенциал»'),
    role: L('IT & educational operations', 'IT и техническое сопровождение обучения'),
    period: L('Oct 2024 – present', 'С октября 2024'),
    task: L('Keep classrooms and online courses running and make recordings available to participants.', 'Обеспечивать работу аудиторий и онлайн-занятий, готовить записи для слушателей.'),
    actions: L('Maintain classroom PCs, support Mirapolis webinars, make backup recordings and prepare videos for delivery. Work with 1C databases and Windows Server at the centre.', 'Обслуживаю компьютеры, сопровождаю вебинары в Mirapolis, делаю резервные записи, обрабатываю видео. Работаю с базами 1С и Windows Server на площадке.'),
    result: L('50+ computers assembled and rebuilt; classroom equipment inventoried; processed recordings linked in 1C and delivered to participants.', '50+ собранных и пересобранных ПК, учёт техники; обработанные записи привязываю в 1С и передаю слушателям.'),
    proof: L('See webinar & hardware practice', 'Посмотреть техническую практику'),
  },
  {
    id: 'otask', company: L('O!task', 'O!task'),
    role: L('Junior Product / Growth Specialist', 'Junior Product / Growth Specialist'),
    period: L('6 months · remote', '6 месяцев · удалённо'),
    task: L('Make a B2B SaaS product easier to understand for users and partners.', 'Помочь пользователям и партнёрам разобраться в B2B SaaS-продукте.'),
    actions: L('Researched the product, competitors and user scenarios, prepared a role matrix and knowledge-base structure, and handled partner communications.', 'Исследовал продукт, конкурентов и пользовательские сценарии, подготовил матрицу ролей, структуру базы знаний и вёл партнёрскую переписку.'),
    result: L('The roles-and-permissions guide was published on the product website; the knowledge-base structure was adopted.', 'Руководство по ролям и правам опубликовано на сайте продукта, структура базы знаний внедрена.'),
    proof: L('Published guide from the project', 'Опубликованное руководство по ролям'),
  },
  {
    id: 'webdo', company: L('Web Do', 'Web Do'),
    role: L('Business Development / Presale Specialist', 'Business Development / Presale Specialist'),
    period: L('2026', '2026'),
    task: L('Research potential clients and give the team a useful starting point for presale discussions.', 'Находить потенциальных клиентов и готовить предметную основу для обсуждения проектов.'),
    actions: L('Researched companies, wrote personalized messages, maintained CRM records, assessed websites and suggested changes with references.', 'Изучал компании, писал персонализированные обращения, вёл CRM, анализировал сайты и предлагал улучшения с референсами.'),
    result: L('100+ personalized outreach messages, 10+ UX audits, and reusable audit and presale templates.', '100+ персонализированных обращений, 10+ UX-аудитов, шаблоны аудитов и материалов для пресейла.'),
    proof: L('Illustrative audit example', 'Пример подхода к UX-аудиту'),
  },
];

export const auditSample = {
  disclaimer: L('Illustrative sample created for this portfolio, not a client document or measured commercial outcome.', 'Демонстрационный пример для портфолио, а не документ клиента и не измеренный результат работы.'),
  problem: L('A course landing page hides the registration action below several text blocks.', 'На посадочной странице курса кнопка записи скрывается ниже нескольких текстовых блоков.'),
  recommendation: L('Put the format, date and primary registration action together near the first screen; leave the full programme below.', 'В первом экране объединить формат, дату и основную кнопку записи, подробную программу оставить ниже.'),
  check: L('Check on a 390 px phone that the date and action are visible, and that registration can be started without extra navigation.', 'Проверить на экране 390 px видимость даты и кнопки и возможность начать запись без лишних переходов.'),
};
