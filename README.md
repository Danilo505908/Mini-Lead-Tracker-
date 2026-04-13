# Mini Lead Tracker

Простий CRM-застосунок для відстеження лідів з використанням NestJS (Backend) та Next.js (Frontend).

## 1. Як запустити локально

### Backend (NestJS)
1. Перейдіть до папки backend:
   ```bash
   cd backend
   ```
2. Встановіть залежності:
   ```bash
   npm install
   ```
3. Скопіюйте `.env.example` у `.env` та налаштуйте змінні (див. розділ "Змінні оточення").
4. Запустіть сервер у режимі розробки:
   ```bash
   npm run start:dev
   ```

### Frontend (Next.js)
1. Перейдіть до папки frontend:
   ```bash
   cd frontend
   ```
2. Встановіть залежності:
   ```bash
   npm install
   ```
3. Скопіюйте `.env.example` у `.env.local` та налаштуйте змінні.
4. Запустіть клієнтську частину:
   ```bash
   npm run dev
   ```

### Запуск через Docker
Ви можете запустити всю систему (MongoDB + Backend + Frontend) однією командою з кореня проекту:
```bash
docker compose up --build
```

---

## 2. Змінні оточення

### backend/.env.example
```env
MONGODB_URI=mongodb://admin:password@localhost:27017/lead_tracker?authSource=admin
PORT=3001
```
- **MONGODB_URI**: URL для підключення до бази даних MongoDB.
- **PORT**: Порт, на якому буде працювати backend.

### frontend/.env.example
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```
- **NEXT_PUBLIC_API_URL**: Базовий URL вашого Backend API.

---

## 3. Як перевірити API

Весь список ендпоінтів та їх опис доступний через **Swagger**:
[http://localhost:3001/api/docs](http://localhost:3001/api/docs)

### Приклади запитів:

#### Список Lead
**GET** `/leads`
```bash
curl http://localhost:3001/leads
```

#### Створення Lead
**POST** `/leads`
```bash
curl -X POST http://localhost:3001/leads \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Іван",
    "lastName": "Петренко",
    "email": "ivan@example.com",
    "phone": "+380501234567",
    "status": "New"
  }'
```

#### Додати коментар
**POST** `/leads/{leadId}/comments`
```bash
curl -X POST http://localhost:3001/leads/{leadId}/comments \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Передзвонити завтра о 10:00"
  }'
```

---

## 4. Build та запуск у prod-режимі

### Командами (без Docker):

#### Backend
```bash
cd backend
npm run build
npm run start:prod
```

#### Frontend
```bash
cd frontend
npm run build
npm run start
```

### Через Docker:
Просто запустіть docker-compose, він використовує Dockerfile для кожного сервісу:
```bash
docker compose up -d
```
