# 🛒 Price Tracker

Monitora preços de produtos no Mercado Livre e envia alertas via WhatsApp quando o preço cai.

## Stack
- **TypeScript + Node.js**
- **Prisma + SQLite** — banco de dados
- **Cheerio + Axios** — scraping
- **node-cron** — agendamento automático
- **Twilio** — alertas via WhatsApp

## Como rodar

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
```bash
cp .env.example .env
# Edite o .env com suas credenciais do Twilio
```

### 3. Criar o banco de dados
```bash
npm run db:migrate
```

### 4. Adicionar um produto para monitorar
Descomente o bloco `addProduct` em `src/index.ts`, coloque a URL do produto e rode:
```bash
npm run dev
```

### 5. Rodar o projeto
```bash
npm run dev
```

## Estrutura
```
src/
├── scrapers/        # extrai preços dos sites
├── services/        # lógica de negócio (preços e alertas)
├── scheduler/       # agendamento automático com cron
├── db/              # conexão com o banco
└── index.ts         # ponto de entrada
```