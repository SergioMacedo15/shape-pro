# Cliente Desktop - Gestão de Compras e Cardápio

Aplicação desktop Electron que empacota o cliente web.

## Instalação

```bash
npm install
```

## Execução

### Desenvolvimento
```bash
npm run dev
```

Isso iniciará o Electron carregando o cliente web em `http://localhost:5173` (certifique-se de que o cliente web está rodando).

### Build

Primeiro, faça o build do cliente web:
```bash
cd ../client-web
npm run build
```

Depois, faça o build do Electron:
```bash
cd ../client-desktop
npm run build
```

Os instaladores estarão em `release/`

### Build por Plataforma

```bash
npm run build:win    # Windows
npm run build:mac    # macOS
npm run build:linux  # Linux
```

## Estrutura

```
client-desktop/
├── src/
│   └── main.ts      # Processo principal Electron
├── dist/            # Build TypeScript
├── release/         # Instaladores gerados
└── package.json
```

## Notas

- Em desenvolvimento, o Electron carrega o cliente web via `http://localhost:5173`
- Em produção, o Electron carrega os arquivos estáticos do build do cliente web
- Certifique-se de que o servidor backend está acessível quando usar a aplicação

