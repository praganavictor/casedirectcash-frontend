# DirectCash Frontend

Frontend React com Tailwind CSS para o sistema DirectCash Event Tracker.

## Tecnologias

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Axios

## Estrutura de Pastas

```
frontend/
├── src/
│   ├── components/
│   │   ├── EventForm.tsx        # Formulário criar eventos
│   │   ├── EventFilters.tsx     # Filtros de data
│   │   └── EventList.tsx        # Tabela de eventos
│   ├── services/
│   │   └── api.ts               # Cliente Axios
│   ├── types/
│   │   └── event.ts             # Tipos TypeScript
│   ├── utils/
│   │   └── formatters.ts        # Formatação pt-BR
│   ├── App.tsx                  # Componente principal
│   ├── main.tsx                 # Entry point
│   └── index.css                # Estilos Tailwind
├── index.html
├── vite.config.ts               # Config Vite com proxy
├── tailwind.config.js
└── package.json
```

## Instalação

As dependências já foram instaladas. Se precisar reinstalar:

```bash
npm install
```

## Executar

### Pré-requisito: Backend deve estar rodando

O backend deve estar rodando em `http://localhost:3000`. Para iniciar o backend:

```bash
cd /home/victor/projects/directcash
npm run dev
```

### Iniciar Frontend

```bash
cd /home/victor/projects/directcash/frontend
npm run dev
```

A aplicação estará disponível em: `http://localhost:5173`

## Funcionalidades

### EventForm
- Criar eventos de pagamento ou upsell
- Validação HTML5
- Mensagens de sucesso/erro
- Loading states

### EventFilters
- Filtrar eventos por intervalo de datas
- Botão limpar filtros

### EventList
- Tabela responsiva com eventos
- Formatação pt-BR de valores (R$) e datas
- Loading e empty states
- Atualização automática após criar evento

## Proxy Vite

O Vite está configurado para fazer proxy de `/api` para `http://localhost:3000`, evitando problemas de CORS.

## Build para Produção

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

## Preview da Build

```bash
npm run preview
```
