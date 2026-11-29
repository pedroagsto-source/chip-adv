import { AbsoluteFill, Audio, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { brand, font, springIn } from '../brand';
import { flash, shake } from '../lib';
import { GRADE } from '../camera';
import { Grade } from '../components/Grade';
import edl from '../data/f12_edl.json';

type W = { w: string; s: number; e: number; k: boolean };
type C = { i: number; from: number; start: number; dur: number; words: W[]; text: string };
const chunks = edl.chunks as (C & { mute?: boolean; audio?: string })[];
export const F12_FRAMES: number = edl.total;

/** Palavras-chave do CHIP ADV: aparecem com pílula verde na legenda. */
const KEYWORDS = new Set(['CURSO', 'CLAUDE', 'EDITAR', 'EDITA', 'MÁGICA', 'MÉTODO', 'SIMPLES', 'EMBAIXO']);
const clean = (w: string) => w.replace(/[^\p{L}]/gu, '');
const isKey = (w: string) => KEYWORDS.has(clean(w).toUpperCase());

const at = (g: number) => chunks.find((c) => g >= c.start && g < c.start + c.dur) ?? chunks[chunks.length - 1];
const ease = (t: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

/** Grupos de até 3 palavras, em frames globais. Cada grupo fica até o próximo começar. */
type G = { start: number; end: number; words: { w: string; g: number; ge: number; k: boolean }[] };
const GROUPS: G[] = (() => {
  const out: G[] = [];
  for (const c of chunks) {
    for (let i = 0; i < c.words.length; i += 3) {
      const ws = c.words.slice(i, i + 3).map((w) => ({ w: w.w, g: c.start + w.s, ge: c.start + w.e, k: isKey(w.w) }));
      out.push({ start: ws[0].g, end: 0, words: ws });
    }
  }
  out.forEach((gp, i) => { gp.end = i + 1 < out.length ? out[i + 1].start : gp.words[gp.words.length - 1].ge + 10; });
  return out;
})();

/** Câmera: zoom seco no corte, empurrão lento ao longo do bloco, blur que some e tremida alternada. */
const Camera = ({ children }: { children: React.ReactNode }) => {
  const g = useCurrentFrame();
  const c = at(g); const f = g - c.start;
  const base = c.i % 2 ? 1.07 : 1;
  const snap = 0.09 * (1 - ease(f / 9));
  const push = 0.035 * (f / Math.max(1, c.dur));
  const s = base + push + snap;
  const blur = c.i > 0 && f < 6 ? (6 - f) * 1.2 : 0;
  const sh = c.i % 2 === 0 ? shake(g, c.start, 8, 10, 'c' + c.i) : { x: 0, y: 0 };
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#000' }}>
      <AbsoluteFill style={{ transform: `translate(${sh.x}px, ${sh.y}px) scale(${s})`, transformOrigin: `${c.i % 2 ? 46 : 54}% 36%`,
        filter: `${GRADE} blur(${blur}px)` }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Base = () => (
  <>
    {chunks.map((c) => (
      <Sequence key={c.i} from={c.start} durationInFrames={c.dur} layout="none">
        {c.audio && <Audio src={staticFile(c.audio)} />}
        <AbsoluteFill>
          <OffthreadVideo src={staticFile('f12/fala.mov')} trimBefore={c.from} muted={!!c.mute} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </AbsoluteFill>
      </Sequence>
    ))}
  </>
);

/** Flash branco no corte (como nos criativos). */
const Flash = () => {
  const g = useCurrentFrame();
  const c = at(g);
  const op = c.i === 0 ? 0 : flash(g, c.start, 3) * 0.6;
  return <AbsoluteFill style={{ backgroundColor: '#fff', opacity: op, pointerEvents: 'none' }} />;
};

/** Legenda dinâmica: palavras entram com spring, a que está sendo falada cresce, palavras-chave ganham pílula verde. */
const Legenda = () => {
  const g = useCurrentFrame(); const { fps } = useVideoConfig();
  const gp = GROUPS.find((x) => g >= x.start && g < x.end);
  if (!gp) return null;
  const enter = spring({ frame: g - gp.start, fps, config: springIn });
  return (
    <AbsoluteFill style={{ alignItems: 'center' }}>
      <div style={{ position: 'absolute', top: 1150, width: 920, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 26px',
        transform: `scale(${0.85 + 0.15 * enter}) translateY(${(1 - enter) * 24}px)`, opacity: enter }}>
        {gp.words.map((w, i) => {
          const active = g >= w.g && g < w.ge + 2;
          const said = g >= w.g;
          const pop = spring({ frame: g - w.g, fps, config: { damping: 12, stiffness: 220, mass: 0.5 } });
          return (
            <span key={i} style={{
              fontFamily: font.ui, fontWeight: 900, fontSize: 84, lineHeight: 1.08, letterSpacing: -1.5, textTransform: 'uppercase',
              color: w.k && said ? brand.bg : active ? brand.accent : brand.ink,
              background: w.k && said ? brand.accent : 'transparent', padding: w.k ? '0 16px' : 0, borderRadius: 14,
              textShadow: w.k && said ? 'none' : '0 4px 18px rgba(0,0,0,.6), 0 0 2px rgba(0,0,0,.8)',
              transform: `scale(${active ? 1 + 0.1 * pop : 1})`, display: 'inline-block', opacity: said ? 1 : 0.9,
            }}>{w.w}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Palavra gigante com zoom seco e flash, como o E05 do criativo F1/F6 (palavras de impacto da fala). */
const IMPACTO = ['CURSO', 'MÁGICA'];
const Impacto = () => {
  const g = useCurrentFrame(); const { fps } = useVideoConfig();
  const hits: { a: number; w: string }[] = [];
  for (const c of chunks) for (const w of c.words) if (IMPACTO.includes(clean(w.w).toUpperCase())) hits.push({ a: c.start + w.s, w: clean(w.w).toUpperCase() });
  return (
    <>
      {hits.map((h) => {
        const f = g - h.a; const dur = 28;
        if (f < 0 || f >= dur) return null;
        const sp = spring({ frame: f, fps, config: { damping: 11, stiffness: 260, mass: 0.5 } });
        const out = f > dur - 5 ? (dur - f) / 5 : 1;
        return (
          <AbsoluteFill key={h.a} style={{ alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <div style={{ fontFamily: font.bebas, fontSize: h.w.length > 6 ? 230 : 280, color: brand.accent, lineHeight: 0.9, letterSpacing: 4,
              transform: `translateY(-170px) scale(${1.5 - 0.5 * sp})`, opacity: out, textShadow: '0 10px 40px rgba(0,0,0,.65)' }}>{h.w}</div>
          </AbsoluteFill>
        );
      })}
    </>
  );
};

/** Marca no topo, sempre visível. */
const Marca = () => (
  <div style={{ position: 'absolute', top: 120, right: 70, fontFamily: font.ui, fontWeight: 900, fontSize: 40, letterSpacing: 4, color: brand.accent,
    textShadow: '0 2px 16px rgba(0,0,0,.6)' }}>CHIP ADV</div>
);

/** Cartão final: a palavra-chave que a pessoa escreve, com o mesmo CTA dos criativos. */
const CartaoFinal = () => {
  const g = useCurrentFrame(); const { fps, durationInFrames: D } = useVideoConfig();
  const f = g - (D - 102);
  if (f < 0) return null;
  const p = spring({ frame: f, fps, config: { damping: 14, stiffness: 180, mass: 0.6 } });
  return (
    <div style={{ position: 'absolute', left: 140, top: 1420, width: 800, height: 270, background: brand.accent, borderRadius: 24,
      transform: `scale(${p})`, boxShadow: '0 0 60px rgba(216,255,60,.5)', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', fontFamily: font.ui, fontWeight: 900, fontSize: 84, color: brand.bg, lineHeight: 1.05 }}>
      <div>MANDA EDITA</div>
      <div>NO DIRECT ↓</div>
    </div>
  );
};

export const F12Organico = () => {
  const g = useCurrentFrame();
  const fim = F12_FRAMES - 102;
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Camera>
        <Base />
      </Camera>
      <Flash />
      {g < fim + 60 && <Legenda />}
      <Impacto />
      <Marca />
      <CartaoFinal />
      <Grade />
      <Audio src={staticFile('music/bed.wav')} volume={0.12} />
      <Sequence from={F12_FRAMES - 102}><Audio src={staticFile('f12/manda_edita.m4a')} /></Sequence>
    </AbsoluteFill>
  );
};
