# Guia de Feedback — como ensinar a ferramenta a falar como você

A ferramenta agora tem **memória persistente** (`config/voice-memory.json`). Cada vez que você dá feedback, ela aprende e a próxima geração já vem mais calibrada.

---

## Como dar feedback (2 jeitos)

### Jeito 1 — via webhook (curl/Postman)

```bash
curl -X POST https://seu-n8n.com/webhook/voice-feedback \
  -H "Content-Type: application/json" \
  -d '{
    "feedback_em_texto": "Cara, gostei do carrossel mas a palavra liquidez tá batida. Prefiro liquidação institucional. E o CTA de 7 passos é fraco — fala em 12 padrões que parece mais robusto."
  }'
```

A IA processa, extrai aprendizados, atualiza o `voice-memory.json` e responde:

```json
{
  "sucesso": true,
  "patches_aplicados": 3,
  "nova_versao": 2,
  "resumo": "Captei 3 ajustes: 1. Adicionei 'liquidação institucional'... 2. ...",
  "proxima_geracao_ja_vai_usar": true
}
```

### Jeito 2 — editar manualmente o `voice-memory.json`

Se você tá no VPS, abre o arquivo direto e edita. Útil pra ajustes precisos ou correções.

---

## Tipos de feedback que funcionam bem

### ✅ Bom feedback (estruturado, específico)

> "Não usa mais 'liquidez' isolado. Prefiro 'liquidação institucional' ou 'caça aos stops'. Liquidez sozinho ficou batido."

> "O CTA 'comenta MÉTODO' tá ok mas a entrega tem que ser nomeada. Substitui por 'PDF: 12 padrões de stop hunt' que é mais concreto."

> "Frases tipo 'jornada do trader' não são minhas. Risca isso da memória. Eu falo em 'evolução técnica' ou 'consistência'."

> "Esse hook de 'paradoxo cognitivo' funcionou bem. Esse template ficou aprovado pra eu reusar."

### ❌ Feedback que NÃO funciona

> "Ficou bom" — sem aprendizado extraível

> "Não gostei" — sem direção do que ajustar

> "Tá tudo errado" — IA não sabe o que mudar

---

## Categorias de aprendizado (o que a IA captura)

| Categoria | O que vai pra memória |
|---|---|
| **Termos preferidos** | Palavras técnicas que você usa |
| **Termos a evitar** | Palavras que soam genéricas ou batidas |
| **Frases que NÃO soam você** | Bordões de marketing genérico que devem ser eliminados |
| **Estruturas que funcionaram** | Formatos de carrossel que viralizaram (com motivo) |
| **CTAs aprovados** | Templates de CTA com promessa concreta |
| **Ajustes de tom** | Calibragens gerais ("seja mais direto", "menos !", etc) |
| **Preferências visuais** | Arquétipos por contexto, temas favoritos |

---

## Quando consolidar a memória

Quando o `voice-memory.json` passar de **~300 linhas** ou tiver muitos ajustes duplicados, rode o consolidate workflow (a fazer) — ele resume e desduplica.

Sinais de que precisa consolidar:
- Lista `ajustes_aprendidos` com 20+ itens
- Mesmo termo aparecendo em "preferidos" e "evitar"
- IA começando a ignorar feedback (sinal que ficou contraditória)

---

## Fluxo recomendado pra calibrar a ferramenta

**Semana 1-2 — calibragem rápida:**
1. Gere 5-10 carrosséis sobre temas variados
2. Para cada um, dá feedback do que ajustou (ou ajustaria)
3. A cada feedback, a IA fica mais "azvdou"

**Semana 3-4 — fine-tuning:**
1. Posta os carrosséis e mede engajamento
2. Manda feedback baseado em métricas reais ("esse CTA converteu X DMs", "esse hook teve baixo save")
3. Memória passa a ter dados de performance

**Mês 2+:**
1. Memória tá robusta
2. Geração já vem 90% pronta
3. Você só refina nuances pontuais

---

## Exemplo de fluxo completo (via webhook)

**1. Gera um carrossel:**
```bash
POST /webhook/carousel-generate { "tema": "...", ... }
```

**2. Lê o output, identifica algo a ajustar:**
> "O slide 3 disse 'reaja ao mercado'. Eu falo 'leia o fluxo'. Fica mais técnico."

**3. Manda feedback:**
```bash
POST /webhook/voice-feedback {
  "feedback_em_texto": "Substituir 'reaja ao mercado' por 'leia o fluxo' — soa mais técnico, alinhado com Smart Money."
}
```

**4. Próximo carrossel já usa "leia o fluxo" automaticamente.**

---

## Boas práticas

- **Dê feedback logo após gerar** — a memória da decisão tá fresca
- **Seja específico** — "esse termo X" é melhor que "ficou ruim"
- **Inclua o porquê** — ajuda a IA generalizar pra casos parecidos
- **Confirme o que funcionou** — não só corrija, valide o bom também ("esse CTA ficou perfeito, manda pra memória como template")
- **Revise a memória** uma vez por mês — deleta o que ficou obsoleto
