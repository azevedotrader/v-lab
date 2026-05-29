# VLAB · Estúdio editorial @azvdou

Ferramenta completa de criação e gestão de conteúdo viral pra Instagram. Carrosséis, Reels, brainstorm de ideias, métricas de performance e replicação de vencedores.

---

## 🚀 Como rodar (3 passos)

### Pré-requisito
Node.js 18+ instalado ([download aqui](https://nodejs.org)).

### 1. Instalar dependências
Abra o terminal **dentro da pasta `app/`** e rode:

```bash
npm install
```

Vai instalar React, Vite e o lucide-react. Demora ~30 segundos na primeira vez.

### 2. Rodar a ferramenta
```bash
npm run dev
```

Abre automaticamente em `http://localhost:5173`. Pronto.

### 3. Build de produção (opcional)
Pra publicar online:

```bash
npm run build
```

Gera os arquivos estáticos em `dist/` que podem ser hospedados em qualquer lugar (Vercel, Netlify, seu próprio VPS).

---

## 📁 Estrutura

```
app/
├── package.json        ← dependências
├── vite.config.js      ← config do Vite
├── index.html          ← HTML root
├── VLAB.jsx            ← componente principal (a ferramenta inteira)
├── src/
│   └── main.jsx        ← entry point que renderiza o VLAB
└── README.md           ← você está aqui
```

A **lógica completa da ferramenta** está em `VLAB.jsx`. Edite esse arquivo pra customizar.

---

## ⚙️ Configuração da sua marca

1. Abra a ferramenta (`npm run dev`)
2. Vá na aba **Config** (ícone de engrenagem no header)
3. Em "Sua marca", clique em **Subir arquivo** e selecione sua foto de perfil — OU cole uma URL pública
4. Edite handle, nome, subtítulo e bio
5. As mudanças salvam automaticamente no localStorage do navegador
6. **Sua foto vai aparecer em TODOS os slides gerados a partir dali**

---

## 🎨 Como funciona

A VLAB tem 5 abas:

| Aba | Função |
|---|---|
| **Criar** | Gera carrossel ou reel — escolhe arquétipo visual + tema (cor/fonte) + tipo (Hybrid/Contrarian/Educacional/etc) + tom de voz + CTA |
| **Ideias** | Brainstorm de 10 temas calibrados pro seu nicho com hook + arquétipo + potencial viral estimado |
| **Performance** | Métricas dos posts publicados + insights da IA detectando padrões vencedores + botão "Replicar" |
| **Biblioteca** | Carrosséis e reels já gerados (pronto / rascunho) |
| **Config** | Branding (foto + handle), voice memory, integrações N8N/OpenAI/Meta/Apify |

---

## 🔌 Plugar com IA real (em vez do mock atual)

Hoje a aba **Criar** usa um mock (slides pré-definidos). Pra plugar com IA real:

1. No final do `VLAB.jsx`, encontre a função `gerarMockSlides`
2. Substitua por uma chamada `fetch` ao seu webhook do N8N:

```js
async function gerarSlidesViaIA(tema, briefing) {
  const response = await fetch('https://seu-n8n.com/webhook/carousel-generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(briefing),
  });
  return response.json();
}
```

3. No componente `TabCriar`, troca:
```js
setSlides(gerarMockSlides(tema, numSlides, ctaProduto));
```
por:
```js
const result = await gerarSlidesViaIA(tema, { tipo, arquetipo, temaVisual, tomVoz, ctaTipo, ctaProduto, numSlides });
setSlides(result.slides);
```

Tudo o mais (renderização, edição, export) já funciona.

---

## 📦 Próximas evoluções (já mapeadas)

- [ ] Plugar IA real via N8N webhook
- [ ] Export PNG dos slides via html2canvas
- [ ] Plugar Meta Insights API pra puxar métricas reais (hoje é mock)
- [ ] Plugar Apify Instagram Scraper pro Trend Scanner
- [ ] Postagem automática via Meta Business API

---

## 💡 Tips

- **Voice memory**: a IA lembra dos seus ajustes de tom. Quanto mais você usa e refina, mais "azvdou" fica
- **Hybrid mode**: combina hook emocional (reach) + termo técnico (autoridade) — é o default
- **8 temas customizáveis**: Amarelo Clássico (default), Neon Lime, Trader Money Green, Rosa Atenção, Laranja Editorial, Ciano Elétrico, Vermelho Urgência, Noir Premium
- **4 arquétipos visuais**: Minimalist Clean, Trader Dark, Twitter Quote, Editorial Premium

---

Built by Claude para @azvdou.
