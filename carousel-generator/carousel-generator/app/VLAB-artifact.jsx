import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Download, Edit3, Check, Loader2, ChevronLeft, ChevronRight, Plus, Trash2, Copy, RefreshCw, Settings, Zap, TrendingUp, Target, BookOpen, MessageSquare, List, Film, BarChart3, Library, Lightbulb, Heart, MessageCircle, Send, Bookmark, BadgeCheck, Award, Flame, Eye, Save, Share2 } from 'lucide-react';

// ============================================================
// VLAB — Estúdio editorial · @azvdou
// Smart money. Smart content.
// ============================================================

const ARQUETIPOS = [
  { id: 'minimalist',    label: 'Minimalist Clean',  desc: 'Branco + tipografia bold', cor: '#FFFFFF', textCor: '#0a0a0a' },
  { id: 'trader_dark',   label: 'Trader Dark',       desc: 'Dark + gráficos',          cor: '#0a0a0a', textCor: '#FFFFFF' },
  { id: 'twitter_quote', label: 'Twitter Quote',     desc: 'Single slide minimalista', cor: '#FFFFFF', textCor: '#0F1419' },
  { id: 'editorial',     label: 'Editorial Premium', desc: 'Dark + serif italic',      cor: '#0E0E0E', textCor: '#F5EFE3' },
];

const TEMAS = [
  { id: 'amarelo_classico',   label: 'Amarelo Clássico',  hl: '#FFE94A', hlText: '#0a0a0a', fonte: 'Inter',                vibe: 'Padrão · educativo' },
  { id: 'neon_lime',          label: 'Neon Lime',         hl: '#CCFF00', hlText: '#0a0a0a', fonte: 'Sora',                 vibe: 'Tech · crypto' },
  { id: 'trader_money_green', label: 'Trader Money Green',hl: '#00E676', hlText: '#0a0a0a', fonte: 'Manrope',              vibe: 'Financeiro · lucro' },
  { id: 'rosa_atencao',       label: 'Rosa Atenção',      hl: '#FF3D9A', hlText: '#FFFFFF', fonte: 'Plus Jakarta Sans',    vibe: 'Lifestyle' },
  { id: 'laranja_editorial',  label: 'Laranja Editorial', hl: '#FF6B35', hlText: '#FFFFFF', fonte: 'DM Sans',              vibe: 'Premium' },
  { id: 'ciano_eletrico',     label: 'Ciano Elétrico',    hl: '#00D4FF', hlText: '#0a0a0a', fonte: 'Space Grotesk',        vibe: 'SaaS' },
  { id: 'vermelho_urgencia',  label: 'Vermelho Urgência', hl: '#FF2E2E', hlText: '#FFFFFF', fonte: 'Bricolage Grotesque',  vibe: 'Provocativo' },
  { id: 'noir_premium',       label: 'Noir Premium',      hl: '#FFFFFF', hlText: '#0a0a0a', fonte: 'DM Serif Display',     vibe: 'Luxo · noir', bgOverride: '#0a0a0a', fgOverride: '#FFFFFF' },
];

const TIPOS = [
  { id: 'hybrid',      label: 'Hybrid',      desc: 'Emocional + técnico',  icon: Sparkles },
  { id: 'contrarian',  label: 'Contrarian',  desc: 'Quebra senso comum',   icon: Zap },
  { id: 'educacional', label: 'Educacional', desc: 'Ensina conceito',      icon: BookOpen },
  { id: 'historia',    label: 'História',    desc: 'Jornada/case',         icon: MessageSquare },
  { id: 'lista',       label: 'Lista',       desc: 'Checklist numerada',   icon: List },
];

const TONS = [
  { id: 'especialista', label: 'Especialista', desc: 'Técnico, autoridade' },
  { id: 'amigo',        label: 'Amigo direto', desc: 'Próximo, sem rodeios' },
  { id: 'provocador',   label: 'Provocador',   desc: 'Desafia crenças' },
];

const PRODUTOS = [
  { id: 'SmartMoneyFlix',     label: 'SmartMoneyFlix',     cta: 'Aprenda SMC/ICT do zero ao avançado',     trigger: 'SMART' },
  { id: 'Mentoria11',         label: 'Mentoria 11',        cta: 'Treinamento completo pra consistência',   trigger: 'MENTORIA' },
  { id: 'Comunidade',         label: 'Comunidade',         cta: 'Trade ao vivo todo dia',                  trigger: 'COMUNIDADE' },
  { id: 'MentoriaIndividual', label: 'Mentoria Individual',cta: '1:1 comigo. Vagas limitadas.',            trigger: 'INDIVIDUAL' },
];

const POSTS_MOCK = [
  { id: 1, tipo: 'carrossel', tema: 'Stop hunt no mini índice',                  hook_formula: 'Negação de autoridade', tema_visual: 'amarelo_classico',   arquetipo: 'minimalist', data: '2026-04-21', likes: 2340, comments: 187, shares: 142, saves: 421, dms: 56 },
  { id: 2, tipo: 'reel',      tema: 'Por que 95% perde em 6 meses',              hook_formula: 'Paradoxo cognitivo',    tema_visual: 'amarelo_classico',   arquetipo: 'minimalist', data: '2026-04-23', likes: 5410, comments: 312, shares: 287, saves: 612, dms: 89 },
  { id: 3, tipo: 'carrossel', tema: 'Quanto rende R$1k investido em 10 anos',    hook_formula: 'Reframe matemático',    tema_visual: 'trader_money_green', arquetipo: 'twitter_quote', data: '2026-04-19', likes: 1820, comments: 94, shares: 78, saves: 312, dms: 31 },
  { id: 4, tipo: 'carrossel', tema: 'Indicadores que destroem sua conta',        hook_formula: 'Provocação emocional',  tema_visual: 'vermelho_urgencia',  arquetipo: 'minimalist', data: '2026-04-15', likes: 1240, comments: 67, shares: 41, saves: 198, dms: 18 },
  { id: 5, tipo: 'reel',      tema: 'Como ler liquidez em 30 segundos',          hook_formula: 'Promessa numerada',     tema_visual: 'amarelo_classico',   arquetipo: 'minimalist', data: '2026-04-12', likes: 880, comments: 23, shares: 19, saves: 84, dms: 9 },
  { id: 6, tipo: 'carrossel', tema: 'A mentira do price action básico',          hook_formula: 'Anti-narrativa',        tema_visual: 'amarelo_classico',   arquetipo: 'minimalist', data: '2026-04-08', likes: 920, comments: 41, shares: 28, saves: 151, dms: 12 },
];

const VOICE_MEMORY = {
  termos_preferidos: ['smart money', 'liquidez', 'stop hunt', 'fakeout', 'manipulação institucional', 'TILT', 'mini índice', 'Forex', 'B3'],
  frases_proibidas: ['Bem-vindos!', 'Espero que estejam bem', 'Hoje vou compartilhar', 'Seja autêntico', 'Confie no processo'],
};

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function VLAB() {
  const [tab, setTab] = useState('criar');
  const [brand, setBrand] = useState(() => {
    if (typeof window !== 'undefined') {
      try { const saved = window.localStorage.getItem('vlab_brand'); if (saved) return JSON.parse(saved); } catch (e) {}
    }
    return { handle: 'azvdou', nome: 'Lucas Azevedo', subtitulo: 'Trader Profissional · Smart Money', bio: '9 anos de mercado · +6 mil alunos', verificado: true, fotoUrl: null };
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try { window.localStorage.setItem('vlab_brand', JSON.stringify(brand)); } catch (e) {}
    }
  }, [brand]);

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#f5f0e1', fontFamily: 'Inter, sans-serif' }}>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Manrope:wght@400;500;700;800&family=Sora:wght@400;500;700;800&family=DM+Sans:wght@400;500;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;700;800&family=Space+Grotesk:wght@400;500;700&family=Bricolage+Grotesque:wght@400;500;700;800&family=DM+Serif+Display&display=swap" rel="stylesheet" />

      <Header tab={tab} setTab={setTab} brand={brand} />

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '32px 24px' }}>
        {tab === 'criar'       && <TabCriar brand={brand} />}
        {tab === 'ideias'      && <TabIdeias setTab={setTab} />}
        {tab === 'performance' && <TabPerformance setTab={setTab} />}
        {tab === 'biblioteca'  && <TabBiblioteca />}
        {tab === 'config'      && <TabConfig brand={brand} setBrand={setBrand} />}
      </div>
    </div>
  );
}

// ============================================================
// HEADER
// ============================================================
function Header({ tab, setTab, brand }) {
  const tabs = [
    { id: 'criar',       label: 'Criar',       icon: Sparkles  },
    { id: 'ideias',      label: 'Ideias',      icon: Lightbulb },
    { id: 'performance', label: 'Performance', icon: BarChart3 },
    { id: 'biblioteca',  label: 'Biblioteca',  icon: Library   },
    { id: 'config',      label: 'Config',      icon: Settings  },
  ];
  return (
    <div style={{ borderBottom: '1px solid #1f1f1f', background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(8px)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 64 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: 'linear-gradient(135deg, #c9a961 0%, #8b7341 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 14, color: '#0a0a0a', fontFamily: "'Playfair Display', serif" }}>V</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, lineHeight: 1, color: '#f5f0e1' }}>VLAB</div>
            <div style={{ fontSize: 10, color: '#8a8478', letterSpacing: 1.5, textTransform: 'uppercase', marginTop: 2 }}>@{brand.handle}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {tabs.map(t => {
            const Icon = t.icon;
            const ativo = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{ background: ativo ? 'rgba(201, 169, 97, 0.1)' : 'transparent', border: 'none', color: ativo ? '#c9a961' : '#8a8478', padding: '10px 18px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon size={15} /> {t.label}
              </button>
            );
          })}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 12px', background: '#111', border: '1px solid #1f1f1f', borderRadius: 100 }}>
          <BrandPhoto photoUrl={brand.fotoUrl} size={26} />
          <div style={{ fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
            {brand.handle} {brand.verificado && <BadgeCheck size={12} style={{ color: '#1D9BF0' }} fill="#1D9BF0" />}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// TAB CRIAR
// ============================================================
function TabCriar({ brand }) {
  const [contentMode, setContentMode] = useState('carrossel');
  const [step, setStep] = useState('config');
  const [tipo, setTipo] = useState('hybrid');
  const [arquetipo, setArquetipo] = useState('minimalist');
  const [tema, setTema] = useState('');
  const [contexto, setContexto] = useState('');
  const [numSlides, setNumSlides] = useState(6);
  const [duracaoReel, setDuracaoReel] = useState(30);
  const [tomVoz, setTomVoz] = useState('especialista');
  const [ctaTipo, setCtaTipo] = useState('produto');
  const [ctaProduto, setCtaProduto] = useState('SmartMoneyFlix');
  const [temaVisual, setTemaVisual] = useState('amarelo_classico');
  const [error, setError] = useState('');
  const [slides, setSlides] = useState([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [exporting, setExporting] = useState(false);
  const slideRefs = useRef([]);

  const buildPrompt = () => {
    const produto = PRODUTOS.find(p => p.id === ctaProduto) || PRODUTOS[0];
    const tipoMap = {
      hybrid:      'HYBRID — mescla emocional UNIVERSAL (60%) com termo TÉCNICO autoridade (40%) em cada slide. Slide 1 = hook emocional puro. Slides do meio = mecanismo técnico nomeado + consequência emocional. Síntese = frase memorável. CTA = lead magnet específico.',
      contrarian:  'CONTRARIAN — quebra crença popular. Slide 1 hook que choca o senso comum.',
      educacional: 'EDUCACIONAL — ensina conceito SMC/ICT. Slide 1 cria curiosidade.',
      historia:    'HISTÓRIA — narrativa de jornada. Slide 1 com gancho.',
      lista:       'LISTA — formato "X erros/sinais". Slide 1 promete os itens.',
    };
    const tomMap = {
      especialista: 'Tom técnico autoridade. Use termos do nicho (liquidez, order block, FVG, BOS, CHoCH, smart money, stop hunt, manipulação institucional) com naturalidade.',
      amigo:        'Tom direto, próximo. "Você" o tempo todo.',
      provocador:   'Tom provocador. Desafia. Quebra crenças.',
    };
    const ctaInst = ctaTipo === 'produto'
      ? `O último slide DEVE ser CTA pro produto "${produto.label}" com palavra-trigger DM "${produto.trigger}". Use entrega TANGÍVEL nomeada (ex: "checklist de 7 passos", "PDF: 12 padrões"). NÃO use entrega genérica.`
      : `O último slide deve ser CTA de engajamento — pedir save, share com trader amigo, ou seguir.`;

    return `Você é especialista em carrosséis virais para Instagram BR no nicho de TRADING e SMART MONEY.

CRIADOR: Lucas Azevedo (@${brand.handle}). 9 anos de mercado, +6 mil alunos. Ensina SMC/ICT. Produtos: SmartMoneyFlix, Mentoria 11, Comunidade, Mentoria Individual.

VOICE MEMORY (siga rigorosamente):
- Termos preferidos: ${VOICE_MEMORY.termos_preferidos.join(', ')}
- Frases PROIBIDAS (nunca use): ${VOICE_MEMORY.frases_proibidas.join(', ')}
- Tom: técnico mas direto, autoridade que vem da experiência (não de pose), nada de motivacional vazio.

TIPO: ${tipoMap[tipo]}
TEMA: ${tema}
${contexto ? `CONTEXTO: ${contexto}` : ''}
TOM DE VOZ: ${tomMap[tomVoz]}
NÚMERO DE SLIDES: ${numSlides}
CTA: ${ctaInst}

REGRAS DE COPY VIRAL (siga TODAS):
1. SLIDE 1 (CAPA): hook EMOCIONAL universal — qualquer trader (até iniciante) entende. Sem termo técnico aqui. Use uma das fórmulas: paradoxo cognitivo / provocação / negação de autoridade / reframe matemático / promessa numerada.
2. SLIDES DO MEIO: mescle DOR emocional + MECANISMO técnico nomeado + CONSEQUÊNCIA real (números específicos, % não-redondos).
3. PENÚLTIMO SLIDE: síntese memorável (frase pra share).
4. ÚLTIMO SLIDE: CTA conforme instrução. Use highlight (palavra-trigger destacada).
5. Cada slide tem UMA ideia. Texto curto. Frases de impacto.
6. Use quebras de linha estratégicas (formato poesia, não parágrafo).
7. EVITE: clichês, jargão sem contexto, promessas vazias, frases proibidas.

FORMATO DE SAÍDA — RETORNE APENAS JSON VÁLIDO:
{
  "slides": [
    {
      "tipo": "capa" | "conteudo" | "insight" | "cta",
      "titulo": "texto curto e impactante (use \\n pra quebra de linha)",
      "corpo": "texto de apoio (opcional)",
      "destaque": "palavra ou número que vai destacado em cor (opcional)",
      "numeracao": "número se for slide de lista, ex: '01' (opcional)"
    }
  ]
}

IMPORTANTE: retorne SOMENTE o JSON, sem \`\`\`, sem markdown, sem texto antes ou depois.`;
  };

  const gerar = async () => {
    if (!tema.trim()) { setError('Coloca o tema primeiro'); return; }
    setError('');
    setStep('generating');
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-5",
          max_tokens: 3000,
          messages: [{ role: "user", content: buildPrompt() }],
        })
      });
      const data = await response.json();
      const text = data.content.map(i => i.type === 'text' ? i.text : '').join('');
      const clean = text.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(clean);
      setSlides(parsed.slides);
      setActiveSlide(0);
      setStep('editing');
    } catch (err) {
      console.error(err);
      setError('Erro ao gerar. Tenta de novo ou ajusta o tema.');
      setStep('config');
    }
  };

  const updateSlide = (idx, field, value) => setSlides(prev => prev.map((s, i) => i === idx ? { ...s, [field]: value } : s));
  const addSlide = () => { setSlides(prev => [...prev, { tipo: 'conteudo', titulo: 'Novo slide', corpo: '', destaque: '', numeracao: '' }]); setActiveSlide(slides.length); };
  const removeSlide = (idx) => { if (slides.length <= 2) return; setSlides(prev => prev.filter((_, i) => i !== idx)); setActiveSlide(Math.max(0, idx - 1)); };
  const duplicateSlide = (idx) => setSlides(prev => { const novo = [...prev]; novo.splice(idx + 1, 0, { ...prev[idx] }); return novo; });
  const reset = () => { setStep('config'); setSlides([]); setTema(''); setContexto(''); setError(''); };

  const exportarPNG = async () => {
    setExporting(true);
    try {
      if (!window.html2canvas) {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
        document.head.appendChild(script);
        await new Promise(r => { script.onload = r; });
      }
      for (let i = 0; i < slides.length; i++) {
        const el = slideRefs.current[i];
        if (!el) continue;
        const canvas = await window.html2canvas(el, { scale: 2, backgroundColor: null, width: 1080, height: 1350 });
        const link = document.createElement('a');
        link.download = `vlab-slide-${String(i + 1).padStart(2, '0')}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        await new Promise(r => setTimeout(r, 200));
      }
    } catch (err) { console.error(err); setError('Erro ao exportar'); }
    setExporting(false);
  };

  // -------- GENERATING SCREEN --------
  if (step === 'generating') {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <Loader2 size={48} style={{ color: '#c9a961', animation: 'spin 1s linear infinite' }} />
          <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontSize: 28, margin: '24px 0 8px' }}>Gerando seu {contentMode}...</h2>
          <p style={{ color: '#8a8478', fontSize: 14 }}>Aplicando voice memory · hybrid mode · sinais de autoridade</p>
        </div>
      </div>
    );
  }

  // -------- EDITING SCREEN --------
  if (step === 'editing' && contentMode === 'carrossel' && slides.length > 0) {
    const slide = slides[activeSlide];
    const tema_obj = TEMAS.find(t => t.id === temaVisual);
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', background: '#0d0d0d', border: '1px solid #1f1f1f', borderRadius: 12, marginBottom: 24 }}>
          <button onClick={reset} style={btnSec}><RefreshCw size={14} /> Novo</button>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: '#c9a961' }}>{slides.length} slides · {arquetipo} · {tema_obj.label}</div>
          <button onClick={exportarPNG} disabled={exporting} style={btnPri}>
            {exporting ? <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> : <Download size={16} />}
            {exporting ? 'Exportando...' : 'Baixar PNGs'}
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 320px', gap: 20 }}>
          {/* SIDEBAR LEFT */}
          <div style={{ background: '#0d0d0d', border: '1px solid #1f1f1f', borderRadius: 12, padding: 16, height: 'fit-content' }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: '#5a5448', textTransform: 'uppercase', marginBottom: 14 }}>Slides</div>
            {slides.map((s, i) => (
              <div key={i} onClick={() => setActiveSlide(i)} style={{ padding: 12, marginBottom: 8, border: activeSlide === i ? '1px solid #c9a961' : '1px solid #1f1f1f', borderRadius: 8, cursor: 'pointer', background: activeSlide === i ? '#1a1410' : '#0f0f0f' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <div style={{ fontSize: 10, color: '#c9a961', letterSpacing: 1, textTransform: 'uppercase' }}>{String(i + 1).padStart(2, '0')} · {s.tipo}</div>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button onClick={(e) => { e.stopPropagation(); duplicateSlide(i); }} style={miniBtn}><Copy size={11} /></button>
                    {slides.length > 2 && <button onClick={(e) => { e.stopPropagation(); removeSlide(i); }} style={miniBtn}><Trash2 size={11} /></button>}
                  </div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#f5f0e1', lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{s.titulo}</div>
              </div>
            ))}
            <button onClick={addSlide} style={{ width: '100%', padding: 10, background: 'transparent', border: '1px dashed #2a2a2a', borderRadius: 8, color: '#8a8478', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 13 }}>
              <Plus size={14} /> Adicionar slide
            </button>
          </div>

          {/* CENTER PREVIEW */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 16 }}>
              <button onClick={() => setActiveSlide(Math.max(0, activeSlide - 1))} disabled={activeSlide === 0} style={navBtn(activeSlide === 0)}><ChevronLeft size={18} /></button>
              <span style={{ color: '#8a8478', fontSize: 13 }}>{activeSlide + 1} / {slides.length}</span>
              <button onClick={() => setActiveSlide(Math.min(slides.length - 1, activeSlide + 1))} disabled={activeSlide === slides.length - 1} style={navBtn(activeSlide === slides.length - 1)}><ChevronRight size={18} /></button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ transform: 'scale(0.4)', transformOrigin: 'top center', marginBottom: -800 }}>
                <SlideRender slide={slide} numSlide={activeSlide + 1} totalSlides={slides.length} arquetipo={arquetipo} tema={tema_obj} brand={brand} ref={el => slideRefs.current[activeSlide] = el} />
              </div>
            </div>
            <div style={{ position: 'absolute', left: -99999, top: 0 }}>
              {slides.map((s, i) => i !== activeSlide && (
                <SlideRender key={i} slide={s} numSlide={i + 1} totalSlides={slides.length} arquetipo={arquetipo} tema={tema_obj} brand={brand} ref={el => slideRefs.current[i] = el} />
              ))}
            </div>
          </div>

          {/* SIDEBAR RIGHT */}
          <div style={{ background: '#0d0d0d', border: '1px solid #1f1f1f', borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: '#5a5448', textTransform: 'uppercase', marginBottom: 14 }}>Editar slide {activeSlide + 1}</div>
            <Label>Tipo</Label>
            <select value={slide.tipo} onChange={e => updateSlide(activeSlide, 'tipo', e.target.value)} style={inp}>
              <option value="capa">Capa</option><option value="conteudo">Conteúdo</option><option value="insight">Insight</option><option value="cta">CTA</option>
            </select>
            <Label style={{ marginTop: 14 }}>Título</Label>
            <textarea value={slide.titulo || ''} onChange={e => updateSlide(activeSlide, 'titulo', e.target.value)} rows={3} style={{ ...inp, resize: 'vertical' }} />
            <Label style={{ marginTop: 14 }}>Corpo</Label>
            <textarea value={slide.corpo || ''} onChange={e => updateSlide(activeSlide, 'corpo', e.target.value)} rows={4} style={{ ...inp, resize: 'vertical' }} />
            <Label style={{ marginTop: 14 }}>Destaque (cor/pílula)</Label>
            <input value={slide.destaque || ''} onChange={e => updateSlide(activeSlide, 'destaque', e.target.value)} placeholder="Ex: TILT, 95%, NUNCA" style={inp} />
            <Label style={{ marginTop: 14 }}>Numeração (opcional)</Label>
            <input value={slide.numeracao || ''} onChange={e => updateSlide(activeSlide, 'numeracao', e.target.value)} placeholder="Ex: 01, 02" style={inp} />
          </div>
        </div>
      </div>
    );
  }

  // -------- CONFIG SCREEN --------
  return (
    <div style={{ maxWidth: 880, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <div style={pillTag}><Sparkles size={12} /> Estúdio editorial</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 900, margin: '20px 0 12px', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
          Smart money. <em style={{ color: '#c9a961', fontStyle: 'italic', fontWeight: 400 }}>Smart content.</em>
        </h1>
        <p style={{ color: '#8a8478', fontSize: 14 }}>Estúdio editorial · @{brand.handle}</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32, padding: 4, background: '#111', border: '1px solid #1f1f1f', borderRadius: 12 }}>
        <ContentToggle ativo={contentMode === 'carrossel'} onClick={() => setContentMode('carrossel')} icon={<List size={16} />} label="Carrossel" />
        <ContentToggle ativo={contentMode === 'reel'} onClick={() => setContentMode('reel')} icon={<Film size={16} />} label="Reel" />
      </div>

      <Section label="01 / Tipo de conteúdo">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          {TIPOS.map(t => {
            const Icon = t.icon;
            const ativo = tipo === t.id;
            return (
              <button key={t.id} onClick={() => setTipo(t.id)} style={tipoCard(ativo)}>
                <Icon size={20} style={{ color: ativo ? '#c9a961' : '#5a5448', marginBottom: 10 }} />
                <div style={{ fontWeight: 600, fontSize: 14 }}>{t.label}</div>
                <div style={{ fontSize: 11, color: '#8a8478', marginTop: 4 }}>{t.desc}</div>
              </button>
            );
          })}
        </div>
      </Section>

      <Section label="02 / Tema">
        <input value={tema} onChange={e => setTema(e.target.value)} placeholder='Ex: Por que tomar 3 stops seguidos te faz operar pior' style={inp} />
        <textarea value={contexto} onChange={e => setContexto(e.target.value)} placeholder="(Opcional) Contexto: ângulo específico, dado, história pessoal..." rows={3} style={{ ...inp, marginTop: 10, resize: 'vertical' }} />
      </Section>

      <Section label="03 / Estilo visual">
        <Label>Arquétipo</Label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10, marginBottom: 16 }}>
          {ARQUETIPOS.map(a => {
            const ativo = arquetipo === a.id;
            return (
              <button key={a.id} onClick={() => setArquetipo(a.id)} style={tipoCard(ativo)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 22, height: 22, borderRadius: 4, background: a.cor, border: '1px solid rgba(201,169,97,0.2)' }} />
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{a.label}</div>
                </div>
                <div style={{ fontSize: 11, color: '#8a8478' }}>{a.desc}</div>
              </button>
            );
          })}
        </div>
        <Label style={{ marginTop: 12 }}>Tema (cor da pílula + fonte)</Label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8 }}>
          {TEMAS.map(t => {
            const ativo = temaVisual === t.id;
            return (
              <button key={t.id} onClick={() => setTemaVisual(t.id)} style={{ ...tipoCard(ativo), padding: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <div style={{ width: 14, height: 14, borderRadius: 3, background: t.hl }} />
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{t.label}</div>
                </div>
                <div style={{ fontSize: 10, color: '#8a8478', fontFamily: t.fonte }}>{t.fonte} · {t.vibe}</div>
              </button>
            );
          })}
        </div>
      </Section>

      <Section label="04 / Configurações">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <Label>{contentMode === 'carrossel' ? 'Número de slides' : 'Duração'}</Label>
            {contentMode === 'carrossel' ? (
              <select value={numSlides} onChange={e => setNumSlides(parseInt(e.target.value))} style={inp}>{[3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} slides</option>)}</select>
            ) : (
              <select value={duracaoReel} onChange={e => setDuracaoReel(parseInt(e.target.value))} style={inp}>{[15, 30, 60, 90].map(d => <option key={d} value={d}>{d} segundos</option>)}</select>
            )}
          </div>
          <div>
            <Label>Tom de voz</Label>
            <select value={tomVoz} onChange={e => setTomVoz(e.target.value)} style={inp}>{TONS.map(t => <option key={t.id} value={t.id}>{t.label} — {t.desc}</option>)}</select>
          </div>
        </div>
      </Section>

      <Section label="05 / Call to Action">
        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
          <RadioCard ativo={ctaTipo === 'produto'} onClick={() => setCtaTipo('produto')} icon={<Target size={16} />} label="Promover produto" />
          <RadioCard ativo={ctaTipo === 'engajamento'} onClick={() => setCtaTipo('engajamento')} icon={<TrendingUp size={16} />} label="Engajamento puro" />
        </div>
        {ctaTipo === 'produto' && (
          <select value={ctaProduto} onChange={e => setCtaProduto(e.target.value)} style={inp}>
            {PRODUTOS.map(p => <option key={p.id} value={p.id}>{p.label} — DM trigger: {p.trigger}</option>)}
          </select>
        )}
      </Section>

      {error && <div style={{ background: '#3a1a1a', border: '1px solid #6a2a2a', color: '#ff9a8a', padding: 14, borderRadius: 8, marginBottom: 16, fontSize: 14 }}>{error}</div>}

      <button onClick={gerar} style={btnPri}>
        <Sparkles size={18} /> Gerar {contentMode === 'carrossel' ? 'Carrossel' : 'Reel'}
      </button>
    </div>
  );
}

// ============================================================
// SLIDE RENDER
// ============================================================
const SlideRender = React.forwardRef(({ slide, numSlide, totalSlides, arquetipo, tema, brand }, ref) => {
  if (!slide) return null;
  const isLight = arquetipo === 'minimalist' || arquetipo === 'twitter_quote';
  const bg = tema?.bgOverride || (isLight ? '#FFFFFF' : '#0a0a0a');
  const fg = tema?.fgOverride || (isLight ? '#0a0a0a' : '#FFFFFF');
  const fonte = tema?.fonte || 'Inter';
  const isCapa = slide.tipo === 'capa' || numSlide === 1;
  const isCTA = slide.tipo === 'cta' || numSlide === totalSlides;

  const renderTitulo = (texto, destaque) => {
    if (!texto) return null;
    const lines = texto.split('\n');
    return lines.map((line, lineIdx) => {
      if (!destaque) return <div key={lineIdx}>{line}{lineIdx < lines.length - 1 && <br />}</div>;
      const parts = line.split(new RegExp(`(${destaque})`, 'gi'));
      return (
        <div key={lineIdx}>
          {parts.map((p, i) =>
            p.toLowerCase() === destaque.toLowerCase()
              ? <span key={i} style={{ background: tema.hl, color: tema.hlText, padding: '0 12px 6px 12px', borderRadius: 8, display: 'inline-block', margin: '0 2px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{p}</span>
              : <span key={i}>{p}</span>
          )}
        </div>
      );
    });
  };

  return (
    <div ref={ref} style={{ width: 1080, height: 1350, background: bg, color: fg, padding: 80, fontFamily: fonte + ', sans-serif', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 60 }}>
        <BrandPhoto photoUrl={brand.fotoUrl} size={64} />
        <div>
          <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.1 }}>{brand.nome}</div>
          <div style={{ fontSize: 18, opacity: 0.6, lineHeight: 1.1, display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
            @{brand.handle} {brand.verificado && <BadgeCheck size={20} style={{ color: '#1D9BF0' }} fill="#1D9BF0" />}
          </div>
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {slide.numeracao && <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 200, fontWeight: 900, color: tema.hl, lineHeight: 1, opacity: 0.15, position: 'absolute', top: 100, right: 80 }}>{slide.numeracao}</div>}
        <h2 style={{ fontSize: isCapa ? 110 : 90, fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.025em', margin: 0 }}>
          {renderTitulo(slide.titulo, slide.destaque)}
        </h2>
        {slide.corpo && <p style={{ fontSize: 32, opacity: 0.7, marginTop: 40, lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>{slide.corpo}</p>}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, fontSize: 18, opacity: 0.5 }}>
        <span>@{brand.handle}</span>
        {!isCTA && numSlide < totalSlides && <span>arrasta →</span>}
        {isCTA && <span style={{ color: tema.hl, fontWeight: 700 }}>LINK NA BIO</span>}
      </div>
    </div>
  );
});

// ============================================================
// TAB IDEIAS
// ============================================================
function TabIdeias({ setTab }) {
  const ideias = [
    { id: 1, tema: 'O Stop Loss salvou minha conta de zerar 3 vezes',                    formula: 'Provocação emocional', arquetipo: 'minimalist', potencial: 'alto',      motivo: 'Polariza imediatamente. Gera comentários em massa.' },
    { id: 2, tema: 'Quanto renderia o salário mínimo investido por 30 anos',             formula: 'Reframe matemático',   arquetipo: 'twitter_quote', potencial: 'explosivo', motivo: 'Permite cálculo mental do leitor. Inspirado em viral 8,3k likes.' },
    { id: 3, tema: 'Carrosséis que traders nunca fazem (e por isso ficam invisíveis)',   formula: 'Que ninguém faz',      arquetipo: 'editorial',  potencial: 'médio',     motivo: 'Meta-conteúdo sobre comunicação.' },
    { id: 4, tema: 'Por que 95% dos traders perdem nos primeiros 6 meses',               formula: 'Promessa numerada',    arquetipo: 'trader_dark',potencial: 'alto',      motivo: 'Dado chocante + lista. CTA forte pra DM.' },
    { id: 5, tema: 'Operar 10 minutos por dia vs 8 horas por dia',                       formula: 'Paradoxo cognitivo',   arquetipo: 'twitter_quote', potencial: 'alto',   motivo: 'Vai contra o senso comum. Identifica o trader cansado.' },
    { id: 6, tema: 'A mentira do price action básico que você aprendeu em curso',        formula: 'Anti-narrativa',       arquetipo: 'minimalist', potencial: 'alto',      motivo: 'Provoca quem investiu em curso. Gera defesa e identificação.' },
    { id: 7, tema: 'Trader que opera em tilt já perdeu antes de clicar',                 formula: 'Provocação emocional', arquetipo: 'minimalist', potencial: 'médio',     motivo: 'Toca dor universal — todo trader já operou em tilt.' },
    { id: 8, tema: 'O que 9 anos de mercado me ensinaram sobre disciplina',              formula: 'Storytelling',         arquetipo: 'editorial',  potencial: 'médio',     motivo: 'Storytelling pessoal + autoridade.' },
    { id: 9, tema: 'A regra dos 3 stops que blindou minha conta',                        formula: 'Conselho específico',  arquetipo: 'trader_dark',potencial: 'alto',      motivo: 'Promessa concreta + CTA pro framework.' },
    { id: 10, tema: 'Por que indicador NÃO te dá vantagem (e o que dá)',                 formula: 'Negação de autoridade',arquetipo: 'minimalist', potencial: 'alto',      motivo: 'Quebra crença comum.' },
  ];
  const corPotencial = (p) => p === 'explosivo' ? '#ff6b00' : p === 'alto' ? '#c9a961' : '#5a5448';

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <div style={pillTag}><Lightbulb size={12} /> Brainstorm semanal</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 900, margin: '16px 0 8px', letterSpacing: '-0.02em' }}>10 ideias <em style={{ color: '#c9a961', fontWeight: 400 }}>magnéticas</em></h1>
          <p style={{ color: '#8a8478', fontSize: 13 }}>Geradas com base em tendências + voice memory + temas em alta no nicho</p>
        </div>
        <button style={btnPri} onClick={() => alert('Em produção: regenera com IA usando trends-cache')}><RefreshCw size={16} /> Regenerar</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: 16 }}>
        {ideias.map(i => (
          <div key={i.id} style={{ background: '#0d0d0d', border: '1px solid #1f1f1f', borderRadius: 12, padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: '#5a5448', letterSpacing: 1, textTransform: 'uppercase' }}>#{String(i.id).padStart(2, '0')} · {i.formula}</div>
              <div style={{ fontSize: 10, padding: '3px 10px', borderRadius: 100, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', background: corPotencial(i.potencial) + '20', color: corPotencial(i.potencial), border: `1px solid ${corPotencial(i.potencial)}40` }}>{i.potencial}</div>
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 700, lineHeight: 1.3, margin: '0 0 14px', color: '#f5f0e1' }}>{i.tema}</h3>
            <p style={{ fontSize: 12, color: '#8a8478', lineHeight: 1.5, marginBottom: 16 }}>{i.motivo}</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setTab('criar')} style={{ ...btnSec, fontSize: 12, padding: '8px 14px' }}><Sparkles size={13} /> Gerar este</button>
              <button style={{ ...btnSec, fontSize: 12, padding: '8px 14px' }}><Save size={13} /> Salvar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// TAB PERFORMANCE
// ============================================================
function TabPerformance({ setTab }) {
  const totais = POSTS_MOCK.reduce((acc, p) => ({ likes: acc.likes + p.likes, comments: acc.comments + p.comments, shares: acc.shares + p.shares, saves: acc.saves + p.saves, dms: acc.dms + p.dms }), { likes: 0, comments: 0, shares: 0, saves: 0, dms: 0 });
  const top3 = [...POSTS_MOCK].sort((a, b) => b.likes - a.likes).slice(0, 3);
  const insights = [
    { icone: Award, titulo: 'Hook formula vencedora', valor: 'Provocação emocional', detalhe: 'Suas postagens com hook emocional convertem 2,3× mais que listas numeradas' },
    { icone: Flame, titulo: 'Tema visual em alta', valor: 'Amarelo Clássico', detalhe: '4 dos seus 6 melhores posts usam esse tema' },
    { icone: TrendingUp, titulo: 'Reels superando carrosséis', valor: '+87%', detalhe: 'Seus reels têm 87% mais alcance médio' },
    { icone: Target, titulo: 'Melhor horário', valor: 'Terça/Quinta 18h', detalhe: 'Seus 3 posts mais engajados foram nesse slot' },
  ];

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <div style={pillTag}><BarChart3 size={12} /> Performance & padrões</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 900, margin: '16px 0 8px', letterSpacing: '-0.02em' }}>O que está <em style={{ color: '#c9a961', fontWeight: 400 }}>dando certo</em></h1>
        <p style={{ color: '#8a8478', fontSize: 13 }}>A IA aprende dos seus posts vencedores e replica os padrões</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 32 }}>
        <StatCard icon={Heart} label="Curtidas" valor={totais.likes.toLocaleString('pt-BR')} />
        <StatCard icon={MessageCircle} label="Comentários" valor={totais.comments.toLocaleString('pt-BR')} />
        <StatCard icon={Share2} label="Shares" valor={totais.shares.toLocaleString('pt-BR')} />
        <StatCard icon={Bookmark} label="Saves" valor={totais.saves.toLocaleString('pt-BR')} />
        <StatCard icon={Send} label="DMs" valor={totais.dms.toLocaleString('pt-BR')} highlight />
      </div>

      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: '0 0 16px' }}>🧠 Insights detectados</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12, marginBottom: 32 }}>
        {insights.map((ins, i) => {
          const Icon = ins.icone;
          return (
            <div key={i} style={{ background: 'linear-gradient(135deg, rgba(201,169,97,0.06) 0%, rgba(201,169,97,0.02) 100%)', border: '1px solid rgba(201,169,97,0.25)', borderRadius: 12, padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(201,169,97,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon size={16} style={{ color: '#c9a961' }} /></div>
                <div style={{ fontSize: 11, color: '#8a8478', letterSpacing: 1, textTransform: 'uppercase' }}>{ins.titulo}</div>
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: '#f5f0e1', marginBottom: 6 }}>{ins.valor}</div>
              <p style={{ fontSize: 12, color: '#8a8478', lineHeight: 1.5 }}>{ins.detalhe}</p>
            </div>
          );
        })}
      </div>

      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: '0 0 16px' }}>🏆 Top 3 vencedores · pode replicar</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
        {top3.map((p, idx) => (
          <div key={p.id} style={{ background: '#0d0d0d', border: '1px solid #1f1f1f', borderRadius: 12, padding: 20, display: 'grid', gridTemplateColumns: '60px 1fr auto', gap: 18, alignItems: 'center' }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 900, color: idx === 0 ? '#c9a961' : '#5a5448', textAlign: 'center' }}>{String(idx + 1).padStart(2, '0')}</div>
            <div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
                <span style={{ fontSize: 10, padding: '2px 8px', background: '#1a1410', color: '#c9a961', borderRadius: 100, letterSpacing: 0.5, textTransform: 'uppercase' }}>{p.tipo}</span>
                <span style={{ fontSize: 10, padding: '2px 8px', background: '#0a1a0a', color: '#7ac97a', borderRadius: 100, letterSpacing: 0.5, textTransform: 'uppercase' }}>{p.hook_formula}</span>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, margin: '0 0 6px', color: '#f5f0e1' }}>{p.tema}</h3>
              <div style={{ display: 'flex', gap: 16, fontSize: 11, color: '#8a8478' }}>
                <span>❤ {p.likes.toLocaleString('pt-BR')}</span><span>💬 {p.comments}</span><span>🔁 {p.shares}</span><span>🔖 {p.saves}</span><span style={{ color: '#c9a961', fontWeight: 700 }}>📥 {p.dms} DMs</span>
              </div>
            </div>
            <button onClick={() => setTab('criar')} style={{ ...btnSec, fontSize: 12, padding: '8px 16px', whiteSpace: 'nowrap' }}><Sparkles size={13} /> Replicar</button>
          </div>
        ))}
      </div>

      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: '0 0 16px' }}>Histórico completo</h2>
      <div style={{ background: '#0d0d0d', border: '1px solid #1f1f1f', borderRadius: 12, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#111', borderBottom: '1px solid #1f1f1f' }}>
              <th style={th}>Tipo</th><th style={th}>Tema</th><th style={th}>Fórmula</th><th style={{ ...th, textAlign: 'right' }}>Likes</th><th style={{ ...th, textAlign: 'right' }}>Saves</th><th style={{ ...th, textAlign: 'right' }}>DMs</th><th style={th}></th>
            </tr>
          </thead>
          <tbody>
            {POSTS_MOCK.map(p => (
              <tr key={p.id} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={td}><span style={{ fontSize: 10, padding: '2px 8px', background: p.tipo === 'reel' ? '#1a1410' : '#1a1a1a', color: p.tipo === 'reel' ? '#c9a961' : '#8a8478', borderRadius: 100, letterSpacing: 0.5, textTransform: 'uppercase' }}>{p.tipo}</span></td>
                <td style={{ ...td, color: '#f5f0e1', fontWeight: 500 }}>{p.tema}</td>
                <td style={{ ...td, color: '#8a8478', fontSize: 12 }}>{p.hook_formula}</td>
                <td style={{ ...td, textAlign: 'right' }}>{p.likes.toLocaleString('pt-BR')}</td>
                <td style={{ ...td, textAlign: 'right' }}>{p.saves}</td>
                <td style={{ ...td, textAlign: 'right', color: '#c9a961', fontWeight: 700 }}>{p.dms}</td>
                <td style={td}><button onClick={() => setTab('criar')} style={{ background: 'transparent', border: '1px solid #2a2a2a', color: '#c9a961', padding: '4px 12px', fontSize: 11, borderRadius: 6, cursor: 'pointer' }}>Replicar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// TAB BIBLIOTECA
// ============================================================
function TabBiblioteca() {
  const items = [
    { id: 1, tema: 'Vingança depois de 3 stops seguidos',     tipo: 'carrossel', arquetipo: 'minimalist',  status: 'pronto' },
    { id: 2, tema: 'Stop hunt na abertura do mini índice',    tipo: 'reel',      arquetipo: 'trader_dark', status: 'rascunho' },
    { id: 3, tema: 'Por que SMC ganhou de price action',      tipo: 'carrossel', arquetipo: 'editorial',   status: 'pronto' },
    { id: 4, tema: 'Day trade não tem férias',                tipo: 'carrossel', arquetipo: 'minimalist',  status: 'pronto' },
  ];
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <div style={pillTag}><Library size={12} /> Biblioteca</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 900, margin: '16px 0 8px', letterSpacing: '-0.02em' }}>Conteúdos <em style={{ color: '#c9a961', fontWeight: 400 }}>salvos</em></h1>
        <p style={{ color: '#8a8478', fontSize: 13 }}>Carrosséis e Reels gerados — prontos pra postar ou editar</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 14 }}>
        {items.map(it => (
          <div key={it.id} style={{ background: '#0d0d0d', border: '1px solid #1f1f1f', borderRadius: 12, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 10, padding: '2px 8px', background: '#1a1a1a', color: '#c9a961', borderRadius: 100, letterSpacing: 0.5, textTransform: 'uppercase' }}>{it.tipo}</span>
              <span style={{ fontSize: 10, padding: '2px 8px', background: it.status === 'pronto' ? '#0a1a0a' : '#1a1410', color: it.status === 'pronto' ? '#7ac97a' : '#c9a961', borderRadius: 100, letterSpacing: 0.5, textTransform: 'uppercase' }}>{it.status}</span>
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, lineHeight: 1.3, margin: '0 0 10px', color: '#f5f0e1' }}>{it.tema}</h3>
            <div style={{ fontSize: 11, color: '#8a8478', marginBottom: 14 }}>Arquétipo: {it.arquetipo}</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button style={{ ...btnSec, fontSize: 11, padding: '6px 12px' }}><Eye size={12} /> Abrir</button>
              <button style={{ ...btnSec, fontSize: 11, padding: '6px 12px' }}><Copy size={12} /> Duplicar</button>
              <button style={{ ...btnSec, fontSize: 11, padding: '6px 12px' }}><Edit3 size={12} /> Editar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// TAB CONFIG (com photo upload)
// ============================================================
function TabConfig({ brand, setBrand }) {
  const fileInputRef = useRef(null);
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { alert('Selecione uma imagem'); return; }
    const reader = new FileReader();
    reader.onload = (ev) => setBrand(b => ({ ...b, fotoUrl: ev.target.result }));
    reader.readAsDataURL(file);
  };
  const handleUrlChange = (url) => setBrand(b => ({ ...b, fotoUrl: url || null }));
  const removerFoto = () => setBrand(b => ({ ...b, fotoUrl: null }));
  const updateField = (field, value) => setBrand(b => ({ ...b, [field]: value }));

  return (
    <div style={{ maxWidth: 880, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <div style={pillTag}><Settings size={12} /> Configurações</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 900, margin: '16px 0 8px', letterSpacing: '-0.02em' }}>Calibragem da <em style={{ color: '#c9a961', fontWeight: 400 }}>VLAB</em></h1>
        <p style={{ color: '#8a8478', fontSize: 13 }}>Branding, voice memory, integrações</p>
      </div>

      <Section label="01 / Sua marca · foto + identidade">
        <div style={{ background: '#0d0d0d', border: '1px solid #1f1f1f', borderRadius: 12, padding: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, alignItems: 'center', marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid #1f1f1f' }}>
            <BrandPhoto photoUrl={brand.fotoUrl} size={104} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#f5f0e1', marginBottom: 6 }}>Foto de perfil</div>
              <div style={{ fontSize: 12, color: '#8a8478', marginBottom: 14, lineHeight: 1.5 }}>Aparece em todos os carrosséis e reels gerados. Pode subir arquivo OU colar URL pública.</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileUpload} style={{ display: 'none' }} />
                <button onClick={() => fileInputRef.current?.click()} style={btnSec}><Plus size={14} /> Subir arquivo</button>
                {brand.fotoUrl && <button onClick={removerFoto} style={{ ...btnSec, color: '#ff9a8a', borderColor: '#3a1a1a' }}><Trash2 size={14} /> Remover</button>}
              </div>
              <div style={{ marginTop: 14 }}>
                <Label style={{ fontSize: 11 }}>Ou cole uma URL</Label>
                <input type="url" value={brand.fotoUrl && brand.fotoUrl.startsWith('http') ? brand.fotoUrl : ''} onChange={e => handleUrlChange(e.target.value)} placeholder="https://i.imgur.com/sua-foto.jpg" style={inp} />
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div><Label>Handle (sem @)</Label><input value={brand.handle} onChange={e => updateField('handle', e.target.value.replace('@', ''))} style={inp} /></div>
            <div><Label>Nome</Label><input value={brand.nome} onChange={e => updateField('nome', e.target.value)} style={inp} /></div>
            <div style={{ gridColumn: '1 / -1' }}><Label>Subtítulo</Label><input value={brand.subtitulo} onChange={e => updateField('subtitulo', e.target.value)} style={inp} /></div>
            <div style={{ gridColumn: '1 / -1' }}><Label>Bio</Label><input value={brand.bio} onChange={e => updateField('bio', e.target.value)} style={inp} /></div>
            <div><label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, color: '#f5f0e1' }}><input type="checkbox" checked={brand.verificado} onChange={e => updateField('verificado', e.target.checked)} style={{ width: 16, height: 16, accentColor: '#1D9BF0' }} /> Selo verificado <BadgeCheck size={14} style={{ color: '#1D9BF0' }} fill="#1D9BF0" /></label></div>
          </div>
          <div style={{ marginTop: 18, padding: 12, background: 'rgba(201,169,97,0.05)', border: '1px solid rgba(201,169,97,0.2)', borderRadius: 8, fontSize: 12, color: '#c9a961', display: 'flex', alignItems: 'center', gap: 8 }}><Check size={14} /> Salvo automaticamente</div>
        </div>
      </Section>

      <Section label="02 / Voice Memory">
        <div style={{ background: '#0d0d0d', border: '1px solid #1f1f1f', borderRadius: 12, padding: 20 }}>
          <Label>Termos preferidos</Label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
            {VOICE_MEMORY.termos_preferidos.map(t => <span key={t} style={{ padding: '6px 12px', background: '#1a1410', color: '#c9a961', borderRadius: 100, fontSize: 12, border: '1px solid rgba(201,169,97,0.3)' }}>{t}</span>)}
          </div>
          <Label>Frases proibidas</Label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {VOICE_MEMORY.frases_proibidas.map(t => <span key={t} style={{ padding: '6px 12px', background: '#3a1a1a', color: '#ff9a8a', borderRadius: 100, fontSize: 12, border: '1px solid rgba(255,154,138,0.3)', textDecoration: 'line-through' }}>{t}</span>)}
          </div>
        </div>
      </Section>

      <Section label="03 / Produtos & DM Triggers">
        <div style={{ background: '#0d0d0d', border: '1px solid #1f1f1f', borderRadius: 12, padding: 4 }}>
          {PRODUTOS.map((p, i) => (
            <div key={p.id} style={{ padding: 16, borderBottom: i === PRODUTOS.length - 1 ? 'none' : '1px solid #1f1f1f', display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 16, alignItems: 'center' }}>
              <div><div style={{ fontWeight: 600, color: '#f5f0e1', fontSize: 14, marginBottom: 4 }}>{p.label}</div><div style={{ fontSize: 12, color: '#8a8478' }}>{p.cta}</div></div>
              <div style={{ fontSize: 11, color: '#5a5448', letterSpacing: 1, textTransform: 'uppercase' }}>Trigger DM</div>
              <span style={{ background: '#FFE94A', color: '#0a0a0a', padding: '4px 14px', borderRadius: 6, fontWeight: 700, fontSize: 13 }}>{p.trigger}</span>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

// ============================================================
// COMPONENTES AUXILIARES
// ============================================================
function BrandPhoto({ photoUrl, size = 32 }) {
  if (photoUrl) {
    return <img src={photoUrl} alt="brand" style={{ width: size, height: size, borderRadius: '50%', flexShrink: 0, objectFit: 'cover', border: '1px solid rgba(201,169,97,0.3)' }} />;
  }
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(135deg, #a8c0d6 0%, #6b87a8 50%, #2a3a4d 100%)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: size * 0.18, left: '50%', transform: 'translateX(-50%)', width: size * 0.4, height: size * 0.4, borderRadius: '50%', background: '#d4b896' }} />
      <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: size * 0.7, height: size * 0.4, borderRadius: '50% 50% 0 0', background: '#1a1a1a' }} />
    </div>
  );
}

function ContentToggle({ ativo, onClick, icon, label }) {
  return (
    <button onClick={onClick} style={{ flex: 1, padding: '10px 16px', border: 'none', borderRadius: 8, cursor: 'pointer', background: ativo ? 'linear-gradient(135deg, #c9a961 0%, #8b7341 100%)' : 'transparent', color: ativo ? '#0a0a0a' : '#8a8478', fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
      {icon} {label}
    </button>
  );
}

function StatCard({ icon: Icon, label, valor, highlight }) {
  return (
    <div style={{ background: highlight ? 'linear-gradient(135deg, rgba(201,169,97,0.1) 0%, rgba(201,169,97,0.04) 100%)' : '#0d0d0d', border: highlight ? '1px solid rgba(201,169,97,0.3)' : '1px solid #1f1f1f', borderRadius: 12, padding: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, color: highlight ? '#c9a961' : '#8a8478', fontSize: 11, letterSpacing: 1, textTransform: 'uppercase' }}><Icon size={14} /> {label}</div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: '#f5f0e1' }}>{valor}</div>
    </div>
  );
}

const Section = ({ label, children }) => (
  <div style={{ marginBottom: 28 }}>
    <div style={{ fontSize: 11, letterSpacing: 3, color: '#c9a961', textTransform: 'uppercase', marginBottom: 14, fontWeight: 500 }}>{label}</div>
    {children}
  </div>
);

const Label = ({ children, style }) => <div style={{ fontSize: 12, color: '#8a8478', marginBottom: 8, fontWeight: 500, ...style }}>{children}</div>;

const RadioCard = ({ ativo, onClick, icon, label }) => (
  <button onClick={onClick} style={{ flex: 1, background: ativo ? 'linear-gradient(135deg, #1a1410 0%, #2a1f15 100%)' : '#111', border: ativo ? '1px solid #c9a961' : '1px solid #1f1f1f', borderRadius: 10, padding: '14px 16px', cursor: 'pointer', color: ativo ? '#c9a961' : '#8a8478', fontSize: 14, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 10 }}>
    {icon}{label}
  </button>
);

// ============== STYLES ==============
const inp = { width: '100%', background: '#111', border: '1px solid #1f1f1f', color: '#f5f0e1', padding: '12px 14px', borderRadius: 8, fontFamily: 'Inter, sans-serif', fontSize: 14, outline: 'none', boxSizing: 'border-box' };
const btnPri = { background: 'linear-gradient(135deg, #c9a961 0%, #8b7341 100%)', color: '#0a0a0a', border: 'none', padding: '14px 28px', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 10, letterSpacing: 0.3, boxShadow: '0 8px 32px rgba(201,169,97,0.2)', width: '100%', justifyContent: 'center' };
const btnSec = { background: 'transparent', border: '1px solid #2a2a2a', color: '#c9a961', padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 };
const tipoCard = (ativo) => ({ background: ativo ? 'linear-gradient(135deg, #1a1410 0%, #2a1f15 100%)' : '#111', border: ativo ? '1px solid #c9a961' : '1px solid #1f1f1f', borderRadius: 12, padding: 16, cursor: 'pointer', textAlign: 'left', color: '#f5f0e1', transition: 'all 0.15s' });
const navBtn = (disabled) => ({ background: '#111', border: '1px solid #1f1f1f', color: disabled ? '#3a3a3a' : '#c9a961', width: 36, height: 36, borderRadius: 8, cursor: disabled ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' });
const miniBtn = { background: 'transparent', border: 'none', color: '#5a5448', cursor: 'pointer', padding: 4, borderRadius: 4, display: 'flex' };
const pillTag = { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 14px', border: '1px solid rgba(201,169,97,0.3)', background: 'rgba(201,169,97,0.05)', borderRadius: 100, fontSize: 11, letterSpacing: 1.5, color: '#c9a961', textTransform: 'uppercase' };
const th = { textAlign: 'left', padding: '14px 18px', fontSize: 11, color: '#8a8478', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600 };
const td = { padding: '14px 18px', color: '#f5f0e1' };
