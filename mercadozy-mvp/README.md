# Mercadozy MVP

Marketplace para creadores "locos y creativos" en Latinoamérica.

## ?? Características (Semana 1)
- Registro/Login con email + contraseña
- Roles: Creador / Comprador
- Selección de país (LatAm)
- Perfil básico editable

## ??? Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express + TypeScript
- Base de datos: PostgreSQL + Prisma

## ?? Iniciar
1. `npm install` (en /client y /server)
2. Configurar `.env` con `DATABASE_URL` y `JWT_SECRET`
3. `npx prisma migrate dev --name init`
4. `npm run dev`