# 🛒 Online Shop - Loja Virtual Completa

![React](https://img.shields.io/badge/React-18.2.0-blue.svg)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646CFF.svg)
![Ant Design](https://img.shields.io/badge/Ant%20Design-5.12.0-0170FE.svg)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.0.0-764ABC.svg)

Uma aplicação completa de loja virtual desenvolvida com React, Redux Toolkit, Ant Design e integração com a Fake Store API. O projeto implementa funcionalidades avançadas como autenticação, carrinho de compras, CRUD completo de produtos/clientes/usuários, tema claro/escuro e design responsivo.

## 📋 Sumário

- [Objetivo](#-objetivo)
- [Tecnologias](#-tecnologias)
- [Funcionalidades](#-funcionalidades)
- [Instalação](#-instalação)
- [Como Rodar](#-como-rodar)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Páginas e Componentes](#-páginas-e-componentes)
- [Autenticação](#-autenticação)
- [Persistência de Dados](#-persistência-de-dados)
- [Responsividade](#-responsividade)
- [Prints](#-prints)
- [Critérios Atendidos](#-critérios-atendidos)

## 🎯 Objetivo

Construir uma aplicação React completa que integra todas as funcionalidades de uma loja online moderna, incluindo:
- Catálogo de produtos com integração à API externa
- Sistema completo de autenticação e autorização
- Carrinho de compras funcional
- Gerenciamento de produtos, clientes e usuários
- Tema claro/escuro
- Design responsivo para todos os dispositivos

## 🚀 Tecnologias

- **React 18.2.0** - Biblioteca JavaScript para interfaces
- **Vite 5.0.8** - Build tool moderna e rápida
- **Redux Toolkit 2.0.0** - Gerenciamento de estado global
- **Ant Design 5.12.0** - Biblioteca de componentes UI
- **React Router DOM 6.20.0** - Roteamento da aplicação
- **Axios 1.6.0** - Cliente HTTP para requisições
- **LocalStorage** - Persistência de dados no navegador

## ✨ Funcionalidades

### 📱 HomePage
- Exibe 5 produtos da Fake Store API
- Cards com imagem, nome, avaliação e preço
- Botão "Buy" para adicionar ao carrinho
- Design responsivo e atraente

### 🛍️ Products
- Lista completa de produtos cadastrados
- Busca por nome em tempo real
- Formulário de cadastro de produtos
- Edição via Drawer com dados preenchidos
- Exclusão com confirmação (Popconfirm)
- Botão "Buy" para adicionar ao carrinho
- Gerenciamento de estoque
- Acesso restrito ao CRUD para administradores

### 👥 Clients
- Lista de clientes com avatar
- Cadastro completo com validação
- Edição de informações
- Controle de status (Ativo/Inativo)
- Exclusão com confirmação
- Acesso restrito para usuários logados

### 👤 Users
- Gerenciamento completo de usuários
- Criação de contas com diferentes permissões
- Edição de dados de usuários
- Controle de função (Admin/User)
- Exclusão (exceto próprio usuário)
- Acesso exclusivo para administradores

### 🛒 Carrinho de Compras
- Adicionar produtos ao carrinho
- Controle de quantidade de cada item
- Cálculo automático do total
- Remover itens individuais
- Limpar carrinho completo
- Finalizar compra com mensagem de sucesso
- Persistência no LocalStorage
- Badge com contador no header

### 🔐 Autenticação
- Página de login com validação
- Mensagens de erro para credenciais inválidas
- Persistência de sessão no LocalStorage
- Logout com limpeza de dados
- Exibição do usuário logado no header
- Controle de acesso por páginas
- Rotas protegidas com redirecionamento

### 👤 Perfil do Usuário
- Visualização de dados do usuário
- Edição de informações pessoais
- Histórico de compras
- Avatar personalizável

### 🎨 Tema
- Alternância entre tema claro e escuro
- Switch no header para mudança rápida
- Persistência da preferência
- Transições suaves entre temas

### 📱 Responsividade
- Design adaptável para desktop, tablet e mobile
- Menu responsivo
- Tabelas com scroll horizontal
- Cards que se ajustam ao tamanho da tela

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/loja-online.git

# Entre no diretório
cd loja-online

# Instale as dependências
npm install
```

## 🎮 Como Rodar

```bash
# Modo de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

A aplicação estará disponível em: `http://localhost:3000`

## 📁 Estrutura do Projeto

```
loja-online/
├── public/
├── src/
│   ├── api/
│   │   └── fakeStoreApi.js          # Integração com API externa
│   ├── components/
│   │   ├── Cart/
│   │   │   ├── CartDrawer.jsx       # Componente do carrinho
│   │   │   └── CartDrawer.css
│   │   ├── Clients/
│   │   │   └── ClientDrawer.jsx     # Form de cliente
│   │   ├── Layout/
│   │   │   ├── Layout.jsx           # Layout principal
│   │   │   └── Layout.css
│   │   ├── Products/
│   │   │   └── ProductDrawer.jsx    # Form de produto
│   │   ├── ProtectedRoute/
│   │   │   └── ProtectedRoute.jsx   # Proteção de rotas
│   │   └── Users/
│   │       └── UserDrawer.jsx       # Form de usuário
│   ├── hooks/
│   │   └── useAuth.js               # Hook de autenticação
│   ├── pages/
│   │   ├── Home/
│   │   │   ├── Home.jsx             # Página inicial
│   │   │   └── Home.css
│   │   ├── Products/
│   │   │   ├── Products.jsx         # Página de produtos
│   │   │   └── Products.css
│   │   ├── Clients/
│   │   │   ├── Clients.jsx          # Página de clientes
│   │   │   └── Clients.css
│   │   ├── Users/
│   │   │   ├── Users.jsx            # Página de usuários
│   │   │   └── Users.css
│   │   ├── Login/
│   │   │   ├── Login.jsx            # Página de login
│   │   │   └── Login.css
│   │   └── Profile/
│   │       ├── Profile.jsx          # Página de perfil
│   │       └── Profile.css
│   ├── store/
│   │   ├── index.js                 # Configuração do store
│   │   ├── authSlice.js             # State de autenticação
│   │   ├── cartSlice.js             # State do carrinho
│   │   ├── clientsSlice.js          # State de clientes
│   │   ├── productsSlice.js         # State de produtos
│   │   ├── themeSlice.js            # State do tema
│   │   └── usersSlice.js            # State de usuários
│   ├── utils/
│   │   └── helpers.js               # Funções auxiliares
│   ├── App.jsx                      # Componente raiz
│   ├── App.css
│   ├── main.jsx                     # Entry point
│   └── index.css
├── .eslintrc.cjs
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 📄 Páginas e Componentes

### Páginas Principais

1. **Home** (`/`)
   - Exibe produtos da Fake Store API
   - Acesso público
   - Cards de produtos com botão Buy

2. **Products** (`/products`)
   - Gerenciamento completo de produtos
   - Acesso público para visualização
   - CRUD restrito a administradores

3. **Clients** (`/clients`)
   - Gerenciamento de clientes
   - Acesso restrito a usuários logados

4. **Users** (`/users`)
   - Gerenciamento de usuários
   - Acesso exclusivo para administradores

5. **Login** (`/login`)
   - Autenticação de usuários
   - Acesso público

6. **Profile** (`/profile`)
   - Perfil do usuário
   - Acesso restrito a usuários logados

### Componentes Principais

- **Layout**: Header com menu, logo, carrinho e controle de tema
- **CartDrawer**: Drawer lateral com carrinho de compras
- **ProductDrawer**: Formulário de cadastro/edição de produtos
- **ClientDrawer**: Formulário de cadastro/edição de clientes
- **UserDrawer**: Formulário de cadastro/edição de usuários
- **ProtectedRoute**: Componente para proteger rotas

## 🔐 Autenticação

### Credenciais Padrão

```
Email: admin@loja.com
Senha: admin123
```

### Níveis de Acesso

- **Público**: Home, Products (visualização), Login
- **Usuário Logado**: Clients, Profile, Carrinho
- **Administrador**: Users, Products (CRUD completo)

### Fluxo de Autenticação

1. Usuário acessa página de login
2. Insere credenciais (email e senha)
3. Sistema valida contra usuários no LocalStorage
4. Se válido, cria sessão e redireciona para home
5. Token de sessão salvo no LocalStorage
6. Rotas protegidas verificam autenticação
7. Logout limpa sessão e redireciona para login

## 💾 Persistência de Dados

Todos os dados são persistidos no **LocalStorage** do navegador:

- `authState`: Estado de autenticação
- `products`: Lista de produtos cadastrados
- `clients`: Lista de clientes
- `users`: Lista de usuários
- `cart`: Itens do carrinho
- `theme`: Preferência de tema

Os dados são automaticamente carregados ao iniciar a aplicação e salvos a cada modificação.

## 📱 Responsividade

A aplicação é totalmente responsiva e se adapta a diferentes tamanhos de tela:

### Desktop (> 1200px)
- Layout completo com sidebar
- Tabelas com todas as colunas
- Cards em grade de 6 colunas

### Tablet (768px - 1200px)
- Menu adaptado
- Tabelas com scroll horizontal
- Cards em grade de 3-4 colunas

### Mobile (< 768px)
- Menu hamburguer
- Tabelas simplificadas
- Cards em grade de 1-2 colunas
- Formulários em tela cheia

## 📸 Prints

> **Sugestão de Prints para Documentação:**
> 
> 1. Home page com produtos da API
> 2. Página Products com lista e busca
> 3. Drawer de cadastro/edição de produto
> 4. Página Clients com lista de clientes
> 5. Carrinho de compras aberto
> 6. Página de login
> 7. Perfil do usuário
> 8. Tema dark ativado
> 9. Versão mobile

## ✅ Critérios Atendidos

### Funcionalidades Básicas (3 pontos)
- ✅ HomePage com 5 produtos da Fake Store API
- ✅ Products com lista, busca e cadastro
- ✅ Clients com CRUD completo

### Edição e Exclusão (1 ponto)
- ✅ Botão Edit abrindo Drawer preenchido
- ✅ Botão Delete com Popconfirm
- ✅ Atualização via Redux + LocalStorage

### Carrinho de Compras (3 pontos)
- ✅ Botão Buy adicionando ao carrinho
- ✅ Lista de itens com quantidade e valores
- ✅ Cálculo de total
- ✅ Remover itens individuais
- ✅ Limpar carrinho
- ✅ Finalizar compra
- ✅ Persistência no LocalStorage

### Navegação (1 ponto)
- ✅ Menu fixo com Ant Design Layout
- ✅ Rotas funcionais com React Router
- ✅ Transições suaves entre páginas

### Uso de Tecnologias (1 ponto)
- ✅ Hooks personalizados (useAuth)
- ✅ LocalStorage para persistência
- ✅ Ant Design em toda aplicação
- ✅ Redux Toolkit para estado global

### Qualidade Visual (1 ponto)
- ✅ Design consistente e profissional
- ✅ Tema claro/escuro funcional
- ✅ Responsividade completa
- ✅ Transições e animações

### Sistema de Autenticação (Bônus)
- ✅ Login e logout funcionais
- ✅ CRUD de usuários completo
- ✅ Página de perfil
- ✅ Controle de acesso por nível
- ✅ Rotas protegidas
- ✅ Mensagens de erro apropriadas

## 🎓 Observações

- Projeto desenvolvido para fins educacionais
- Utiliza Fake Store API para produtos externos
- Dados salvos apenas no navegador (LocalStorage)
- Para uso em produção, implementar backend real
- Adicionar validações mais robustas
- Implementar testes unitários e E2E

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais.

## 👥 Autor

Desenvolvido como projeto final da disciplina.

---

**⭐ Se este projeto foi útil, considere dar uma estrela no GitHub!**
