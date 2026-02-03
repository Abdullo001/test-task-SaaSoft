# Account Management Form

Тестовое задание для Vue Frontend Developer - форма управления учетными записями.

## Стек технологий

- Vue.js 3 + Composition API
- TypeScript
- Pinia (state manager)
- Element Plus (UI framework)
- Vite (build tool)

## Функционал

- Добавление и удаление учетных записей
- Два типа записей: Локальная и LDAP
- Валидация обязательных полей (логин, пароль для локальных записей)
- Поддержка нескольких меток через разделитель `;`
- Сохранение данных в localStorage

## Установка и запуск

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка для продакшена
npm run build
```

## Структура проекта

```
src/
├── components/
│   ├── AccountsForm.vue    # Главная форма
│   └── AccountRow.vue      # Компонент строки учетной записи
├── stores/
│   └── accounts.ts         # Pinia store для учетных записей
├── types/
│   └── account.ts          # TypeScript типы
├── App.vue
├── main.ts
└── style.css
```
