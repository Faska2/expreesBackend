# Backend Node.js (Express + TypeScript + Prisma 7 + MySQL)

API REST avec authentification JWT (Vendor) + rôles (ADMIN / VENDOR), validations Zod, et Prisma ORM v7.

## Prérequis
- Node.js
- MySQL (XAMPP / Workbench / Docker)

## Installation
```bash
npm install
```

## Configuration (.env)
Copiez `.env.example` vers `.env` puis modifiez les valeurs.

Exemples:
- MySQL avec mot de passe:
  `DATABASE_URL="mysql://root:password@localhost:3306/mydb"`
- MySQL sans mot de passe (souvent XAMPP):
  `DATABASE_URL="mysql://root@localhost:3306/mydb"`

## Prisma (migration + génération)
```bash
npx prisma migrate dev --name init
npx prisma generate
```

## Lancer le serveur
```bash
npm run dev
```

Serveur: `http://localhost:3000`

## Tester avec Postman
Liste des routes: [testUrls.txt](file:///c:/Users/brokb/OneDrive/سطح%20المكتب/laravel/express/prj/testUrls.txt)

Ordre conseillé:
1) `POST /api/auth/register`
2) `POST /api/auth/login` (récupérer le token)
3) Ajouter le header: `Authorization: Bearer <TOKEN>`
4) Tester le CRUD: categories → products → clients → ventes
5) `GET /api/stats`

## Remarques
- `/api/vendors` est accessible uniquement avec un token `ADMIN`.
