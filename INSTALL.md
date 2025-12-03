# 📋 Guia de Instalação e Execução

## Pré-requisitos

Certifique-se de ter instalado:
- **Node.js** (versão 16 ou superior) - [Download](https://nodejs.org/)
- **npm** (vem com Node.js) ou **yarn**
- Editor de código (recomendado: VS Code)

## Passo a Passo

### 1. Verificar instalações

```bash
node --version
npm --version
```

### 2. Clonar ou baixar o projeto

Se estiver no GitHub:
```bash
git clone https://github.com/seu-usuario/loja-online.git
cd loja-online
```

Ou extrair o arquivo ZIP e navegar até a pasta.

### 3. Instalar dependências

```bash
npm install
```

Este comando instalará todas as dependências necessárias:
- React
- Vite
- Redux Toolkit
- Ant Design
- React Router DOM
- Axios

### 4. Executar em modo de desenvolvimento

```bash
npm run dev
```

A aplicação abrirá automaticamente em: `http://localhost:3000`

### 5. Credenciais de acesso

Para fazer login use:
```
Email: admin@loja.com
Senha: admin123
```

## Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview

# Linter
npm run lint
```

## Estrutura de Navegação

- **/** - Home com produtos da API
- **/products** - Gerenciamento de produtos
- **/clients** - Gerenciamento de clientes (requer login)
- **/users** - Gerenciamento de usuários (requer admin)
- **/profile** - Perfil do usuário (requer login)
- **/login** - Página de autenticação

## Funcionalidades Principais

### 🏠 Home
- Visualize 5 produtos da Fake Store API
- Adicione produtos ao carrinho com o botão "Buy"

### 🛍️ Products
- Veja todos os produtos cadastrados
- Busque por nome
- **Admin**: Adicione, edite e exclua produtos

### 👥 Clients
- Gerencie clientes cadastrados
- Adicione novos clientes
- Edite informações
- Exclua clientes

### 👤 Users (Admin apenas)
- Gerencie usuários do sistema
- Crie novos usuários
- Defina permissões (Admin/User)

### 🛒 Carrinho
- Clique no ícone do carrinho no header
- Ajuste quantidades
- Remova itens
- Finalize compras

### 🎨 Tema
- Alterne entre claro/escuro com o switch no header

## Problemas Comuns

### Porta 3000 já em uso
Se a porta 3000 estiver ocupada, edite `vite.config.js`:
```js
server: {
  port: 3001, // ou outra porta
  open: true
}
```

### Erro ao instalar dependências
Limpe o cache e reinstale:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Erros de permissão (Windows)
Execute o terminal como Administrador

### LocalStorage não funciona
Certifique-se de que os cookies estão habilitados no navegador

## Dicas de Uso

1. **Primeiro Acesso**: Faça login com as credenciais admin
2. **Cadastre Produtos**: Vá em Products e adicione alguns produtos
3. **Teste o Carrinho**: Adicione produtos e finalize uma compra
4. **Crie Usuários**: Como admin, crie usuários com diferentes permissões
5. **Edite Perfil**: Acesse seu perfil e personalize suas informações

## Deploy

Para fazer deploy da aplicação:

```bash
# Build de produção
npm run build

# A pasta 'dist' conterá os arquivos otimizados
```

Faça upload da pasta `dist` para serviços como:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

## Suporte

Para dúvidas ou problemas:
1. Verifique a documentação no README.md
2. Consulte a documentação oficial das tecnologias
3. Abra uma issue no GitHub

---

**Desenvolvido com ❤️ usando React + Vite + Ant Design**
