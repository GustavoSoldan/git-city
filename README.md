# Git City

Digite um usuário do GitHub e veja os repositórios dele como uma cidade 3D.

- **Altura:** commits (com token) ou tamanho do repositório (sem token)
- **Cor:** linguagem principal
- **Janelas acesas:** quão recente foi o último push

## Rodando

Dentro de `web`, copie `.env.example` para `.env` e rode:

```
npm install
npm run dev
```

Abra http://localhost:5173. A função de `web/api` roda junto, sem outro terminal.

Para a altura usar commits, crie um token no GitHub, sem nenhuma permissão marcada, e coloque em `GITHUB_TOKEN`, no `web/.env`. Depois reinicie o `npm run dev`.

## Caminho dos dados

`página → hooks/queries → src/api → /api/city (função) → GitHub`

- `web/api`: função serverless, a única parte que roda no servidor e conhece o token
- `web/src/api`: só a chamada HTTP, sem React
- `web/src/hooks/queries`: TanStack Query em volta das funções de `src/api`
- `web/src/pages` e `web/src/components`: usam os hooks, nunca a `src/api` direto
- `web/src/models`: tipos dos dados, usados pela função e pelas telas
- `web/src/lib`: regras sem tela, como a posição e a aparência dos prédios
