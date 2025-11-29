# Cliente Web - Gestão de Compras e Cardápio

Frontend React/TypeScript com Vite e Tailwind CSS.

## Instalação

```bash
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto (opcional):

```env
VITE_API_URL=http://localhost:3000/api
```

## Execução

### Desenvolvimento
```bash
npm run dev
```

### Build para Produção
```bash
npm run build
```

Os arquivos estarão em `dist/`

## Estrutura

```
client-web/
├── src/
│   ├── components/    # Componentes React
│   ├── context/       # Context API (Auth)
│   ├── pages/         # Páginas/Views
│   ├── services/      # API client
│   ├── types/         # Tipos TypeScript
│   ├── App.tsx        # Componente principal
│   └── main.tsx       # Entry point
├── dist/              # Build
└── package.json
```

## Rotas

- `/login` - Login
- `/register` - Registro
- `/dashboard` - Dashboard principal
- `/listas-de-compras` - Gerenciar listas de compras
- `/cardapios` - Gerenciar cardápios
- `/compras-feitas` - Histórico de compras
