# App de Gestão de Compras e Cardápio

Sistema completo de gestão de compras e cardápio com servidor Node.js/TypeScript, cliente web React e cliente desktop Electron.

## Estrutura do Projeto

```
shape-pro/
├── server/                 # Backend Node.js/TypeScript
├── client-web/             # Frontend React/TypeScript
└── client-desktop/         # Electron wrapper
```

## Pré-requisitos

- Node.js (v18 ou superior)
- MongoDB (local ou Atlas)
- npm ou yarn

## Configuração

### 1. Servidor (Backend)

```bash
cd server
npm install
```

Crie um arquivo `.env` na pasta `server/` com as seguintes variáveis:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/shape-pro
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

Para MongoDB Atlas, use:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shape-pro
```

Inicie o servidor:
```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3000`

### 2. Cliente Web

```bash
cd client-web
npm install
```

Crie um arquivo `.env` na pasta `client-web/` (opcional):

```env
VITE_API_URL=http://localhost:3000/api
```

Inicie o cliente web:
```bash
npm run dev
```

O cliente web estará rodando em `http://localhost:5173`

### 3. Cliente Desktop (Electron)

```bash
cd client-desktop
npm install
```

Para desenvolvimento:
```bash
npm run dev
```

Para build:
```bash
npm run build
```

## Funcionalidades

### Autenticação
- Registro de usuários
- Login com JWT
- Proteção de rotas

### Lista de Compras
- Criar, editar e deletar itens
- Definir quantidade e tipo (semanal, mensal, etc.)
- Agendar data da próxima compra
- Lembretes automáticos via Cron jobs

### Cardápios
- Criar cardápios com múltiplos itens
- Definir data de serviço
- Visualizar cardápio do dia
- Notificações automáticas do cardápio do dia

### Compras Feitas
- Registrar compras realizadas
- Acompanhar custos
- Histórico de compras

### Notificações
- Lembretes de compras pendentes
- Avisos de cardápio do dia
- Painel de notificações em tempo real

## API Endpoints

### Autenticação
- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Login

### Usuários
- `GET /api/usuarios/me` - Perfil do usuário
- `PUT /api/usuarios/me` - Atualizar perfil
- `DELETE /api/usuarios/me` - Deletar conta

### Listas de Compras
- `GET /api/listas-de-compras` - Listar itens
- `POST /api/listas-de-compras` - Criar item
- `PUT /api/listas-de-compras/:id` - Atualizar item
- `DELETE /api/listas-de-compras/:id` - Deletar item

### Cardápios
- `GET /api/cardapios` - Listar cardápios
- `GET /api/cardapios/hoje` - Cardápio do dia
- `POST /api/cardapios` - Criar cardápio
- `PUT /api/cardapios/:id` - Atualizar cardápio
- `DELETE /api/cardapios/:id` - Deletar cardápio

### Compras Feitas
- `GET /api/compras-feitas` - Listar compras
- `POST /api/compras-feitas` - Registrar compra
- `PUT /api/compras-feitas/:id` - Atualizar compra
- `DELETE /api/compras-feitas/:id` - Deletar compra

### Notificações
- `GET /api/notificacoes` - Listar notificações
- `GET /api/notificacoes/unread-count` - Contagem de não lidas
- `PUT /api/notificacoes/:id/marcar-lida` - Marcar como lida
- `PUT /api/notificacoes/marcar-todas-lidas` - Marcar todas como lidas
- `DELETE /api/notificacoes/:id` - Deletar notificação

## Cron Jobs

O servidor executa automaticamente:

- **00:00** - Verifica compras pendentes e cria lembretes
- **08:00** - Notifica sobre cardápios do dia

## Deploy

### Servidor

1. Configure as variáveis de ambiente no servidor de produção
2. Build do TypeScript:
   ```bash
   cd server
   npm run build
   ```
3. Inicie o servidor:
   ```bash
   npm start
   ```

### Cliente Web

1. Build para produção:
   ```bash
   cd client-web
   npm run build
   ```
2. Os arquivos estarão em `client-web/dist/`
3. Configure um servidor web (nginx, Apache, etc.) para servir os arquivos

### Cliente Desktop

1. Build do cliente web primeiro
2. Build do Electron:
   ```bash
   cd client-desktop
   npm run build
   ```
3. Os instaladores estarão em `client-desktop/release/`

## Tecnologias Utilizadas

### Backend
- Node.js
- TypeScript
- Express
- MongoDB / Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- node-cron
- express-validator

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios

### Desktop
- Electron
- TypeScript
- electron-builder

## Licença

ISC

