# Gerador de Carrosséis Virais — N8N + Puppeteer + IA

Gerador completo de carrosséis pra Instagram com 3 motores integrados:

1. **Carousel Generator** — IA escreve as copies + Puppeteer renderiza PNG
2. **Idea Generator** — IA brainstorma 10 ideias semanais pro seu nicho
3. **Trend Scanner** — coleta tendências dos seus competidores semanalmente

Baseado na engenharia reversa de **12 perfis** e **15 posts virais** (até 23,3 mil curtidas) — ver `Framework_Carrosseis_Virais.md` no V-LAB.

**Custo:** ~R$ 0,05–0,25 por carrossel (só LLM). Apify opcional pra trend scanning ~US$ 49/mês ou pode ser substituído por input manual.

---

## Arquitetura completa

```
┌─────────────────────────┐
│  Trend Scanner          │  ← roda toda segunda 07:00
│  (Apify scrape +        │
│   IA analisa tendências)│
└──────────┬──────────────┘
           ▼
   trends-cache.json
           ▼
┌─────────────────────────┐
│  Idea Generator         │  ← roda toda segunda 09:00
│  (IA gera 10 ideias)    │
└──────────┬──────────────┘
           ▼
   ideias-{data}.json + email pra você
           ▼
   [VOCÊ ESCOLHE 1 IDEIA]
           ▼
┌─────────────────────────┐
│  Carousel Generator     │  ← chama via webhook
│  (IA escreve copies +   │
│   Puppeteer renderiza)  │
└──────────┬──────────────┘
           ▼
   PNGs prontos + caption + hashtags
```

Tudo lê do mesmo `brand-config.json` — o seu **@, foto, logo, paleta e nicho** ficam num único arquivo.

---

## Estrutura do projeto

```
carousel-generator/
├── README.md                                        ← você está aqui
│
├── config/
│   └── brand-config.json                            ← ⭐ EDITE PRIMEIRO
│
├── templates/
│   ├── _brand-snippet.html                          ← branding reutilizável
│   ├── trader-dark.html                             ← Arquétipo D (sua referência)
│   ├── twitter-quote.html                           ← Arquétipo C
│   ├── minimalist.html                              ← Arquétipo A
│   └── editorial.html                               ← Arquétipo B
│
├── prompts/
│   ├── system-prompt.md                             ← prompt do Carousel Generator
│   ├── idea-generator-prompt.md                     ← prompt do Idea Generator
│   └── trend-scanner-prompt.md                      ← prompt do Trend Scanner
│
├── n8n-workflows/
│   ├── carousel-generator-workflow.json             ← gera carrossel sob demanda
│   ├── idea-generator-workflow.json                 ← brainstorm semanal
│   └── trend-scanner-workflow.json                  ← scrape competidores
│
├── puppeteer-service/
│   ├── server.js                                    ← microserviço HTML→PNG
│   └── package.json
│
└── examples/
    ├── 01-trader-dark-PREVIEW.html                  ← preview básico
    └── 02-trader-dark-COM-LOGO-PREVIEW.html         ← ⭐ preview com branding
```

---

## Setup passo a passo

### Passo 1 — Edite o brand-config.json (5 min)

Abre `config/brand-config.json` e troca:

```json
{
  "identidade": {
    "handle": "azevedotrader",                ← SEU @
    "nome_exibicao": "Azevedo",                ← SEU NOME
    "subtitulo_autor": "Trader | Mentor | SmartMoneyFlix",
    "foto_perfil_url": "https://i.imgur.com/REPLACE.jpg",  ← SUA FOTO
    "logo_url": "https://i.imgur.com/REPLACE_LOGO.png"     ← SEU LOGO
  },
  "competidores_para_monitorar": [
    "guilhermecardosox",
    "danielcarraretto",
    ...                                        ← AJUSTE SUA LISTA
  ]
}
```

> **Como hospedar foto/logo:** sobe no Imgur, ou usa o Cloudinary free, ou põe no seu próprio servidor. Precisa ser uma URL pública acessível pelo Puppeteer.

### Passo 2 — Sobe o microserviço Puppeteer no VPS

```bash
cd /opt/carousel-generator
# Copia o projeto pra cá via scp ou git clone
cd puppeteer-service
npm install
sudo apt-get install -y chromium-browser fonts-liberation libasound2 \
  libatk-bridge2.0-0 libgtk-3-0 libnss3 libxss1
sudo npm install -g pm2
pm2 start server.js --name puppeteer-render
pm2 save && pm2 startup
```

Teste: `curl http://localhost:3000/health` deve voltar `{"ok":true}`.

### Passo 3 — Importa os 3 workflows no N8N

1. **Carousel Generator** — `n8n-workflows/carousel-generator-workflow.json`
2. **Idea Generator** — `n8n-workflows/idea-generator-workflow.json`
3. **Trend Scanner** — `n8n-workflows/trend-scanner-workflow.json` (opcional, requer Apify)

Em cada workflow:
- Configure credencial OpenAI (ou Claude)
- Cole o conteúdo do `system-prompt.md`, `idea-generator-prompt.md` e `trend-scanner-prompt.md` no campo `system` do nó da IA
- Active o workflow

### Passo 4 — Copia templates pro VPS

```bash
mkdir -p /data/carousel-generator/{config,data,templates,output}
cp config/brand-config.json /data/carousel-generator/config/
cp templates/*.html /data/carousel-generator/templates/
chown -R node:node /data/carousel-generator
```

---

## Como usar

### Gerar 1 carrossel sob demanda (caminho rápido)

```bash
curl -X POST https://seu-n8n.com/webhook/carousel-generate \
  -H "Content-Type: application/json" \
  -d '{
    "tema": "Como usar Stop Loss para lucrar",
    "nicho": "trading",
    "objetivo": "educar",
    "arquetipo": "trader_dark",
    "n_slides_desejado": 5
  }'
```

A ferramenta:
1. Lê seu brand-config.json (pega @, foto, logo, paleta, tom de voz)
2. Pede pra IA escrever as copies de cada slide com hooks comprovados
3. Renderiza os slides em PNG via Puppeteer (com seu branding em todos)
4. Devolve os caminhos dos PNGs + caption + hashtags + palavra-trigger DM

### Receber 10 ideias semanais (automático)

O **Idea Generator** roda toda segunda às 09:00 sozinho. Ele:
- Lê seu nicho do brand-config
- Pega o histórico de posts recentes (`historico-recente.json`)
- Pega tendências dos competidores (`trends-cache.json`)
- Gera 10 ideias variadas com hook pré-formatado, arquétipo sugerido, potencial viral
- Te manda por email (ou WhatsApp se você trocar o último nó)

### Coletar tendências dos competidores (automático)

O **Trend Scanner** roda toda segunda às 07:00 (2h antes do Idea Generator).

**Opção A (paga):** Apify Instagram Profile Scraper (~US$ 49/mês ilimitado). Configure o token no nó `Apify — scrape perfil`.

**Opção B (grátis):** Substitua o nó Apify por um **Form Trigger** onde você cola manualmente os dados da semana. Toma 10 min/semana mas é grátis.

---

## Como personalizar os templates

### Mudar paleta de cores

Edite a seção `paleta_override` do `brand-config.json`:

```json
"paleta_override": {
  "trader_dark": {
    "bg": "#0A0A0A",
    "pos": "#00E676",   ← muda essa cor e o verde de TODOS os slides muda
    "neg": "#FF3D3D"
  }
}
```

### Mudar fonte

```json
"fontes_override": {
  "trader_dark": { "primaria": "Roboto", "secundaria": "Caveat" }
}
```

Use qualquer fonte do **Google Fonts** (grátis).

### Mudar densidade de informação por slide

Edite o `system-prompt.md` na seção REGRAS — você pode pedir slides mais "respiráveis" ou mais densos:

```markdown
### Densidade de texto:
- Mínima: máximo 8 palavras por slide
- Média: 12-25 palavras por slide
- Alta: até 60 palavras por slide
```

### Adicionar novo arquétipo visual

1. Crie `templates/meu-arquetipo.html`
2. Adiciona no `templateMap` do nó `Parse + dispatch slides` no carousel workflow
3. Adiciona em `paleta_override` e `fontes_override` do brand-config
4. Atualiza `system-prompt.md` mencionando o novo arquétipo

---

## Custos detalhados

| Item | Custo |
|------|-------|
| VPS (você já paga) | R$ 0 incremental |
| Puppeteer + Chromium | R$ 0 |
| Templates HTML + Google Fonts | R$ 0 |
| OpenAI GPT-4o-mini (Carousel + Idea + Trend) | ~R$ 0,10/carrossel + R$ 0,30/brainstorm semanal |
| Apify Instagram Scraper (opcional) | ~US$ 49/mês |
| **Custo mínimo (sem Apify)** | **~R$ 30/mês** pra 100 carrosséis + brainstorms |
| **Custo completo (com Apify)** | **~R$ 290/mês** completo |

---

## Próximas evoluções possíveis

- [ ] **UI Web** simples (Next.js) onde você seleciona ideia gerada e clica "Gerar carrossel"
- [ ] **Geração de imagens de fundo** (DALL-E ou Imagen) pro arquétipo Editorial quando precisa de foto cinematográfica
- [ ] **Postagem automática** via Meta Business API (exige aprovação de app)
- [ ] **Banco de carrosséis publicados** (Postgres) com métricas pós-publicação pra retroalimentar a IA
- [ ] **A/B testing** automático: 3 hooks diferentes do mesmo briefing
- [ ] **Aprendizado contínuo:** o que viralizou seu vai pro brand-config como referência interna

---

## Referências

- Framework completo: `../Framework_Carrosseis_Virais.md`
- Engenharia reversa: 12 perfis BR, 15 posts virais analisados
- Posts mais virais: @betoo_dias 23,3k likes, @danielcarraretto 14,3k likes (single slide), @thiago.nigro 8,3k likes
