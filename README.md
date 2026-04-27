# Conversor Frontend

Uma aplicação web para conversão de unidades de tempo, temperatura e moedas, com integração a API de câmbio em tempo real.

## 📋 Objetivo do Projeto

Este projeto é uma ferramenta interativa que permite o usuário realizar conversões entre diferentes unidades:
- **Tempo**: Conversão entre segundos, minutos e horas.
- **Temperatura**: Conversão entre Celsius, Fahrenheit e Kelvin
- **Moeda**: Conversão entre diferentes moedas com taxas de câmbio atualizadas em tempo real

O objetivo é proporcionar uma interface amigável e responsiva para realizar essas conversões de forma rápida e eficiente.

## 🏗️ Arquitetura e Stack

### Frontend Stack
- **Vue 3**: Framework JavaScript reativo para a construção da interface
- **Vite**: Build tool moderno com hot reload rápido para desenvolvimento
- **Vue Router**: Roteamento de páginas da aplicação
- **Pinia**: State management para gerenciamento de estado global
- **Axios**: Cliente HTTP para requisições à API de câmbio

### Arquitetura
```
conversor-frontend/
├── src/
│   ├── pages/
│   │   └── ConversorPage.vue       # Página principal com as abas de conversão
│   ├── services/
│   │   ├── currencyService.js      # Serviço para lógica de conversão de moedas
│   │   └── exchangeApi.js          # Configuração de cliente HTTP para API de câmbio
│   ├── router/
│   │   └── index.js                # Configuração de rotas
│   ├── stores/                     # Store Pinia para estado global
│   ├── App.vue                     # Componente raiz da aplicação
│   └── main.js                     # Ponto de entrada da aplicação
└── vite.config.js                  # Configuração do Vite
```

### Dependências Principais
- **vue**: ^3.5.32
- **vite**: ^8.0.8
- **vue-router**: ^5.0.4
- **pinia**: ^3.0.4
- **axios**: ^1.15.2

## 🚀 Acesso e Execução do Código

### Pré-requisitos
- Node.js versão ^20.19.0 ou >=22.12.0
- npm ou yarn

### Instalação

1. Clone ou acesse o repositório do projeto:
```sh
cd conversor-frontend
```

2. Instale as dependências:
```sh
npm install
```

### Desenvolvimento

Para executar a aplicação em modo desenvolvimento com hot-reload:
```sh
npm run dev
```

A aplicação estará disponível em `http://localhost:5173` (ou a porta indicada no terminal).

### Produção

Para compilar a aplicação para produção:
```sh
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

Para visualizar a build de produção localmente:
```sh
npm run preview
```

## 🛠️ Configuração do Ambiente

Crie um arquivo `.env.local` na raiz do projeto para configurar a URL da API:
```
VITE_API_URL=https://sua-api-de-cambio.com
```

## 📚 Ferramentas Recomendadas

### IDE
- [VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (desabilitar Vetur)

### Extensões do Navegador
- **Chrome/Edge**: [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- **Firefox**: [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

## 📖 Referências

- [Vite Configuration Reference](https://vite.dev/config/)
- [Vue 3 Documentation](https://vuejs.org/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vue Router Documentation](https://router.vuejs.org/)
