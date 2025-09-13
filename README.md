# 📚 Biblioteca API — Sarah Souza

Este projeto é uma API RESTful construída com NestJS, Prisma e MySQL para gerenciar uma biblioteca escolar. Inclui autenticação JWT, controle de papéis, empréstimo e devolução de livros, e testes via Postman.

# 📚 Biblioteca API — Sarah Souza

API RESTful para gerenciamento de biblioteca escolar, construída com NestJS, Prisma e MySQL.

## 🔐 Funcionalidades
- Autenticação JWT
- Controle de papéis (ADMIN, STUDENT, etc)
- CRUD de livros
- Empréstimo e devolução com controle de disponibilidade
- Testes via Postman

## 🚀 Instalação
```bash
npm install
npx prisma migrate dev
npx prisma generate
npx ts-node prisma/seed.ts
npm run start:dev
