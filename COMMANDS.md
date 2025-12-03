# 🚀 Comandos Rápidos - Online Shop

## Instalação e Configuração

```bash
# Instalar dependências
npm install

# Limpar cache e reinstalar
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Iniciar em porta específica
npm run dev -- --port 3001

# Abrir automaticamente no navegador
npm run dev -- --open
```

## Build e Deploy

```bash
# Build de produção
npm run build

# Preview do build
npm run preview

# Analisar bundle size
npm run build -- --stats
```

## Qualidade de Código

```bash
# Executar linter
npm run lint

# Corrigir problemas automaticamente
npm run lint -- --fix

# Verificar formatação
npx prettier --check "src/**/*.{js,jsx,css}"

# Formatar código
npx prettier --write "src/**/*.{js,jsx,css}"
```

## Testes (quando implementados)

```bash
# Executar todos os testes
npm test

# Executar testes em watch mode
npm test -- --watch

# Executar testes com coverage
npm test -- --coverage

# Executar testes E2E
npm run test:e2e
```

## Git

```bash
# Inicializar repositório
git init
git add .
git commit -m "feat: initial commit - projeto completo"

# Adicionar remote
git remote add origin https://github.com/seu-usuario/loja-online.git

# Push para GitHub
git push -u origin main

# Criar nova branch
git checkout -b feature/nova-funcionalidade

# Merge branch
git checkout main
git merge feature/nova-funcionalidade
```

## Gerenciamento de Dependências

```bash
# Verificar dependências desatualizadas
npm outdated

# Atualizar dependências
npm update

# Atualizar dependência específica
npm update antd

# Instalar dependência específica
npm install package-name@version

# Remover dependência
npm uninstall package-name

# Auditar segurança
npm audit

# Corrigir vulnerabilidades
npm audit fix
```

## Dados e LocalStorage

```bash
# Abrir console do navegador e executar:

# Limpar todos os dados
localStorage.clear()

# Ver todos os dados
Object.keys(localStorage).forEach(key => {
  console.log(key, localStorage.getItem(key))
})

# Limpar dados específicos
localStorage.removeItem('products')
localStorage.removeItem('cart')

# Popular com dados de exemplo (no console do navegador)
// Importar e executar seedDatabase() do arquivo seedData.js
```

## Comandos do Sistema (Windows PowerShell)

```powershell
# Ver estrutura de pastas
tree /F src

# Contar linhas de código
Get-ChildItem -Recurse -Include *.jsx,*.js,*.css | Get-Content | Measure-Object -Line

# Buscar texto em arquivos
Get-ChildItem -Recurse -Include *.jsx | Select-String "useState"

# Abrir VS Code
code .

# Abrir no navegador
start http://localhost:3000
```

## Debug

```bash
# Modo debug do Node
node --inspect node_modules/.bin/vite

# Com breakpoints
node --inspect-brk node_modules/.bin/vite

# Variáveis de ambiente debug
DEBUG=* npm run dev
```

## Performance

```bash
# Analisar bundle
npm run build
npx vite-bundle-visualizer

# Lighthouse
lighthouse http://localhost:3000 --view

# Analisar performance
npx @next/bundle-analyzer
```

## Docker (opcional)

```bash
# Build da imagem
docker build -t loja-online .

# Executar container
docker run -p 3000:3000 loja-online

# Docker Compose
docker-compose up
```

## Úteis

```bash
# Versão do Node
node --version

# Versão do npm
npm --version

# Listar scripts disponíveis
npm run

# Ajuda de comando específico
npm run dev --help

# Informações do pacote
npm info antd

# Abrir documentação
npm docs react

# Abrir repositório no GitHub
npm repo react
```

## Deploy Rápido

### Vercel
```bash
npm install -g vercel
vercel login
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

### GitHub Pages
```bash
npm run build
npx gh-pages -d dist
```

## Troubleshooting

```bash
# Porta em uso
# Windows: netstat -ano | findstr :3000
# Linux/Mac: lsof -i :3000

# Matar processo na porta
# Windows: taskkill /PID <PID> /F
# Linux/Mac: kill -9 <PID>

# Limpar cache do npm
npm cache clean --force

# Verificar integridade
npm ci

# Reinstalar node_modules
rm -rf node_modules
npm install
```

## Atalhos VS Code

```
Ctrl+P          - Quick Open (buscar arquivo)
Ctrl+Shift+P    - Command Palette
Ctrl+B          - Toggle Sidebar
Ctrl+`          - Toggle Terminal
Ctrl+/          - Comentar linha
Alt+↑↓          - Mover linha
Shift+Alt+↑↓    - Copiar linha
Ctrl+D          - Selecionar próxima ocorrência
Ctrl+F          - Buscar
Ctrl+H          - Substituir
F2              - Renomear símbolo
F12             - Ir para definição
```

## Atalhos do Navegador (DevTools)

```
F12             - Abrir DevTools
Ctrl+Shift+C    - Inspecionar elemento
Ctrl+Shift+J    - Console
Ctrl+Shift+M    - Toggle device toolbar
Ctrl+R          - Recarregar
Ctrl+Shift+R    - Hard reload
Ctrl+Shift+Delete - Limpar dados
```

## NPM Scripts Personalizados (adicionar ao package.json)

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext js,jsx",
    "lint:fix": "eslint . --ext js,jsx --fix",
    "format": "prettier --write \"src/**/*.{js,jsx,css}\"",
    "clean": "rm -rf dist node_modules",
    "reinstall": "npm run clean && npm install",
    "analyze": "vite-bundle-visualizer"
  }
}
```

---

**💡 Dica**: Adicione este arquivo aos favoritos do navegador para consulta rápida!
