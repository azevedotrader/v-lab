import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Copy, Check, Heart, MessageCircle, Send, Bookmark, BadgeCheck, Download, RefreshCw, Edit3 } from 'lucide-react';

/**
 * Ferramenta de Carrossel — versão azvdou
 * Renderiza visualmente o output JSON do gerador HYBRID.
 * Estética minimalist clean (estilo Renato Duran adaptado), branding @azvdou.
 *
 * Uso: cole/edite o objeto `carrossel` no topo, ferramenta renderiza os slides.
 * Você navega, aprova, copia caption, e exporta.
 */

const CARROSSEL_INICIAL = {
  meta: {
    modo: "HYBRID",
    arquetipo: "minimalist",
    n_slides: 6,
    objetivo: "engajar + autoridade",
    tema: "Vingança depois de 3 stops seguidos"
  },
  slides: [
    {
      numero: 1,
      tipo: "capa",
      papel: "Hook emocional 100%",
      titulo_partes: [
        { texto: "Depois do 3º stop seguido,\nvocê não opera mais.", cor: "preto" },
        { texto: "\n\nVocê ", cor: "preto" },
        { texto: "SE VINGA", cor: "vermelho" },
        { texto: ".", cor: "preto" }
      ],
      subtitulo: "(e é aí que a conta zera de verdade)",
      title_size: "md"
    },
    {
      numero: 2,
      tipo: "contexto_dor",
      papel: "Lista ❌ que qualquer trader já viveu",
      titulo_partes: [
        { texto: "Você tomou 3 stops.\nConta sangrando.\nA próxima vela vai \"recuperar tudo\".\n\nAí você:\n", cor: "preto" },
        { texto: "❌ Aumenta o lote\n❌ Tira o stop\n❌ Opera contra estrutura\n❌ Promete que esse trade decide\n\n", cor: "preto" },
        { texto: "📌 Esse trade nunca decide nada.\n     Esse trade ", cor: "preto" },
        { texto: "quebra você", cor: "vermelho" },
        { texto: ".", cor: "preto" }
      ],
      title_size: "xs"
    },
    {
      numero: 3,
      tipo: "mecanismo_tecnico",
      papel: "Termo do métier + consequência emocional",
      titulo_partes: [
        { texto: "Tem nome técnico: ", cor: "preto" },
        { texto: "TILT", cor: "vermelho" },
        { texto: ".\n\nMesmo conceito do pôquer profissional.\n\nSeu cérebro deixa de calcular probabilidade.\nComeça a calcular ", cor: "preto" },
        { texto: "vingança", cor: "vermelho" },
        { texto: ".\n\nE o mercado adora trader em modo vingança.\nÉ liquidez fácil pra ele.", cor: "preto" }
      ],
      title_size: "sm"
    },
    {
      numero: 4,
      tipo: "solucao_tecnica",
      papel: "Saída concreta + virada de mentalidade",
      titulo_partes: [
        { texto: "A regra não é \"estude mais\".\nNão é \"tenha mais disciplina\".\n\nA regra é matemática:\n\n🛑 Stop loss ", cor: "preto" },
        { texto: "DIÁRIO", cor: "vermelho" },
        { texto: ".\n🛑 3 stops seguidos = encerra o dia.\n\nSem \"um pra recuperar\".\nSem \"só essa última\".\nCabeça fria amanhã.", cor: "preto" }
      ],
      title_size: "sm"
    },
    {
      numero: 5,
      tipo: "sintese_manifesto",
      papel: "Frase memorável que une emoção + insight",
      titulo_partes: [
        { texto: "O trade que te quebra\n\nnão é o stop número 1, 2 ou 3.\n\nÉ o trade que você fez ", cor: "preto" },
        { texto: "DEPOIS", cor: "vermelho" },
        { texto: " deles.", cor: "preto" }
      ],
      title_size: "md"
    },
    {
      numero: 6,
      tipo: "cta_hibrido",
      papel: "Comando emocional + lead magnet específico",
      titulo_partes: [
        { texto: "Já tomou 3 stops hoje?\n\n", cor: "preto" },
        { texto: "Fecha a plataforma. Sério.", cor: "vermelho" },
        { texto: "\n\n", cor: "preto" },
        { texto: "Comenta DISCIPLINA", cor: "highlight" },
        { texto: " — mando o framework de 4 regras que uso há 9 anos pra blindar dia ruim.\n\n(antes lê a legenda 🔥)", cor: "preto" }
      ],
      title_size: "xs"
    }
  ],
  caption: `Vou te contar uma coisa que ninguém vende em curso de trade.

A maior parte do dinheiro que perdi nesses 9 anos não foi por análise errada.

Foi pelo trade que vinha DEPOIS de uma sequência de stops.

Em 2018 eu tomei 3 stops consecutivos no mini índice numa terça de manhã. R$ 1.200 no buraco.

A mente sabia: "fecha a plataforma. Volta amanhã."

Mas o ego não deixou.

Aumentei o lote pra recuperar mais rápido.
Tirei o stop porque "agora vai voltar".
Operei contra tendência porque "a reversão é iminente".

Resultado: mais R$ 3.800 no buraco. Em 1 hora.

Naquele dia perdi R$ 5.000 — sendo que R$ 1.200 foi o método me protegendo, e R$ 3.800 foi eu ME atacando.

Isso se chama TILT. Mesmo conceito do pôquer profissional. E é a coisa mais sub-discutida no nicho de trade brasileiro.

Não tem indicador que conserte. Não tem estratégia nova que resolve. Tem que ter REGRA matemática externa, antes do dia ruim começar.

A solução que adotei e que ensino pros +6 mil alunos da SmartMoneyFlix é simples:

→ Stop loss diário fixo
→ 3 stops seguidos = fim de dia, sem exceção
→ Sem "um trade pra recuperar"
→ Sem revisar gráfico depois do limite
→ Próximo dia, cabeça fria, método

Comenta DISCIPLINA aí em baixo que eu te mando o framework completo de 4 regras que uso pra blindar dia ruim. Disponível só por 7 dias pra quem comentar.

E aí — você já operou em tilt? Conta nos comentários, vou responder um por um.

👇`,
  hashtags: ["#daytrade", "#disciplinaemocional", "#tradervida", "#smartmoney", "#stoploss", "#manipulacaoinstitucional"],
  palavra_trigger_dm: "DISCIPLINA"
};

// Foto placeholder do azvdou (gradient circular)
const PhotoAzvdou = ({ size = 28 }) => (
  <div
    className="rounded-full flex-shrink-0 overflow-hidden"
    style={{
      width: size,
      height: size,
      background: 'linear-gradient(135deg, #a8c0d6 0%, #6b87a8 50%, #2a3a4d 100%)',
    }}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="38" r="14" fill="#d4b896" />
      <path d="M 20 90 Q 50 60 80 90" fill="#1a1a1a" />
    </svg>
  </div>
);

const sizeMap = {
  xl: 'text-5xl',
  lg: 'text-4xl',
  md: 'text-3xl',
  sm: 'text-2xl',
  xs: 'text-xl'
};

export default function CarrosselAzvdou() {
  const [carrossel] = useState(CARROSSEL_INICIAL);
  const [activeSlide, setActiveSlide] = useState(0);
  const [captionCopied, setCaptionCopied] = useState(false);
  const [aprovados, setAprovados] = useState(new Set());

  const slide = carrossel.slides[activeSlide];

  const goPrev = () => setActiveSlide(s => Math.max(0, s - 1));
  const goNext = () => setActiveSlide(s => Math.min(carrossel.slides.length - 1, s + 1));

  const toggleAprovar = () => {
    const next = new Set(aprovados);
    if (next.has(activeSlide)) next.delete(activeSlide);
    else next.add(activeSlide);
    setAprovados(next);
  };

  const copyCaption = () => {
    const captionFull = carrossel.caption + '\n\n' + carrossel.hashtags.join(' ');
    navigator.clipboard.writeText(captionFull);
    setCaptionCopied(true);
    setTimeout(() => setCaptionCopied(false), 2000);
  };

  // Renderiza um span com a cor certa
  const renderParte = (parte, idx) => {
    const colorClass = {
      preto: 'text-neutral-900',
      vermelho: 'text-red-500',
      verde: 'text-green-600',
      cinza: 'text-neutral-500'
    }[parte.cor];

    if (parte.cor === 'highlight') {
      return (
        <span
          key={idx}
          className="text-neutral-900"
          style={{
            backgroundColor: '#FFE94A',
            padding: '0 8px 4px 8px',
            borderRadius: '6px',
            WebkitBoxDecorationBreak: 'clone',
            boxDecorationBreak: 'clone',
          }}
        >
          {parte.texto}
        </span>
      );
    }

    return (
      <span key={idx} className={colorClass} style={{ whiteSpace: 'pre-wrap' }}>
        {parte.texto}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-neutral-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-300 to-orange-400 flex items-center justify-center text-xl font-black text-neutral-900">
              A
            </div>
            <div>
              <h1 className="text-xl font-black text-neutral-900">Ferramenta Carrossel · @azvdou</h1>
              <p className="text-sm text-neutral-500">Modo HYBRID · Minimalist Clean · {carrossel.slides.length} slides</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white rounded-lg text-sm font-semibold hover:bg-neutral-700 transition">
              <RefreshCw size={16} />
              Gerar novo
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-yellow-400 text-neutral-900 rounded-lg text-sm font-semibold hover:bg-yellow-300 transition">
              <Download size={16} />
              Exportar PNGs
            </button>
          </div>
        </div>

        {/* TEMA */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-neutral-500 font-semibold mb-1">Tema gerado</div>
              <div className="text-lg font-bold text-neutral-900">{carrossel.meta.tema}</div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">HYBRID</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">{carrossel.meta.objetivo}</span>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">{aprovados.size}/{carrossel.slides.length} aprovados</span>
            </div>
          </div>
        </div>

        {/* GRID 2 COLUNAS: SLIDE + CAPTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* COLUNA 1-2: SLIDE PREVIEW */}
          <div className="lg:col-span-2 space-y-4">

            {/* CONTROLES */}
            <div className="flex items-center justify-between bg-white rounded-xl p-3 shadow-sm">
              <div className="flex items-center gap-2">
                <button
                  onClick={goPrev}
                  disabled={activeSlide === 0}
                  className="p-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft size={20} />
                </button>
                <span className="text-sm font-semibold text-neutral-700 px-3">
                  Slide {activeSlide + 1} / {carrossel.slides.length}
                </span>
                <button
                  onClick={goNext}
                  disabled={activeSlide === carrossel.slides.length - 1}
                  className="p-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-500 px-2 py-1 bg-neutral-50 rounded">
                  {slide.tipo}
                </span>
                <button
                  onClick={toggleAprovar}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    aprovados.has(activeSlide)
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  <Check size={14} />
                  {aprovados.has(activeSlide) ? 'Aprovado' : 'Aprovar'}
                </button>
                <button className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 transition">
                  <Edit3 size={14} />
                </button>
              </div>
            </div>

            {/* SLIDE RENDERIZADO (proporção 4:5 vertical, igual Instagram) */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden mx-auto" style={{ maxWidth: '500px' }}>

              {/* Header tipo Instagram */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-100">
                <PhotoAzvdou size={32} />
                <div className="flex-1">
                  <div className="flex items-center gap-1 text-sm font-semibold text-neutral-900">
                    azvdou
                    <BadgeCheck size={14} className="text-blue-500 fill-blue-500" />
                  </div>
                </div>
                <button className="text-neutral-400">···</button>
              </div>

              {/* O slide propriamente dito (4:5) */}
              <div
                className="bg-white p-8 flex flex-col"
                style={{ aspectRatio: '4/5' }}
              >
                {/* brand bar interna do slide */}
                <div className="flex items-center gap-2 mb-6">
                  <PhotoAzvdou size={28} />
                  <div>
                    <div className="text-xs font-bold text-neutral-900 leading-tight">Lucas Azevedo</div>
                    <div className="flex items-center gap-1 text-[10px] text-neutral-500 leading-tight">
                      @azvdou
                      <BadgeCheck size={10} className="text-blue-500 fill-blue-500" />
                    </div>
                  </div>
                </div>

                {/* Conteúdo do slide */}
                <div className="flex-1 flex flex-col justify-center">
                  <h2
                    className={`font-black leading-tight tracking-tight ${sizeMap[slide.title_size]}`}
                    style={{ letterSpacing: '-0.025em', lineHeight: 1.15 }}
                  >
                    {slide.titulo_partes.map((p, i) => renderParte(p, i))}
                  </h2>

                  {slide.subtitulo && (
                    <p className="text-sm text-neutral-500 mt-4 leading-relaxed">
                      {slide.subtitulo}
                    </p>
                  )}
                </div>

                {/* footer do slide */}
                <div className="flex items-center justify-between mt-4 pt-3 text-[10px] text-neutral-400">
                  <span>@azvdou</span>
                  <span>{activeSlide < carrossel.slides.length - 1 ? 'arrasta →' : ''}</span>
                </div>
              </div>

              {/* Botões de ação tipo Instagram */}
              <div className="px-4 py-3 border-t border-neutral-100">
                <div className="flex items-center gap-4 mb-2">
                  <Heart size={24} className="text-neutral-700" />
                  <MessageCircle size={24} className="text-neutral-700" />
                  <Send size={24} className="text-neutral-700" />
                  <Bookmark size={24} className="text-neutral-700 ml-auto" />
                </div>

                {/* indicador de slides */}
                <div className="flex justify-center gap-1 my-2">
                  {carrossel.slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveSlide(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === activeSlide ? 'w-6 bg-neutral-700' : 'w-1.5 bg-neutral-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* META do slide ativo */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-xs uppercase tracking-wider text-neutral-500 font-semibold mb-1">Papel narrativo</div>
              <div className="text-sm text-neutral-700">{slide.papel}</div>
            </div>
          </div>

          {/* COLUNA 3: CAPTION + HASHTAGS + CTA */}
          <div className="space-y-4">

            {/* CAPTION */}
            <div className="bg-white rounded-xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-neutral-900">Caption do post</h3>
                <button
                  onClick={copyCaption}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 text-white rounded-lg text-xs font-semibold hover:bg-neutral-700 transition"
                >
                  {captionCopied ? <Check size={14} /> : <Copy size={14} />}
                  {captionCopied ? 'Copiado' : 'Copiar'}
                </button>
              </div>
              <div className="bg-neutral-50 rounded-lg p-4 text-xs text-neutral-700 leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto">
                {carrossel.caption}
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {carrossel.hashtags.map((h, i) => (
                  <span key={i} className="text-xs text-blue-500 font-medium">{h}</span>
                ))}
              </div>
            </div>

            {/* CTA TRIGGER */}
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-5">
              <div className="text-xs uppercase tracking-wider text-yellow-700 font-bold mb-2">DM Trigger</div>
              <div className="text-2xl font-black text-neutral-900 mb-2">
                {carrossel.palavra_trigger_dm}
              </div>
              <p className="text-xs text-neutral-600">
                Configure seu DM automation pra enviar o framework quando alguém comentar essa palavra.
              </p>
            </div>

            {/* CHECKLIST DE QUALIDADE */}
            <div className="bg-white rounded-xl shadow-sm p-5">
              <h3 className="text-sm font-bold text-neutral-900 mb-3">Checklist de qualidade</h3>
              <div className="space-y-2 text-xs">
                {[
                  { label: 'Hook emocional universal', ok: true },
                  { label: 'Termo técnico nomeado (TILT)', ok: true },
                  { label: 'Mecanismo + consequência', ok: true },
                  { label: 'Solução concreta', ok: true },
                  { label: 'Frase memorável', ok: true },
                  { label: 'CTA com lead magnet', ok: true },
                  { label: 'Caption + storytelling pessoal', ok: true },
                  { label: 'Prova social (+6k alunos)', ok: true }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${item.ok ? 'bg-green-500' : 'bg-neutral-300'}`}>
                      <Check size={10} className="text-white" />
                    </div>
                    <span className="text-neutral-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* MINI THUMBNAILS DE TODOS OS SLIDES */}
        <div className="mt-6 bg-white rounded-2xl shadow-sm p-4">
          <h3 className="text-xs uppercase tracking-wider text-neutral-500 font-semibold mb-3">Todos os slides</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {carrossel.slides.map((s, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                className={`aspect-[4/5] rounded-lg border-2 p-2 transition text-left overflow-hidden ${
                  i === activeSlide
                    ? 'border-neutral-900 bg-white'
                    : 'border-neutral-200 bg-neutral-50 hover:border-neutral-400'
                }`}
              >
                <div className="text-[8px] text-neutral-400 mb-1">#{i + 1}</div>
                <div className="text-[9px] font-bold text-neutral-900 leading-tight line-clamp-6">
                  {s.titulo_partes.map(p => p.texto).join('')}
                </div>
                {aprovados.has(i) && (
                  <div className="mt-1 inline-flex items-center gap-0.5 px-1 py-0.5 bg-green-500 text-white rounded text-[7px] font-bold">
                    <Check size={6} />
                    OK
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
