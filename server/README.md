# Servidor - Gestão de Compras e Cardápio

Backend Node.js/TypeScript com Express e MongoDB.

## Instalação

```bash
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/shape-pro
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

## Execução

### Desenvolvimento
```bash
npm run dev
```

### Produção
```bash
npm run build
npm start
```

## Estrutura

```
server/
├── src/
│   ├── config/        # Configurações (database)
│   ├── controllers/   # Controllers das rotas
│   ├── middleware/    # Middlewares (auth, errorHandler)
│   ├── models/        # Schemas Mongoose
│   ├── routes/        # Rotas Express
│   ├── services/      # Serviços (Cron jobs)
│   └── types/         # Tipos TypeScript
├── dist/              # Build TypeScript
└── package.json
```

## Endpoints

Todas as rotas (exceto `/api/auth/*`) requerem autenticação via header:
```
Authorization: Bearer <token>
```

