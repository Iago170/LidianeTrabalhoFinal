# 🤝 Guia de Contribuição

Obrigado por considerar contribuir para o projeto Online Shop! Este documento fornece diretrizes para contribuições.

## Como Contribuir

### 1. Fork do Projeto
```bash
# Clone seu fork
git clone https://github.com/seu-usuario/loja-online.git
cd loja-online
```

### 2. Crie uma Branch
```bash
git checkout -b feature/nova-funcionalidade
# ou
git checkout -b fix/correcao-bug
```

### 3. Faça suas Alterações

Siga as convenções do projeto:
- Use nomes descritivos para variáveis e funções
- Adicione comentários quando necessário
- Mantenha o código limpo e organizado
- Siga o padrão ESLint configurado

### 4. Teste suas Alterações
```bash
npm run dev
# Teste todas as funcionalidades afetadas
```

### 5. Commit suas Alterações

Use mensagens de commit claras e descritivas:
```bash
git commit -m "feat: adiciona filtro de produtos por categoria"
git commit -m "fix: corrige bug no carrinho de compras"
git commit -m "docs: atualiza documentação do README"
```

### 6. Push para o GitHub
```bash
git push origin feature/nova-funcionalidade
```

### 7. Abra um Pull Request

Descreva suas alterações detalhadamente:
- O que foi alterado
- Por que foi alterado
- Como testar as alterações
- Screenshots (se aplicável)

## Padrões de Código

### JavaScript/React
- Use componentes funcionais
- Prefira hooks ao invés de classes
- Use destructuring quando possível
- Evite código duplicado

### CSS
- Use classes descritivas
- Mantenha consistência com o tema
- Considere responsividade
- Use variáveis CSS quando possível

### Commits
Siga o padrão Conventional Commits:
- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Documentação
- `style`: Formatação
- `refactor`: Refatoração
- `test`: Testes
- `chore`: Manutenção

## Reportar Bugs

Ao reportar um bug, inclua:
- Descrição clara do problema
- Passos para reproduzir
- Comportamento esperado
- Comportamento atual
- Screenshots (se aplicável)
- Ambiente (navegador, sistema operacional)

## Sugerir Melhorias

Sugestões são bem-vindas! Inclua:
- Descrição da melhoria
- Benefícios esperados
- Possível implementação
- Mockups (se aplicável)

## Código de Conduta

- Seja respeitoso com todos os contribuidores
- Aceite críticas construtivas
- Foque no que é melhor para o projeto
- Seja profissional e cortês

## Dúvidas?

Abra uma issue com a tag `question` ou entre em contato através do repositório.

---

**Obrigado por contribuir! 🎉**
