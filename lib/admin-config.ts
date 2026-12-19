/** Описание таблиц для универсального редактора админ-панели. */
export type FieldType = 'text' | 'int' | 'bool' | 'i18n' | 'i18nText' | 'i18nList' | 'select' | 'multi' | 'ref' | 'date' | 'time' | 'image' | 'color' | 'url';
export type Field = { key: string; label: string; type: FieldType; required?: boolean; options?: [string, string][]; ref?: string; help?: string; list?: boolean };
export type TableConf = { table: string; title: string; order: string; fields: Field[]; managerCanEdit?: boolean; label: (r: any) => string };

const name = (r: any) => r?.name?.ru || r?.title?.ru || r?.category || r?.slug || '—';

export const TABLES: Record<string, TableConf> = {
  courses: {
    table: 'courses', title: 'Курсы', order: 'sort', label: name,
    fields: [
      { key: 'name', label: 'Название', type: 'i18n', required: true, list: true },
      { key: 'slug', label: 'Адрес страницы (латиница, через дефис)', type: 'text', required: true, list: true },
      { key: 'direction', label: 'Направление', type: 'select', required: true, options: [['robotics', 'Робототехника'], ['electronics', 'Электроника'], ['programming', 'Программирование'], ['research', 'Исследования']], list: true },
      { key: 'formats', label: 'Формат', type: 'multi', options: [['offline', 'Офлайн'], ['online', 'Онлайн']] },
      { key: 'age_min', label: 'Возраст от', type: 'int', required: true, list: true },
      { key: 'age_max', label: 'Возраст до', type: 'int', required: true, list: true },
      { key: 'age_note', label: 'Сноска к возрасту', type: 'i18n' },
      { key: 'lesson_minutes', label: 'Длительность урока, мин (пусто = уточняется)', type: 'int' },
      { key: 'lesson_note', label: 'Текст вместо длительности (например «2 раза в неделю»)', type: 'i18n' },
      { key: 'summary', label: 'Краткое описание', type: 'i18nText' },
      { key: 'description', label: 'Подробное описание', type: 'i18nText' },
      { key: 'skills', label: 'Чему научится (по одному пункту в строке)', type: 'i18nList' },
      { key: 'requirements', label: 'Требования к подготовке', type: 'i18nText' },
      { key: 'certificate', label: 'Сертификат', type: 'i18nText' },
      { key: 'trial_price', label: 'Цена пробного урока, ₸', type: 'int' },
      { key: 'trial_free', label: 'Пробный урок бесплатно', type: 'bool' },
      { key: 'price_on_request', label: 'Показывать «Уточнить стоимость»', type: 'bool' },
      { key: 'is_sport', label: 'Спортивная подготовка', type: 'bool' },
      { key: 'coach_id', label: 'Тренер', type: 'ref', ref: 'coaches' },
      { key: 'photo_url', label: 'Фото', type: 'image' },
      { key: 'color', label: 'Цвет карточки', type: 'color' },
      { key: 'sort', label: 'Порядок', type: 'int' },
      { key: 'published', label: 'Опубликован', type: 'bool', list: true },
    ],
  },
  course_modules: {
    table: 'course_modules', title: 'Модули программ', order: 'sort', label: (r) => r?.title?.ru,
    fields: [
      { key: 'course_id', label: 'Курс', type: 'ref', ref: 'courses', required: true, list: true },
      { key: 'title', label: 'Модуль', type: 'i18n', required: true, list: true },
      { key: 'content', label: 'Содержание', type: 'i18nText' },
      { key: 'sort', label: 'Порядок', type: 'int', list: true },
    ],
  },
  tariffs: {
    table: 'tariffs', title: 'Абонементы', order: 'sort', label: (r) => `${r?.lessons} зан.`,
    fields: [
      { key: 'course_id', label: 'Курс', type: 'ref', ref: 'courses', required: true, list: true },
      { key: 'lessons', label: 'Занятий', type: 'int', required: true, list: true },
      { key: 'price', label: 'Цена, ₸', type: 'int', required: true, list: true },
      { key: 'sort', label: 'Порядок', type: 'int' },
    ],
  },
  slots: {
    table: 'slots', title: 'Расписание', order: 'weekday', managerCanEdit: true, label: (r) => `${r?.weekday} ${r?.start_time}`,
    fields: [
      { key: 'course_id', label: 'Курс', type: 'ref', ref: 'courses', required: true, list: true },
      { key: 'weekday', label: 'День недели', type: 'select', required: true, options: [['1', 'Пн'], ['2', 'Вт'], ['3', 'Ср'], ['4', 'Чт'], ['5', 'Пт'], ['6', 'Сб'], ['7', 'Вс']], list: true },
      { key: 'start_time', label: 'Начало', type: 'time', required: true, list: true },
      { key: 'kind', label: 'Тип', type: 'select', required: true, options: [['regular', 'Регулярное'], ['trial', 'Пробное']], list: true },
      { key: 'coach_id', label: 'Тренер', type: 'ref', ref: 'coaches' },
      { key: 'capacity', label: 'Мест в группе', type: 'int', required: true, list: true },
      { key: 'taken', label: 'Занято (меняется автоматически при статусе «Записан»)', type: 'int', list: true },
      { key: 'trial_free', label: 'Бесплатный пробный в это время', type: 'bool' },
      { key: 'active', label: 'Активен (снимите, чтобы отменить слот)', type: 'bool', list: true },
    ],
  },
  coaches: {
    table: 'coaches', title: 'Тренеры', order: 'sort', label: name,
    fields: [
      { key: 'name', label: 'Имя', type: 'i18n', required: true, list: true },
      { key: 'bio', label: 'О тренере', type: 'i18nText' },
      { key: 'photo_url', label: 'Фото (с разрешения на публикацию)', type: 'image' },
      { key: 'sort', label: 'Порядок', type: 'int' },
      { key: 'published', label: 'Опубликован', type: 'bool', list: true },
    ],
  },
  promotions: {
    table: 'promotions', title: 'Акции', order: 'ends_on', label: name,
    fields: [
      { key: 'title', label: 'Заголовок', type: 'i18n', required: true, list: true },
      { key: 'body', label: 'Условия', type: 'i18nText' },
      { key: 'kind', label: 'Тип', type: 'select', required: true, options: [['promo', 'Акция (нужны даты)'], ['gift', 'Подарочный урок (нужны даты)'], ['certificate', 'Сертификат'], ['installment', 'Рассрочка']], list: true },
      { key: 'starts_on', label: 'Начало', type: 'date', list: true },
      { key: 'ends_on', label: 'Окончание (после него акция скрывается сама)', type: 'date', list: true },
      { key: 'published', label: 'Опубликована', type: 'bool', list: true },
    ],
  },
  competitions: {
    table: 'competitions', title: 'Соревнования', order: 'event_date', label: name,
    fields: [
      { key: 'category', label: 'Категория', type: 'select', required: true, options: ['Astana Tech Cup', 'Роботек', 'Alem Tech Fest', 'WRO', 'FIRST LEGO League', 'VEX IQ Robotics Competition'].map((x) => [x, x]), list: true },
      { key: 'title', label: 'Название', type: 'i18n', required: true, list: true },
      { key: 'discipline', label: 'Дисциплина', type: 'i18n' },
      { key: 'event_date', label: 'Дата', type: 'date', list: true },
      { key: 'place', label: 'Место', type: 'i18n' },
      { key: 'age_min', label: 'Возраст от', type: 'int' },
      { key: 'age_max', label: 'Возраст до', type: 'int' },
      { key: 'conditions', label: 'Условия участия', type: 'i18nText' },
      { key: 'registration', label: 'Регистрация', type: 'select', options: [['tbc', 'Уточняется'], ['open', 'Открыта'], ['closed', 'Закрыта'], ['finished', 'Завершено']], list: true },
      { key: 'confirmed', label: 'Дата и статус подтверждены организатором (без этого дата не показывается)', type: 'bool', list: true },
      { key: 'results', label: 'Результаты', type: 'i18nText' },
      { key: 'photo_url', label: 'Фото', type: 'image' },
      { key: 'published', label: 'Опубликовано', type: 'bool' },
    ],
  },
  research_projects: {
    table: 'research_projects', title: 'Проекты Research', order: 'year', label: name,
    fields: [
      { key: 'title', label: 'Название', type: 'i18n', required: true, list: true },
      { key: 'summary', label: 'Описание', type: 'i18nText' },
      { key: 'year', label: 'Год', type: 'int', list: true },
      { key: 'github_url', label: 'GitHub', type: 'url' },
      { key: 'photo_url', label: 'Фото', type: 'image' },
      { key: 'published', label: 'Опубликован', type: 'bool', list: true },
    ],
  },
  gallery: {
    table: 'gallery', title: 'Фото', order: 'sort', label: (r) => r?.caption?.ru || 'Фото',
    fields: [
      { key: 'url', label: 'Фото', type: 'image', required: true, list: true },
      { key: 'caption', label: 'Подпись', type: 'i18n' },
      { key: 'publish_permission', label: 'Есть разрешение на публикацию', type: 'bool', list: true },
      { key: 'sort', label: 'Порядок', type: 'int' },
    ],
  },
};
