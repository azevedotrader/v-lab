const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  const { titulo, corpo, tipo } = req.body;

  if (!titulo || !tipo) {
    return res.status(400).json({ error: "Faltam parâmetros" });
  }

  try {
    let prompt = "";

    if (tipo === "titulo") {
      prompt = `Você é um especialista em copywriting para trading e marketing digital.

Gere UMA ÚNICA alternativa de título para um carrossel sobre trading, baseado no tema/conteúdo atual:
"${titulo}"

Requisitos:
- Deve ter gatilhos psicológicos REAIS (curiosidade, urgência, autoridade, prova social, provocação)
- Deve ser coerente com o tema de trading
- Máximo 10 palavras
- Deve ser impactante e chamar atenção
- NÃO repita o título original
- Retorne APENAS o título, sem aspas ou explicações

Gere uma alternativa diferente e poderosa:`;
    } else if (tipo === "corpo") {
      prompt = `Você é um especialista em copywriting para trading e marketing digital.

Gere UMA ÚNICA alternativa de subtítulo/corpo para um carrossel, baseado no:
- Título: "${titulo}"
- Corpo atual: "${corpo}"

Requisitos:
- Deve ser coerente com o título
- Deve complementar a mensagem principal
- Máximo 15 palavras
- Deve ter um gatilho psicológico (curiosidade, autoridade, reframe, etc)
- NÃO repita o corpo original
- Retorne APENAS o texto, sem aspas ou explicações

Gere uma alternativa que potencialize o impacto:`;
    } else if (tipo === "destaque") {
      prompt = `Você é um especialista em copywriting para trading.

Baseado no título:
"${titulo}"

Extraia ou crie UMA PALAVRA-CHAVE em MAIÚSCULAS (máximo 8 letras) que seja:
- A palavra mais impactante do título
- Que vire destaque/pílula visual
- Que capture a essência da mensagem

Retorne APENAS a palavra em MAIÚSCULAS, sem aspas ou explicações:`;
    }

    const message = await client.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 100,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const sugestao = message.content[0].text.trim();

    return res.status(200).json({ sugestao });
  } catch (error) {
    console.error("Erro ao chamar Claude API:", error);
    return res
      .status(500)
      .json({ error: "Erro ao gerar sugestão: " + error.message });
  }
}
