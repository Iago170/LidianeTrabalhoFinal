# 📘 Documentação Técnica

## Arquitetura da Aplicação

### Visão Geral

A aplicação segue uma arquitetura baseada em componentes React com gerenciamento de estado centralizado usando Redux Toolkit.

```
┌─────────────────────────────────────┐
│         React Application           │
├─────────────────────────────────────┤
│  Components Layer                   │
│  ├─ Pages (Smart Components)        │
│  ├─ Components (Presentational)     │
│  └─ Layout                          │
├─────────────────────────────────────┤
│  State Management (Redux)           │
│  ├─ Slices (Auth, Cart, etc)       │
│  └─ Store Configuration             │
├─────────────────────────────────────┤
│  Services & Utilities               │
│  ├─ API Services                    │
│  ├─ Helpers                         │
│  └─ Custom Hooks                    │
├─────────────────────────────────────┤
│  Data Persistence (LocalStorage)    │
└─────────────────────────────────────┘
```

## Redux Store Structure

### Slices

1. **authSlice**
   - Estado: `{ user, isAuthenticated }`
   - Actions: `login`, `logout`, `updateProfile`

2. **cartSlice**
   - Estado: `{ items: [] }`
   - Actions: `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`

3. **productsSlice**
   - Estado: `{ items: [], searchTerm: '' }`
   - Actions: `addProduct`, `updateProduct`, `deleteProduct`, `setSearchTerm`

4. **clientsSlice**
   - Estado: `{ items: [] }`
   - Actions: `addClient`, `updateClient`, `deleteClient`

5. **usersSlice**
   - Estado: `{ items: [] }`
   - Actions: `addUser`, `updateUser`, `deleteUser`

6. **themeSlice**
   - Estado: `{ mode: 'light' | 'dark' }`
   - Actions: `toggleTheme`, `setTheme`

## Fluxo de Dados

### Exemplo: Adicionar Produto ao Carrinho

```
User Action → Component → dispatch(addToCart) 
    ↓
Redux Store → Update State → Save to LocalStorage
    ↓
Components Re-render → UI Updates
```

## Rotas e Navegação

### Estrutura de Rotas

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/*" element={
      <AppLayout>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/clients" element={
          <ProtectedRoute>
            <Clients />
          </ProtectedRoute>
        } />
        <Route path="/users" element={
          <ProtectedRoute requireAdmin>
            <Users />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
      </AppLayout>
    } />
  </Routes>
</BrowserRouter>
```

### Proteção de Rotas

O componente `ProtectedRoute` verifica:
1. Se o usuário está autenticado
2. Se requer permissão de admin
3. Redireciona para `/login` se não autorizado

## Persistência de Dados

### LocalStorage Keys

| Key | Descrição | Estrutura |
|-----|-----------|-----------|
| `authState` | Estado de autenticação | `{ user, isAuthenticated }` |
| `products` | Lista de produtos | `Array<Product>` |
| `clients` | Lista de clientes | `Array<Client>` |
| `users` | Lista de usuários | `Array<User>` |
| `cart` | Itens do carrinho | `Array<CartItem>` |
| `theme` | Preferência de tema | `'light' | 'dark'` |

### Estrutura de Dados

#### Product
```typescript
{
  id: string,
  name: string,
  category: string,
  description: string,
  price: number,
  stock: number,
  image: string
}
```

#### Client
```typescript
{
  id: string,
  name: string,
  email: string,
  phone: string,
  cpf: string,
  address: string,
  avatar: string,
  active: boolean
}
```

#### User
```typescript
{
  id: string,
  name: string,
  email: string,
  password: string,
  role: 'admin' | 'user',
  photo: string
}
```

#### CartItem
```typescript
{
  id: string,
  title: string,
  price: number,
  image: string,
  quantity: number
}
```

## API Integration

### Fake Store API

Endpoint: `https://fakestoreapi.com`

#### Métodos Implementados

```javascript
// Buscar produtos
fetchProducts(limit = 5)
// GET /products?limit={limit}

// Buscar produto por ID
fetchProductById(id)
// GET /products/{id}
```

## Componentes Principais

### Layout Components

1. **AppLayout**
   - Header com menu e ações
   - Content area
   - Footer
   - CartDrawer

2. **Header**
   - Logo e navegação
   - Switch de tema
   - Badge do carrinho
   - Informações do usuário

### Feature Components

1. **ProductDrawer**
   - Formulário de produto
   - Validação de campos
   - Preview de imagem

2. **ClientDrawer**
   - Formulário de cliente
   - Validação de CPF/Email
   - Preview de avatar

3. **UserDrawer**
   - Formulário de usuário
   - Seletor de role
   - Validação de senha

4. **CartDrawer**
   - Lista de itens
   - Controle de quantidade
   - Cálculo de totais
   - Ações de checkout

### Protected Components

Componentes que requerem autenticação:
- `Clients`
- `Profile`

Componentes que requerem admin:
- `Users`
- CRUD de `Products`

## Custom Hooks

### useAuth

```javascript
const { user, isAuthenticated } = useAuth();
```

Retorna o estado de autenticação atual.

### useIsAdmin

```javascript
const isAdmin = useIsAdmin();
```

Verifica se o usuário é administrador.

## Utilitários

### helpers.js

```javascript
// Validação de email
validateEmail(email: string): boolean

// Formatação de preço
formatPrice(price: number): string

// Formatação de data
formatDate(date: Date): string

// Geração de ID único
generateId(): string
```

## Temas

### Configuração

```javascript
<ConfigProvider
  theme={{
    algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      colorPrimary: '#1890ff',
      borderRadius: 6,
    }
  }}
>
  <App />
</ConfigProvider>
```

### Cores Principais

| Cor | Valor | Uso |
|-----|-------|-----|
| Primary | #1890ff | Botões, links |
| Success | #52c41a | Ações positivas |
| Warning | #faad14 | Alertas |
| Error | #ff4d4f | Erros |
| Info | #1890ff | Informações |

## Performance

### Otimizações Implementadas

1. **Code Organization**
   - Componentes pequenos e reutilizáveis
   - Separação de concerns

2. **State Management**
   - Redux para estado global
   - LocalStorage para persistência

3. **Loading States**
   - Spinners durante carregamento
   - Feedback visual imediato

4. **Responsive Design**
   - Mobile-first approach
   - Breakpoints otimizados

## Segurança

### Considerações

1. **Autenticação**
   - Senhas armazenadas em texto puro (apenas para demo)
   - Em produção: usar bcrypt + JWT

2. **Validação**
   - Client-side validation
   - Em produção: adicionar server-side

3. **XSS Protection**
   - React escapa valores automaticamente
   - Evitar dangerouslySetInnerHTML

4. **CSRF Protection**
   - Não implementado (não há backend)
   - Em produção: usar tokens CSRF

## Testing

### Sugestões de Testes

1. **Unit Tests**
   - Redux reducers
   - Utility functions
   - Custom hooks

2. **Integration Tests**
   - Fluxos completos
   - Autenticação
   - CRUD operations

3. **E2E Tests**
   - User journeys
   - Navigation flows
   - Form submissions

### Ferramentas Recomendadas

- Jest para unit tests
- React Testing Library
- Cypress para E2E

## Deploy

### Build de Produção

```bash
npm run build
```

Gera pasta `dist/` otimizada.

### Variáveis de Ambiente

Criar arquivo `.env`:

```env
VITE_API_BASE_URL=https://fakestoreapi.com
VITE_APP_TITLE=Online Shop
```

### Plataformas Recomendadas

1. **Vercel**
   - Deploy automático
   - HTTPS gratuito
   - CDN global

2. **Netlify**
   - Continuous deployment
   - Form handling
   - Functions

3. **GitHub Pages**
   - Gratuito
   - Fácil configuração

## Troubleshooting

### Problemas Comuns

1. **LocalStorage não funciona**
   - Verificar cookies habilitados
   - Modo incógnito pode limitar

2. **API não carrega**
   - Verificar CORS
   - Verificar conectividade

3. **Estado não persiste**
   - Verificar Redux DevTools
   - Verificar LocalStorage

## Manutenção

### Atualizações Recomendadas

- Atualizar dependências mensalmente
- Revisar security advisories
- Manter documentação atualizada

### Logs e Debugging

```javascript
// Redux DevTools
window.__REDUX_DEVTOOLS_EXTENSION__

// Console logs
console.log('[Component]', data)
```

---

**Última Atualização: 02/12/2024**
