# Modo Manual — exemplos de payload

> Pra quando você quer escrever o texto VOCÊ MESMO, sem IA. Endpoint: `POST /webhook/carousel-manual-render`

---

## Exemplo 1 — Carrossel minimalista 5 slides (texto seu, tamanho auto)

```bash
curl -X POST https://seu-n8n.com/webhook/carousel-manual-render \
  -H "Content-Type: application/json" \
  -d '{
    "arquetipo": "minimalist",
    "slides": [
      {
        "tipo": "capa",
        "titulo_html": "3 sinais de <span class=\"hl\">manipulação</span> que ninguém te conta",
        "subtitulo": "(e que estão acontecendo no seu gráfico agora)"
      },
      {
        "tipo": "conteudo",
        "titulo_html": "Stop em <span class=\"hl\">topo redondo</span> bem visível",
        "subtitulo": "(quanto mais óbvio, mais o smart money vai buscar)"
      },
      {
        "tipo": "conteudo",
        "titulo_html": "Romper, <span class=\"hl\">voltar</span> e prosseguir",
        "subtitulo": "(o famoso fakeout que pega 95% dos traders)"
      },
      {
        "tipo": "conteudo",
        "titulo_html": "Volume <span class=\"hl\">explode</span> sem motivo aparente",
        "subtitulo": "(institucional posicionando antes do movimento)"
      },
      {
        "tipo": "cta",
        "titulo_html": "Comenta <span class=\"hl\">SMART</span> que eu te mando o checklist no direct"
      }
    ]
  }'
```

---

## Exemplo 2 — Forçar tamanho de fonte específico em 1 slide

Quando o auto-fit (baseado em palavras) não fica do jeito que você quer, você sobrescreve com `title_size_class`:

```bash
curl -X POST ... -d '{
  "arquetipo": "minimalist",
  "slides": [
    {
      "tipo": "capa",
      "titulo_html": "<span class=\"hl\">SMART MONEY</span>",
      "title_size_class": "xl"           ← força 160px mesmo sendo 2 palavras
    },
    {
      "tipo": "conteudo",
      "titulo_html": "Análise técnica profunda do método ICT aplicado ao mini índice",
      "title_size_class": "sm"           ← força 85px pra caber título longo
    }
  ]
}'
```

**Classes disponíveis:** `xl` (160px) · `lg` (130px) · `md` (105px) · `sm` (85px) · `xs` (70px)

---

## Exemplo 3 — Trocar tema só pra esse carrossel

Sem mexer no `brand-config.json` global:

```bash
curl -X POST ... -d '{
  "arquetipo": "minimalist",
  "tema_override": "noir_premium",     ← troca de tema só pra esse post
  "slides": [
    {
      "tipo": "capa",
      "titulo_html": "Day trade não é <span class=\"hl\">profissão</span>. É leitura de fluxo.",
      "subtitulo": "(reflexão depois de 9 anos no mercado)"
    }
  ]
}'
```

---

## Exemplo 4 — Tamanho 100% custom em pixels

Quando nem as 5 classes te atendem, você define o pixel exato no `brand-config.json` overrides:

```json
"overrides_globais": {
  "tamanhos_titulo": {
    "xl": 200,    ← gigante (era 160)
    "lg": 165,    ← maior que default
    "md": 130,
    "sm": 100,
    "xs": 80
  }
}
```

Isso vale pra TODOS os carrosséis gerados depois, em qualquer modo (manual ou IA).

---

## Exemplo 5 — Workflow recomendado (IA gera, você revisa, manual renderiza)

1. Chama `POST /webhook/carousel-generate` (com IA) com `dry_run: true` → retorna o JSON sem renderizar
2. Você abre o JSON, edita o que quiser (mudar palavra, ajustar size, trocar pílula de palavra)
3. Manda o JSON editado pro `POST /webhook/carousel-manual-render` → renderiza

Esse é o fluxo de "humano no loop" — IA escreve o draft, você refina, ferramenta renderiza.

---

## Tags HTML disponíveis dentro de `titulo_html`

| Tag | Efeito |
|---|---|
| `<span class="hl">palavra</span>` | Pílula amarela (ou cor do tema) atrás da palavra |
| `<span class="hl-red">palavra</span>` | Pílula vermelha |
| `<span class="hl-green">palavra</span>` | Pílula verde |
| `<span class="red">palavra</span>` | Texto vermelho (sem pílula) |
| `<em>palavra</em>` | Itálico (útil pra estética editorial) |
| `<br>` | Quebra de linha forçada |

**Dica:** sempre cole 1 (no máximo 2) palavras dentro de `<hl>`. Mais que isso polui visualmente.
