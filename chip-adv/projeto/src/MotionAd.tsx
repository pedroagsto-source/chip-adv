import { createContext, useContext } from 'react';
import { AbsoluteFill, Audio, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { brand, font } from './brand';
import { clipe, Lang, LangCtx, useLang, useTx } from './lang';

/** Variante do F5: mesma estrutura e mesmo tempo (o áudio é o mesmo), muda gancho, cor, ordem dos efeitos e textos. */
export type Variant = {
  hook: string[]; hot: string; accent: string; order: number[]; tag: string;
  tagline: [string, string]; cta: string; sub: [string, string];
  bg?: { hook: string; cta: string };
};
export const DEFAULT_V: Variant = {
  hook: ['quanto', 'tempo', 'você', 'perde', 'editando', 'Reels?'], hot: 'editando', accent: brand.accent, order: [0, 1, 2, 3, 4, 5],
  tag: 'VOLTOU ASSIM ↓', tagline: ['Você fala.', 'O CHIP ADV '], cta: 'Saiba mais →',
  sub: ['2 gravações · 20 pausas cortadas', 'legenda · 7 efeitos · trilha'],
};
const VCtx = createContext<Variant>(DEFAULT_V);
/** Foto de fundo com zoom lento (Ken Burns) e degradê escuro para o texto ler bem. */
const Photo = ({ src, from = 1.04, to = 1.16, blur = 0, dim = 0, origin = '50% 35%', grad = 'bottom' }: { src: string; from?: number; to?: number; blur?: number; dim?: number; origin?: string; grad?: 'bottom' | 'both' | 'none' }) => {
  const f = useCurrentFrame(); const { durationInFrames } = useVideoConfig();
  const z = interpolate(f, [0, durationInFrames], [from, to], clamp);
  const g = grad === 'bottom' ? 'linear-gradient(180deg, rgba(11,11,15,.1) 0%, rgba(11,11,15,0) 35%, rgba(11,11,15,.88) 100%)'
    : grad === 'both' ? 'linear-gradient(180deg, rgba(11,11,15,.8) 0%, rgba(11,11,15,0) 34%, rgba(11,11,15,0) 58%, rgba(11,11,15,.9) 100%)' : 'none';
  return <AbsoluteFill>
    <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`, transformOrigin: origin, filter: `blur(${blur}px) brightness(${1 - dim})` }} />
    <AbsoluteFill style={{ background: g }} />
  </AbsoluteFill>;
};
const useV = () => useContext(VCtx);

/** F5 · Motion sem rosto: pergunta → "edita pra mim" → montagem de efeitos → números → CTA. 630 frames (21 s). */
export const MOTION_FRAMES = 630;
export const MOTION_FRAMES_ES = 725;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const pop = (f: number, fps: number, d = 0) => spring({ frame: f - d, fps, config: { damping: 13, stiffness: 210, mass: 0.6 } });

const Pergunta = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const es = useLang() === 'es'; const v = useV();
  const w = es ? ['¿cuánto', 'tiempo', 'pierdes', 'editando', 'Reels?'] : v.hook;
  return (
    <AbsoluteFill style={{ justifyContent: v.bg && !es ? 'flex-end' : 'center', padding: v.bg && !es ? '0 90px 150px' : '0 90px' }}>
      {v.bg && !es && <Photo src={v.bg.hook} origin="50% 30%" grad="bottom" />}
      <div style={{ fontFamily: font.ui, fontWeight: 900, fontSize: 150, color: brand.ink, letterSpacing: -5, transform: `scale(${pop(f, fps)})`, transformOrigin: '0 50%' }}>{es ? 'Abogado,' : 'Advogado,'}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 26px', marginTop: 10 }}>
        {w.map((x, i) => {
          const k = pop(f, fps, 12 + i * 5);
          const hot = x === (es ? 'editando' : v.hot);
          return <span key={i} style={{ fontFamily: hot ? font.serif : font.ui, fontStyle: hot ? 'italic' : 'normal', fontWeight: hot ? 400 : 900,
            fontSize: hot ? 140 : 118, lineHeight: 1.1, letterSpacing: hot ? 0 : -4, color: hot ? v.accent : brand.ink, opacity: k, transform: `translateY(${(1 - k) * 50}px)` }}>{x}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

const Chat = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const tx = useTx(); const v = useV();
  const txt = tx('edita pra mim', 'edítalo por mí'); const n = Math.floor(interpolate(f, [26, 26 + txt.length * 2.2], [0, txt.length], clamp));
  const enviado = f >= 62; const env = pop(f, fps, 62); const arq = pop(f, fps, 4); const pensa = f >= 78;
  return (
    <AbsoluteFill style={{ background: '#F5F2EA', padding: '300px 80px', fontFamily: font.ui }}>
      <div style={{ fontWeight: 800, fontSize: 40, color: '#777', marginBottom: 40 }}>{tx('✦ Sua IA', '✦ Tu IA')}</div>
      <div style={{ alignSelf: 'flex-end', display: 'flex', alignItems: 'center', gap: 22, background: '#1b1b1f', color: '#fff', borderRadius: 34, padding: '26px 34px', transform: `scale(${arq})`, transformOrigin: '100% 50%' }}>
        <span style={{ background: '#E8643C', borderRadius: 12, padding: '14px 12px', fontWeight: 900, fontSize: 24 }}>.MD</span>
        <span style={{ fontWeight: 800, fontSize: 46 }}>{tx('CHIP_ADV.md', 'CHIP_ABOGADO.md')}</span>
      </div>
      {enviado && <div style={{ alignSelf: 'flex-end', marginTop: 24, background: '#1b1b1f', color: v.accent, borderRadius: 34, padding: '26px 40px', fontWeight: 900, fontSize: 72, transform: `scale(${env})`, transformOrigin: '100% 50%' }}>{txt}</div>}
      {pensa && <div style={{ marginTop: 30, alignSelf: 'flex-start', background: '#fff', border: '2px solid #e3ddd0', borderRadius: 34, padding: '28px 40px', display: 'flex', gap: 14 }}>
        {[0, 1, 2].map((i) => <i key={i} style={{ width: 22, height: 22, borderRadius: 11, background: '#999', opacity: 0.35 + 0.65 * Math.abs(Math.sin((f + i * 6) / 6)) }} />)}
      </div>}
      <div style={{ position: 'absolute', left: 80, right: 80, bottom: 300, background: '#fff', border: '2px solid #e3ddd0', borderRadius: 40, padding: '30px 36px', fontSize: 48, fontWeight: 600, color: enviado ? '#aaa' : '#1b1b1f', display: 'flex', justifyContent: 'space-between' }}>
        <span>{enviado ? tx('Escreva…', 'Escribe…') : txt.slice(0, n) + (f % 16 < 8 && n < txt.length ? '|' : '')}</span>
        <span style={{ width: 64, height: 64, borderRadius: 32, background: '#1b1b1f', color: v.accent, display: 'grid', placeItems: 'center', fontWeight: 900 }}>↑</span>
      </div>
    </AbsoluteFill>
  );
};

const CLIPES: [string, string, string][] = [['e05', 'Zoom de impacto', 'Zoom de impacto'], ['e17', 'Palavra de vidro', 'Palabra de vidrio'], ['e07', 'Checklist', 'Checklist'], ['e16', 'Capa de revista', 'Portada de revista'], ['e11', 'Bastidor do editor', 'Detrás de cámaras'], ['e12', 'Recorte + botão', 'Recorte + botón']];
const SEG = 36;
const Montagem = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const es = useLang() === 'es'; const v = useV();
  const ord = v.order.map((n) => CLIPES[n]);
  const i = Math.min(ord.length - 1, Math.floor(f / SEG)); const lf = f - i * SEG; const k = pop(lf, fps);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', top: 170, fontFamily: font.ui, fontWeight: 800, fontSize: 40, letterSpacing: 4, color: brand.muted }}>{es ? 'VOLVIÓ ASÍ ↓' : v.tag}</div>
      {ord.map(([c], j) => (
        <Sequence key={c} from={j * SEG} durationInFrames={SEG}>
          <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 720, height: 1280, borderRadius: 60, overflow: 'hidden', boxShadow: `0 0 0 4px ${v.accent}, 0 40px 100px rgba(0,0,0,.6)`, transform: `scale(${0.92 + 0.08 * k}) rotate(${(j % 2 ? 1 : -1) * (1 - k) * 4}deg)` }}>
              <OffthreadVideo src={staticFile(clipe(useLang(), c))} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </AbsoluteFill>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.25} />
        </Sequence>
      ))}
      <div style={{ position: 'absolute', bottom: 190, fontFamily: font.ui, fontWeight: 900, fontSize: 64, color: brand.bg, background: v.accent, padding: '10px 30px', borderRadius: 18, transform: `scale(${k})` }}>{ord[i][es ? 2 : 1]}</div>
    </AbsoluteFill>
  );
};

const Numeros = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const tx = useTx(); const v = useV();
  const risca = interpolate(f, [24, 36], [0, 100], clamp); const k2 = pop(f, fps, 40); const k3 = pop(f, fps, 62);
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', fontFamily: font.ui }}>
      {v.bg && <Photo src={v.bg.hook} blur={22} dim={0.62} from={1.25} to={1.1} grad="none" />}
      <div style={{ position: 'relative', zIndex: 1, fontWeight: 900, fontSize: 230, color: brand.muted, letterSpacing: -8, opacity: pop(f, fps) }}>0:52
        <i style={{ position: 'absolute', left: 0, top: '52%', height: 18, width: `${risca}%`, background: brand.accent2, borderRadius: 9 }} /></div>
      <div style={{ position: 'relative', fontWeight: 900, fontSize: 330, color: v.accent, letterSpacing: -12, lineHeight: 1, transform: `scale(${k2})` }}>0:41</div>
      <div style={{ position: 'relative', marginTop: 40, fontWeight: 800, fontSize: 48, color: brand.ink, textAlign: 'center', lineHeight: 1.4, opacity: k3 }}>{tx(v.sub[0], '2 grabaciones · 20 pausas cortadas')}<br />{tx(v.sub[1], 'subtítulos · 7 efectos · música')}</div>
    </AbsoluteFill>
  );
};

const Cta = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const tx = useTx(); const v = useV();
  const click = 62; const press = f >= click && f < click + 6 ? 0.93 : 1;
  const B = !!v.bg;
  const cx = interpolate(f, [30, click - 2], [940, B ? 600 : 640], clamp), cy = interpolate(f, [30, click - 2], [1650, B ? 1610 : 1290], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: B ? 'space-between' : 'center', alignItems: 'center', fontFamily: font.ui, textAlign: 'center', padding: B ? '120px 0 130px' : 0 }}>
      {B && <Photo src={v.bg!.cta} origin="50% 40%" grad="both" />}
      <div style={{ position: 'relative' }}>
      <div style={{ fontWeight: 900, fontSize: 96, letterSpacing: 2, transform: `scale(${pop(f, fps)})` }}>CHIP <span style={{ color: v.accent }}>{tx('ADV', 'ABOGADO')}</span></div>
      <div style={{ marginTop: 30, fontWeight: 900, fontSize: 104, lineHeight: 1.05, letterSpacing: -3, opacity: pop(f, fps, 8) }}>{tx(v.tagline[0], 'Tú hablas.')}<br />{tx(v.tagline[1], 'El CHIP ')}<span style={{ fontFamily: font.serif, fontStyle: 'italic', fontWeight: 400, color: v.accent }}>edita.</span></div>
      </div>
      <div style={{ position: 'relative' }}>
      <div style={{ marginTop: B ? 0 : 80, background: v.accent, color: brand.bg, fontWeight: 900, fontSize: 64, padding: '34px 70px', borderRadius: 999, transform: `scale(${pop(f, fps, 18) * press})`, boxShadow: `0 20px 60px ${v.accent}55` }}>{tx(v.cta, 'Manda EDITA por el direct →')}</div>
      <div style={{ marginTop: 30, fontWeight: 600, fontSize: 38, color: brand.muted, opacity: pop(f, fps, 26) }}>{tx('Garantia de 7 dias', 'Garantía de 7 días')}</div>
      </div>
      {f >= 30 && <svg width={110} height={110} viewBox="0 0 24 24" style={{ position: 'absolute', left: cx, top: cy }}><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#111" strokeWidth={1.3} strokeLinejoin="round" /></svg>}
      <Sequence from={click} durationInFrames={20}><Audio src={staticFile('sfx/click.wav')} volume={0.6} /></Sequence>
    </AbsoluteFill>
  );
};

/* início de cada cena: pergunta, chat, montagem, números, CTA, fim */
const CENAS: Record<Lang, number[]> = { pt: [0, 78, 186, 402, 516, 630], es: [0, 105, 213, 429, 590, 725] };
export const MotionAd = ({ lang = 'pt', v = DEFAULT_V }: { lang?: Lang; v?: Variant }) => {
  const c = CENAS[lang], N = c[5], es = lang === 'es';
  return <LangCtx.Provider value={lang}><VCtx.Provider value={v}>
  <AbsoluteFill style={{ background: brand.bg, color: brand.ink }}>
    <Sequence durationInFrames={c[1]}><Pergunta /><Audio src={staticFile('sfx/impact.wav')} volume={0.45} /></Sequence>
    <Sequence from={c[1]} durationInFrames={c[2] - c[1]}><Chat /><Sequence from={62}><Audio src={staticFile('sfx/pop.wav')} volume={0.45} /></Sequence></Sequence>
    <Sequence from={c[2]} durationInFrames={c[3] - c[2]}><Montagem /></Sequence>
    <Sequence from={c[3]} durationInFrames={c[4] - c[3]}><Numeros /><Sequence from={40}><Audio src={staticFile('sfx/impact.wav')} volume={0.4} /></Sequence></Sequence>
    <Sequence from={c[4]} durationInFrames={N - c[4]}><Cta /><Audio src={staticFile('sfx/shimmer.wav')} volume={0.3} /></Sequence>
    {es && [0, 1, 2, 3, 4].map((i) => <Sequence key={i} from={c[i] + (i === 0 ? 2 : 3)} layout="none"><Audio src={staticFile(`es/f5_l${i + 1}.wav`)} volume={1} /></Sequence>)}
    <Audio src={staticFile('music/bed.wav')} volume={(f) => interpolate(f, [0, 10, N - 20, N], [0, es ? 0.16 : 0.42, es ? 0.16 : 0.42, 0], clamp)} />
  </AbsoluteFill></VCtx.Provider></LangCtx.Provider>;
};

/** 10 variações do F5 (PT). Mesmo tempo de cena e mesmos efeitos de som; muda o gancho, a cor, a ordem dos efeitos e os textos. */
const G = brand.accent, T = brand.teal, O = brand.accent2, P = brand.pink, Y = '#FFD23C';
export const VARIANTS: Variant[] = [
  { hook: ['você', 'ainda', 'edita', 'seus', 'vídeos', 'na mão?'], hot: 'na mão?', accent: G, order: [0, 1, 2, 3, 4, 5], tag: 'VOLTOU ASSIM ↓', tagline: ['Você fala.', 'O CHIP ADV '], cta: 'Saiba mais →', sub: ['2 gravações · 20 pausas cortadas', 'legenda · 7 efeitos · trilha'] },
  { hook: ['e', 'se', 'a', 'IA', 'editasse', 'o seu', 'Reels?'], hot: 'editasse', accent: T, order: [5, 4, 3, 2, 1, 0], tag: 'FICOU ASSIM ↓', tagline: ['Você grava.', 'A IA '], cta: 'Saiba mais →', sub: ['2 gravações · 20 pausas cortadas', 'legenda · 7 efeitos · trilha'] },
  { hook: ['quantas', 'horas', 'por', 'semana', 'você', 'perde', 'editando?'], hot: 'horas', accent: O, order: [1, 3, 0, 5, 2, 4], tag: 'O RESULTADO ↓', tagline: ['Você fala.', 'O CHIP ADV '], cta: 'Saiba mais →', sub: ['2 gravações · 20 pausas cortadas', 'legenda · 7 efeitos · trilha'] },
  { hook: ['cansou', 'de', 'pagar', 'editor', 'pro', 'seu', 'Reels?'], hot: 'editor', accent: P, order: [2, 0, 4, 1, 5, 3], tag: 'SEM EDITOR ↓', tagline: ['Você fala.', 'O CHIP ADV '], cta: 'Saiba mais →', sub: ['2 gravações · 20 pausas cortadas', 'legenda · 7 efeitos · trilha'] },
  { hook: ['grave', 'do', 'jeito', 'que', 'sair.', 'A IA edita.'], hot: 'edita.', accent: G, order: [4, 2, 0, 5, 3, 1], tag: 'VOLTOU ASSIM ↓', tagline: ['Você grava.', 'O CHIP ADV '], cta: 'Saiba mais →', sub: ['2 gravações · 20 pausas cortadas', 'legenda · 7 efeitos · trilha'] },
  { hook: ['seu', 'próximo', 'Reels', 'pode', 'sair', 'pronto', 'em minutos.'], hot: 'minutos.', accent: Y, order: [0, 3, 1, 4, 2, 5], tag: 'PRONTO ↓', tagline: ['Você fala.', 'O CHIP ADV '], cta: 'Saiba mais →', sub: ['2 gravações · 20 pausas cortadas', 'legenda · 7 efeitos · trilha'] },
  { hook: ['editar', 'vídeo', 'não', 'precisa', 'ser', 'sofrimento.'], hot: 'sofrimento.', accent: O, order: [3, 5, 2, 0, 1, 4], tag: 'SEM SOFRIMENTO ↓', tagline: ['Você fala.', 'O CHIP ADV '], cta: 'Saiba mais →', sub: ['2 gravações · 20 pausas cortadas', 'legenda · 7 efeitos · trilha'] },
  { hook: ['um', 'arquivo', 'e', 'uma', 'frase:', 'edita pra mim.'], hot: 'edita pra mim.', accent: T, order: [1, 0, 5, 4, 3, 2], tag: 'VOLTOU ASSIM ↓', tagline: ['Você fala.', 'O CHIP ADV '], cta: 'Saiba mais →', sub: ['2 gravações · 20 pausas cortadas', 'legenda · 7 efeitos · trilha'] },
  { hook: ['você', 'grava.', 'A', 'IA', 'corta,', 'legenda', 'e põe efeito.'], hot: 'legenda', accent: P, order: [5, 2, 3, 1, 0, 4], tag: 'TUDO PRONTO ↓', tagline: ['Você grava.', 'O CHIP ADV '], cta: 'Saiba mais →', sub: ['2 gravações · 20 pausas cortadas', 'legenda · 7 efeitos · trilha'] },
  { hook: ['para', 'de', 'perder', 'o', 'fim de semana', 'editando', 'Reels.'], hot: 'fim de semana', accent: G, order: [2, 4, 1, 3, 5, 0], tag: 'VOLTOU ASSIM ↓', tagline: ['Você fala.', 'O CHIP ADV '], cta: 'Saiba mais →', sub: ['2 gravações · 20 pausas cortadas', 'legenda · 7 efeitos · trilha'] },
];

/** Variante com o rosto do Pedro gerado em outros cenários (fal.ai): escritório no gancho e nos números, fórum no fechamento. */
export const VARIANT_FACE: Variant = {
  ...VARIANTS[0], hook: ['quanto', 'tempo', 'você', 'perde', 'editando', 'Reels?'], hot: 'editando', accent: brand.accent,
  tag: 'VOLTOU ASSIM ↓', tagline: ['Você fala.', 'O CHIP ADV '], bg: { hook: 'f5face/escritorio.jpg', cta: 'f5face/forum.jpg' },
};
