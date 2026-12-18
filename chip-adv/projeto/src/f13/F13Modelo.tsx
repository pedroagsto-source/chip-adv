import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { brand, font, springIn } from '../brand';
import { clamp } from '../lib';
import data from '../data/f13_beats.json';

/** F13 · Modelo "demonstração em cartões": legenda grande embaixo, cartão-demo em cima, uma etapa por frase. */
const PAPER = '#F1EDE4', INK = '#111111', LIME = brand.accent, ORG = brand.accent2;
export const F13_FRAMES = data.total;

const pop = (f: number, fps: number, d = 0) => spring({ frame: f - d, fps, config: springIn });
const card: React.CSSProperties = { background: '#fff', border: `5px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, borderRadius: 6 };
const mono: React.CSSProperties = { fontFamily: '"Courier New", monospace', fontWeight: 700 };

const Banner = ({ words }: { words: [string, boolean][] }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const k = pop(f, fps, 3);
  return (
    <div style={{ position: 'absolute', left: 80, right: 80, top: 1290, display: 'flex', justifyContent: 'center', transform: `scale(${0.85 + 0.15 * k})`, opacity: k }}>
      <div style={{ ...card, padding: '28px 44px', fontFamily: font.ui, fontWeight: 900, fontSize: 74, letterSpacing: -2, textAlign: 'center', lineHeight: 1.12 }}>
        {words.map(([w, hl], i) => <span key={i} style={{ background: hl ? LIME : 'transparent', padding: hl ? '0 14px' : 0, margin: '0 6px', display: 'inline-block' }}>{w}</span>)}
      </div>
    </div>
  );
};
const Stage = ({ children }: { children: React.ReactNode }) => (
  <div style={{ position: 'absolute', left: 90, right: 90, top: 250, height: 960, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 28 }}>{children}</div>
);
const Tag = ({ t }: { t: string }) => <div style={{ ...mono, fontSize: 30, background: INK, color: '#fff', padding: '6px 18px', letterSpacing: 2 }}>{t}</div>;

const B0 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); const s = interpolate(f, [14, 26], [0, 100], clamp);
  return <Stage><div style={{ ...card, padding: '70px 90px', transform: `scale(${pop(f, fps)}) rotate(-2deg)`, position: 'relative' }}>
    <div style={{ fontFamily: font.ui, fontWeight: 900, fontSize: 150, letterSpacing: -4 }}>/editor</div>
    <i style={{ position: 'absolute', left: 40, top: '52%', height: 22, width: `${s * 0.9}%`, background: ORG, borderRadius: 11 }} /></div></Stage>; };

const B1 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const rows = [['chip-adv', 'ativo', true], ['outro-plugin', 'inativo', false], ['meu-plugin', 'inativo', false]] as const;
  return <Stage><Tag t="CLAUDE.AI › PERSONALIZAÇÃO › PLUGINS" /><div style={{ ...card, width: '100%', padding: 34, transform: `scale(${pop(f, fps)})` }}>
    {rows.map(([n, s, on], i) => <div key={i} style={{ ...mono, display: 'flex', justifyContent: 'space-between', fontSize: 40, padding: '20px 18px', background: on ? LIME : 'transparent', borderBottom: `3px solid ${INK}22`, opacity: on ? 1 : 0.45 }}><span>■ {n}</span><span style={{ fontSize: 30 }}>{s}</span></div>)}
    <div style={{ ...mono, fontSize: 30, marginTop: 24 }}>ATIVANDO O CHIP ADV…</div>
    <div style={{ height: 22, border: `4px solid ${INK}`, marginTop: 10 }}><div style={{ height: '100%', width: `${interpolate(f, [10, 70], [0, 100], clamp)}%`, background: ORG }} /></div></div></Stage>; };

const B2 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); const n = Math.round(interpolate(f, [6, 44], [0, 20], clamp));
  return <Stage><div style={{ ...card, width: '100%', padding: 34, transform: `scale(${pop(f, fps)})` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, height: 260 }}>
      {Array.from({ length: 36 }).map((_, i) => { const gap = [7, 8, 15, 16, 24, 25, 30].includes(i); const h = gap ? 10 : 40 + ((i * 53) % 170); const cut = interpolate(f, [10 + i, 18 + i], [0, 1], clamp);
        return <div key={i} style={{ flex: 1, height: gap ? 10 + (1 - cut) * 60 : h, background: gap ? ORG : INK, opacity: gap ? 0.4 + 0.6 * cut : 1 }} />; })}</div>
    <div style={{ ...mono, fontSize: 34, marginTop: 20 }}>SILÊNCIOS DETECTADOS → CORTADOS</div></div>
    <div style={{ fontFamily: font.ui, fontWeight: 900, fontSize: 200, letterSpacing: -6, lineHeight: 1 }}>{n}<span style={{ fontSize: 56, letterSpacing: 0 }}> pausas</span></div></Stage>; };

const B3 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); const ws = ['OLHA', 'COMO', 'FICOU!'];
  return <Stage><div style={{ ...card, width: 560, height: 820, background: '#222', position: 'relative', overflow: 'hidden', transform: `scale(${pop(f, fps)})` }}>
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#3a3a44,#15151a)' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 150, textAlign: 'center', fontFamily: font.ui, fontWeight: 900, fontSize: 76, color: '#fff' }}>
      {ws.map((w, i) => { const k = pop(f, fps, 10 + i * 14); const hot = i === 2; return <span key={i} style={{ display: 'inline-block', margin: '0 8px', opacity: k, transform: `scale(${0.6 + 0.4 * k})`, background: hot ? LIME : 'transparent', color: hot ? INK : '#fff', padding: hot ? '0 12px' : 0 }}>{w}</span>; })}</div></div>
    <Tag t="LEGENDA · PALAVRA POR PALAVRA" /></Stage>; };

const FX = ['ZOOM', 'FLASH', 'SHAKE', 'WHOOSH', 'IMPACTO', 'POP', 'CLIQUE'];
const B4 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return <Stage><div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center' }}>
    {FX.map((x, i) => { const k = pop(f, fps, 4 + i * 6); return <div key={x} style={{ ...card, fontFamily: font.ui, fontWeight: 900, fontSize: 60, padding: '22px 34px', background: i % 3 === 0 ? LIME : '#fff', transform: `scale(${k}) rotate(${(i % 2 ? 1 : -1) * 2}deg)` }}>{x}</div>; })}</div>
    <div style={{ ...mono, fontSize: 38 }}>7 EFEITOS NA MEDIDA CERTA</div></Stage>; };

const B5 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return <Stage><div style={{ ...card, width: '100%', padding: 40, transform: `scale(${pop(f, fps)})` }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 330 }}>
      {Array.from({ length: 28 }).map((_, i) => <div key={i} style={{ flex: 1, background: i % 4 === 0 ? ORG : INK, height: 60 + Math.abs(Math.sin(f / 5 + i * 0.7)) * 250 }} />)}</div>
    <div style={{ ...mono, fontSize: 36, marginTop: 22 }}>♪ TRILHA SONORA NO FUNDO</div></div></Stage>; };

const B6 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); const s = pop(f, fps, 26);
  return <Stage><div style={{ ...card, width: '100%', padding: 30, position: 'relative', opacity: interpolate(f, [26, 40], [1, 0.35], clamp) }}>
    {[['V1', 760], ['A1', 600], ['A2', 420], ['FX', 300]].map(([n, w], i) => <div key={n as string} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}><span style={{ ...mono, fontSize: 30, width: 60 }}>{n}</span><div style={{ height: 52, width: w as number, background: i === 0 ? INK : '#bbb', border: `3px solid ${INK}` }} /></div>)}</div>
    <div style={{ position: 'absolute', top: 480, transform: `scale(${s}) rotate(-6deg)`, fontFamily: font.ui, fontWeight: 900, fontSize: 120, color: '#fff', background: ORG, border: `6px solid ${INK}`, padding: '6px 40px', boxShadow: `10px 10px 0 ${INK}` }}>SEM TIMELINE</div></Stage>; };

const B7 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); const txt = 'edita pra mim'; const n = Math.min(txt.length, Math.max(0, Math.floor((f - 12) / 2.2)));
  return <Stage><div style={{ ...card, width: '100%', padding: 36, transform: `scale(${pop(f, fps)})` }}>
    <div style={{ ...mono, fontSize: 30, opacity: 0.6, marginBottom: 20 }}>✦ SUA IA</div>
    <div style={{ display: 'inline-block', ...card, boxShadow: 'none', background: INK, color: '#fff', padding: '14px 26px', ...mono, fontSize: 36, marginBottom: 24 }}>■ video_gravado.mov</div>
    <div style={{ ...card, boxShadow: 'none', padding: '26px 30px', ...mono, fontSize: 54, minHeight: 100 }}>{txt.slice(0, n)}<span style={{ opacity: f % 14 < 7 ? 1 : 0 }}>▌</span></div></div></Stage>; };

const B8 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); const k = pop(f, fps, 6);
  return <Stage><div style={{ ...card, padding: 34, display: 'flex', gap: 30, alignItems: 'center', transform: `scale(${pop(f, fps)})` }}>
    <div style={{ ...card, boxShadow: 'none', width: 190, height: 260, background: INK, display: 'grid', placeItems: 'center', color: LIME, fontSize: 90 }}>▶</div>
    <div><div style={{ fontFamily: font.ui, fontWeight: 900, fontSize: 58 }}>reel_final.mp4</div><div style={{ ...mono, fontSize: 34, marginTop: 10 }}>1080×1920 · 0:41</div></div></div>
    <div style={{ fontFamily: font.ui, fontWeight: 900, fontSize: 110, background: LIME, border: `6px solid ${INK}`, padding: '4px 44px', boxShadow: `10px 10px 0 ${INK}`, transform: `scale(${k})` }}>✓ PRONTO</div></Stage>; };

const B9 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); const items = ['PAUSAS CORTADAS', 'LEGENDA DINÂMICA', 'EFEITOS DE SOM E ZOOM', 'TRILHA MIXADA'];
  return <Stage><div style={{ ...card, width: '100%', padding: 40, transform: `scale(${pop(f, fps)})` }}>
    <div style={{ background: INK, color: '#fff', ...mono, fontSize: 36, padding: '14px 22px', marginBottom: 24 }}>● O QUE FOI FEITO NO SEU VÍDEO</div>
    {items.map((t, i) => <div key={t} style={{ display: 'flex', gap: 22, alignItems: 'center', fontFamily: font.ui, fontWeight: 800, fontSize: 52, padding: '16px 0', borderBottom: `3px solid ${INK}22`, opacity: pop(f, fps, 8 + i * 10) }}>
      <span style={{ width: 54, height: 54, border: `4px solid ${INK}`, background: interpolate(f, [14 + i * 10, 20 + i * 10], [0, 1], clamp) > 0.5 ? LIME : '#fff', display: 'grid', placeItems: 'center', fontSize: 40 }}>{f > 16 + i * 10 ? '✓' : ''}</span>{t}</div>)}</div></Stage>; };

const B10 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); const st = [['1', 'Instale o CHIP ADV'], ['2', 'Grave e mande o vídeo'], ['3', 'Escreva: edita pra mim']];
  return <Stage><Tag t="PRA INSTALAR" />{st.map(([n, t], i) => <div key={n} style={{ ...card, width: '100%', display: 'flex', alignItems: 'center', gap: 26, padding: '28px 34px', transform: `scale(${pop(f, fps, 6 + i * 12)})` }}>
    <div style={{ background: i === 0 ? LIME : INK, color: i === 0 ? INK : '#fff', fontFamily: font.ui, fontWeight: 900, fontSize: 64, width: 96, height: 96, display: 'grid', placeItems: 'center', border: `4px solid ${INK}` }}>{n}</div>
    <div style={{ fontFamily: font.ui, fontWeight: 900, fontSize: 56 }}>{t}</div></div>)}</Stage>; };

const B11 = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return <Stage><div style={{ fontFamily: font.ui, fontWeight: 900, fontSize: 150, letterSpacing: -5, whiteSpace: 'nowrap', transform: `scale(${pop(f, fps)})` }}>CHIP <span style={{ background: LIME, padding: '0 20px' }}>ADV</span></div>
    <div style={{ ...card, fontFamily: font.ui, fontWeight: 900, fontSize: 56, padding: '16px 36px', opacity: pop(f, fps, 10) }}>VOCÊ FALA · ELE EDITA</div></Stage>; };

const BEATS: { v: () => JSX.Element; w: [string, boolean][]; sfx: string }[] = [
  { v: B0, w: [['NÃO É UM', false], ['EDITOR.', true]], sfx: 'impact' },
  { v: B1, w: [['É A SUA', false], ['IA', true]], sfx: 'whoosh' },
  { v: B2, w: [['ELA CORTA AS', false], ['PAUSAS.', true]], sfx: 'tick' },
  { v: B3, w: [['LEGENDA', false], ['PALAVRA POR PALAVRA', true]], sfx: 'pop' },
  { v: B4, w: [['ZOOM, FLASH E', false], ['EFEITOS.', true]], sfx: 'flash' },
  { v: B5, w: [['E AINDA A', false], ['TRILHA.', true]], sfx: 'shimmer' },
  { v: B6, w: [['SEM', false], ['TIMELINE.', true]], sfx: 'impact' },
  { v: B7, w: [['SÓ ESCREVE:', false], ['EDITA PRA MIM.', true]], sfx: 'type' },
  { v: B8, w: [['TE ENTREGA O', false], ['VÍDEO PRONTO.', true]], sfx: 'ding' },
  { v: B9, w: [['TUDO NO', false], ['MESMO ARQUIVO.', true]], sfx: 'pop' },
  { v: B10, w: [['INSTALA', false], ['UMA VEZ.', true]], sfx: 'whoosh' },
  { v: B11, w: [['SAIBA MAIS', true], ['↓', false]], sfx: 'shimmer' },
];

const Progress = () => { const f = useCurrentFrame(); const p = f / F13_FRAMES;
  return <div style={{ position: 'absolute', left: 60, right: 60, top: 110, height: 16, display: 'flex', gap: 5 }}>
    {Array.from({ length: 36 }).map((_, i) => <div key={i} style={{ flex: 1, background: i / 36 < p ? INK : `${INK}33` }} />)}</div>; };

export const F13Modelo = () => (
  <AbsoluteFill style={{ background: PAPER, fontFamily: font.ui, color: INK }}>
    <Progress />
    {data.beats.map((b) => { const B = BEATS[b.i]; return (
      <Sequence key={b.i} from={b.start} durationInFrames={b.dur}>
        <AbsoluteFill><B.v /><Banner words={B.w} /></AbsoluteFill>
        <Audio src={staticFile(`sfx/${B.sfx}.wav`)} volume={0.35} />
        <Audio src={staticFile(b.audio)} volume={1} />
      </Sequence>); })}
    {/* botão final */}
    <Sequence from={data.beats[11].start + 12}><div style={{ position: 'absolute', left: 0, right: 0, top: 1560, display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: LIME, border: `6px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, fontFamily: font.ui, fontWeight: 900, fontSize: 68, padding: '26px 70px', borderRadius: 999 }}>Saiba mais →</div></div></Sequence>
  </AbsoluteFill>
);
