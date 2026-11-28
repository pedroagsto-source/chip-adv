import { AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { brand, font } from '../brand';
import { flash, shake } from '../lib';
import { Grade } from '../components/Grade';
import edl from '../data/f12_edl.json';

type W = { w: string; s: number; e: number; k: boolean };
type C = { i: number; from: number; start: number; dur: number; words: W[]; text: string };
const chunks = edl.chunks as C[];
export const F12_FRAMES: number = edl.total;

const at = (g: number) => chunks.find((c) => g >= c.start && g < c.start + c.dur) ?? chunks[chunks.length - 1];

/** Grupos de até 3 palavras por chunk. Cada grupo fica na tela do seu começo até o próximo. */
const grupos = (c: C) => {
  const out: { from: number; to: number; words: W[] }[] = [];
  for (let i = 0; i < c.words.length; i += 3) {
    const ws = c.words.slice(i, i + 3);
    out.push({ from: ws[0].s, to: 0, words: ws });
  }
  out.forEach((g, i) => { g.to = i + 1 < out.length ? out[i + 1].from : c.dur + 6; });
  return out;
};

/** Zoom de entrada em cada corte: começa 9% mais perto e volta ao normal. Alterna o ponto de apoio. */
const Camera = ({ children }: { children: React.ReactNode }) => {
  const g = useCurrentFrame();
  const c = at(g); const f = g - c.start;
  const k = clamp_(f / 10);
  const ease = 1 - Math.pow(1 - k, 3);
  const s = 1.09 - 0.09 * ease;
  const ox = c.i % 2 ? 46 : 54;
  const sh = c.i % 2 === 0 ? shake(g, c.start, 8, 8, 'c' + c.i) : { x: 0, y: 0 };
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translate(${sh.x}px, ${sh.y}px) scale(${s})`, transformOrigin: `${ox}% 42%` }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const clamp_ = (x: number) => Math.max(0, Math.min(1, x));

const Base = () => (
  <>
    {chunks.map((c) => (
      <Sequence key={c.i} from={c.start} durationInFrames={c.dur} layout="none">
        <AbsoluteFill>
          <OffthreadVideo src={staticFile('f12/fala.mov')} trimBefore={c.from} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </AbsoluteFill>
      </Sequence>
    ))}
  </>
);

/** Flash curto em cada corte (exceto o primeiro). */
const Cortes = () => {
  const g = useCurrentFrame();
  const c = at(g);
  const op = c.i === 0 ? 0 : flash(g, c.start, 3) * 0.55;
  return <AbsoluteFill style={{ backgroundColor: '#fff', opacity: op, pointerEvents: 'none' }} />;
};

/** Legenda em caixa alta, a última palavra de cada grupo em verde. */
const Legenda = () => {
  const g = useCurrentFrame();
  const c = at(g); const f = g - c.start;
  const gs = grupos(c);
  const cur = gs.find((x) => f >= x.from && f < x.to);
  if (!cur) return null;
  const last = cur.words.length - 1;
  return (
    <div style={{ position: 'absolute', left: 70, right: 70, top: 1180, display: 'flex', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ fontFamily: font.ui, fontWeight: 900, fontSize: 84, lineHeight: 1.08, color: brand.ink, textTransform: 'uppercase', letterSpacing: -1,
        textShadow: '0 4px 24px rgba(0,0,0,.65)', background: 'rgba(0,0,0,.28)', borderRadius: 18, padding: '18px 28px' }}>
        {cur.words.map((w, i) => (
          <span key={i} style={{ color: i === last ? brand.accent : brand.ink }}>{i ? ' ' : ''}{w.w}</span>
        ))}
      </div>
    </div>
  );
};

/** Cartão de destaque quando a fala cita o curso. Pill verde, entra com spring. */
const Cartao = () => {
  const g = useCurrentFrame(); const { fps } = useVideoConfig();
  const c = chunks.find((x) => x.words.some((w) => w.w === 'CURSO'));
  if (!c) return null;
  const w = c.words.find((x) => x.w === 'CURSO')!;
  const t0 = c.start + w.s; const f = g - t0;
  if (f < 0 || f > 48) return null;
  const p = spring({ frame: f, fps, config: { damping: 12, stiffness: 200, mass: 0.6 } });
  const out = f > 40 ? (48 - f) / 8 : 1;
  return (
    <div style={{ position: 'absolute', top: 260, left: 90, transform: `scale(${p}) rotate(${(1 - p) * -8}deg)`, opacity: out,
      fontFamily: font.display, fontSize: 72, color: brand.bg, background: brand.accent, padding: '6px 30px', borderRadius: 12, letterSpacing: 2,
      boxShadow: `0 0 40px ${brand.accent}88` }}>VENDENDO CURSO</div>
  );
};

/** Marca no topo, sempre visível. */
const Marca = () => (
  <div style={{ position: 'absolute', top: 120, right: 70, fontFamily: font.ui, fontWeight: 900, fontSize: 40, letterSpacing: 4, color: brand.accent,
    textShadow: '0 2px 16px rgba(0,0,0,.6)' }}>CHIP ADV</div>
);

/** Cartão final: a palavra-chave que a pessoa deve escrever. Mesmo padrão do cartão de CTA do criativo F7. */
const CartaoFinal = () => {
  const g = useCurrentFrame(); const { fps, durationInFrames: D } = useVideoConfig();
  const start = D - 102;
  const f = g - start;
  if (f < 0) return null;
  const p = spring({ frame: f, fps, config: { damping: 14, stiffness: 180, mass: 0.6 } });
  return (
    <div style={{ position: 'absolute', left: 140, top: 1420, width: 800, height: 270, background: brand.accent, borderRadius: 24,
      transform: `scale(${p})`, boxShadow: '0 0 60px rgba(216,255,60,.5)', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', fontFamily: font.ui, fontWeight: 900, fontSize: 84, color: brand.bg, lineHeight: 1.05 }}>
      <div>ESCREVE CHIP</div>
      <div>AQUI EMBAIXO ↓</div>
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
      <Cortes />
      {g < fim + 60 && <Legenda />}
      <Cartao />
      <Marca />
      <CartaoFinal />
      <Grade />
      <Audio src={staticFile('music/bed.wav')} volume={0.10} />
    </AbsoluteFill>
  );
};
