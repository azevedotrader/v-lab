# VLAB AI Backend - Vercel Serverless

Backend serverless para gerar sugestões inteligentes de títulos, corpos e destaques usando Claude API.

## Como fazer deploy na Vercel (em 2 minutos)

### Passo 1: Preparar o repositório Git
```bash
cd C:\Users\Gabi\Documents\Claude\Projects\V-LAB\api-backend
git init
git add .
git commit -m "Initial commit"
```

### Passo 2: Fazer upload para GitHub
1. Vai em https://github.com/new
2. Cria um repositório chamado `vlab-ai-backend`
3. Segue as instruções para fazer push do código local

### Passo 3: Deploy na Vercel
1. Vai em https://vercel.com/new
2. Clica em "Import Git Repository"
3. Seleciona o repositório `vlab-ai-backend`
4. Na seção "Environment Variables", adiciona:
   - **Name**: `CLAUDE_API_KEY`
   - **Value**: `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`
5. Clica "Deploy"

Pronto! Você vai receber um URL como: `https://vlab-ai-backend.vercel.app`

### Passo 4: Usar no HTML
Quando o deploy terminar, use essa URL no seu HTML para chamar a API:
```javascript
const response = await fetch('https://vlab-ai-backend.vercel.app/api/gerar-sugestao', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    titulo: 'Seu título aqui',
    corpo: 'Seu corpo aqui',
    tipo: 'titulo' // ou 'corpo' ou 'destaque'
  })
});
```

## Troubleshooting

Se receber erro 404:
- Verifique se o arquivo está em `api/gerar-sugestao.js`
- Confirme que o `vercel.json` está no root

Se receber erro de API key:
- Verifique se a environment variable `CLAUDE_API_KEY` foi adicionada na Vercel
- Confirme que a chave está correta (sem espaços extras)
