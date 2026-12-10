import type { ReactNode } from 'react';
import type { VisualKind } from '../content/types';

/**
 * Editorial illustrations — one scene per issue that *shows* its idea, plus small spot
 * illustrations for the report chapters. Flat shapes with a cast shadow and a rim light,
 * faceless figures, the app palette only. No text inside: words stay in HTML so both
 * languages read correctly. Everything is inline SVG so it exports to PNG/PDF exactly.
 */

const P = {
  bg: '#0f1628',
  bg2: '#141d33',
  line: '#26324d',
  ink: '#f3eee4',
  ink2: '#c9c2b4',
  signal: '#ff5e3a',
  signalDeep: '#b9341c',
  signalSoft: '#ff8a66',
  calm: '#1fae8c',
  calmInk: '#63e0bf',
  info: '#5e8ff0',
  amber: '#ffb547',
  gold: '#e3c68e',
  muted: '#44506c',
  muted2: '#5a6787',
  skin: '#d8ac86',
  skin2: '#a87652',
  hair: '#2a2230',
  desk: '#27324f',
  deskTop: '#34416a',
  paper: '#e9e3d6',
  paper2: '#cfc8b8',
};

type Tone = string;

/** A faceless figure. (x, y) = where the figure meets the floor (standing) or desk edge (seated). */
function Person({
  x,
  y,
  s = 1,
  tone = P.info,
  skin = P.skin,
  pose = 'stand',
  arms = 'down',
  slump = 0,
  ghost = false,
}: {
  x: number;
  y: number;
  s?: number;
  tone?: Tone;
  skin?: string;
  pose?: 'stand' | 'sit';
  arms?: 'down' | 'up' | 'desk' | 'out';
  slump?: number;
  ghost?: boolean;
}) {
  const g = ghost
    ? { fill: tone, fillOpacity: 0.08, stroke: tone, strokeWidth: 2.6, strokeDasharray: '6 5' }
    : { fill: tone };
  const headY = -117 + slump;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {pose === 'stand' && (
        <g>
          <rect x={-15} y={-58} width={13} height={58} rx={6} {...(ghost ? g : { fill: P.hair })} />
          <rect x={2} y={-58} width={13} height={58} rx={6} {...(ghost ? g : { fill: P.hair })} />
        </g>
      )}
      {/* torso */}
      <path d={`M-24,-50 Q-27,${-98 + slump} 0,${-101 + slump} Q27,${-98 + slump} 24,-50 Z`} {...g} />
      {!ghost && <path d={`M10,${-98 + slump} Q24,${-94 + slump} 24,-50 L16,-50 Q18,${-88 + slump} 10,${-98 + slump}Z`} fill="#000" opacity={0.18} />}
      {/* arms */}
      {arms === 'down' && (
        <g stroke={tone} strokeWidth={10} strokeLinecap="round" fill="none" strokeDasharray={ghost ? '5 5' : undefined}>
          <path d={`M-21,${-90 + slump} Q-31,-72 -28,-50`} />
          <path d={`M21,${-90 + slump} Q31,-72 28,-50`} />
        </g>
      )}
      {arms === 'up' && (
        <g stroke={tone} strokeWidth={10} strokeLinecap="round" fill="none">
          <path d={`M-21,${-90 + slump} Q-34,-110 -26,-136`} />
          <path d={`M21,${-90 + slump} Q34,-110 26,-136`} />
        </g>
      )}
      {arms === 'desk' && (
        <g stroke={tone} strokeWidth={ghost ? 2.6 : 10} strokeLinecap="round" fill="none" strokeDasharray={ghost ? '6 5' : undefined}>
          <path d={`M-21,${-88 + slump} Q-36,-58 -14,-48`} />
          <path d={`M21,${-88 + slump} Q36,-58 14,-48`} />
        </g>
      )}
      {arms === 'out' && (
        <g stroke={tone} strokeWidth={10} strokeLinecap="round" fill="none">
          <path d={`M-21,${-90 + slump} Q-42,-84 -50,-66`} />
          <path d={`M21,${-90 + slump} Q42,-84 50,-66`} />
        </g>
      )}
      {/* head */}
      {ghost ? (
        <circle cx={0} cy={headY} r={14} {...g} />
      ) : (
        <g>
          <rect x={-5} y={headY + 8} width={10} height={10} rx={3} fill={skin} />
          <circle cx={0} cy={headY} r={14} fill={skin} />
          <path d={`M-14,${headY - 1} Q-15,${headY - 17} 0,${headY - 16} Q15,${headY - 17} 14,${headY - 3} Q6,${headY - 11} -14,${headY - 1}Z`} fill={P.hair} />
          <path d={`M-10,${headY + 8} A14,14 0 0,1 -11,${headY - 8}`} stroke="#fff" strokeWidth={2} fill="none" opacity={0.28} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

function Desk({ x, y, w, h = 70 }: { x: number; y: number; w: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={10} rx={3} fill={P.deskTop} />
      <rect x={x + 6} y={y + 10} width={w - 12} height={h} fill={P.desk} />
      <rect x={x + 6} y={y + 10} width={w - 12} height={6} fill="#000" opacity={0.2} />
    </g>
  );
}

function Floor({ y = 286, cx = 240, rx = 200 }: { y?: number; cx?: number; rx?: number }) {
  return <ellipse cx={cx} cy={y} rx={rx} ry={14} fill="#000" opacity={0.28} />;
}

function Paper({ x, y, w = 46, rot = 0 }: { x: number; y: number; w?: number; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y})`}>
      <rect x={x} y={y} width={w} height={7} rx={1.5} fill={P.paper} />
      <rect x={x} y={y + 5} width={w} height={2} fill={P.paper2} />
    </g>
  );
}

function Box({ x, y, w = 44, h = 30, tone = P.amber }: { x: number; y: number; w?: number; h?: number; tone?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={3} fill={tone} />
      <rect x={x} y={y} width={w} height={4} rx={2} fill="#fff" opacity={0.22} />
      <rect x={x + w / 2 - 4} y={y} width={8} height={h} fill="#000" opacity={0.14} />
    </g>
  );
}

/** The shared frame: backdrop, soft glow, a shading gradient every scene can use. */
function Stage({ id, label, glow = P.signal, children, className }: { id: string; label?: string; glow?: string; children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 480 320"
      className={`scene scene--${id}${className ? ` ${className}` : ''}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`sc-glow-${id}`} cx="50%" cy="38%" r="60%">
          <stop offset="0%" stopColor={glow} stopOpacity={0.3} />
          <stop offset="100%" stopColor={glow} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`sc-fog-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9fb0d6" stopOpacity={0} />
          <stop offset="50%" stopColor="#9fb0d6" stopOpacity={0.22} />
          <stop offset="100%" stopColor="#9fb0d6" stopOpacity={0.05} />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={P.bg} />
      <rect width="480" height="320" fill={`url(#sc-glow-${id})`} />
      <g opacity={0.5} stroke={P.line} strokeWidth={1}>
        {[60, 120, 180, 240].map((y) => (
          <line key={y} x1={0} x2={480} y1={y} y2={y} strokeDasharray="2 8" />
        ))}
      </g>
      {children}
    </svg>
  );
}

/* ─────────────────────────────────────────────── 01: the wellbeing illusion */
function Scene01() {
  return (
    <>
      {/* the glowing meditation app — bright, cheerful, floating out of reach */}
      <g className="scene__float">
        <rect x={262} y={34} width={92} height={150} rx={16} fill={P.bg2} stroke={P.calm} strokeWidth={2.5} />
        <rect x={270} y={46} width={76} height={126} rx={10} fill={P.calm} opacity={0.14} />
        <circle cx={308} cy={98} r={30} fill={P.calm} opacity={0.22} />
        {/* lotus */}
        <g fill={P.calmInk}>
          <path d="M308,82 Q318,98 308,114 Q298,98 308,82Z" />
          <path d="M308,114 Q290,110 284,94 Q302,96 308,114Z" opacity={0.85} />
          <path d="M308,114 Q326,110 332,94 Q314,96 308,114Z" opacity={0.85} />
        </g>
        <rect x={284} y={140} width={48} height={8} rx={4} fill={P.calmInk} opacity={0.7} />
        <rect x={292} y={154} width={32} height={6} rx={3} fill={P.calmInk} opacity={0.35} />
        {/* sparkles */}
        <path d="M372,60 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 l10,-4Z" fill={P.calmInk} />
        <path d="M244,52 l3,7 l7,3 l-7,3 l-3,7 l-3,-7 l-7,-3 l7,-3Z" fill={P.calmInk} opacity={0.7} />
      </g>
      {/* the signal that never arrives */}
      <path d="M290,190 Q270,214 236,222" stroke={P.calm} strokeWidth={2} strokeDasharray="3 7" fill="none" opacity={0.7} />
      <circle cx={232} cy={223} r={3} fill={P.signal} />
      <Floor />
      {/* the buried employee */}
      <Person x={176} y={216} pose="sit" arms="desk" tone={P.muted2} slump={10} />
      {/* paper towers */}
      {Array.from({ length: 9 }, (_, i) => (
        <Paper key={`a${i}`} x={84 + (i % 2) * 2} y={208 - i * 8} w={50} rot={i % 3 ? -2 : 2} />
      ))}
      {Array.from({ length: 13 }, (_, i) => (
        <Paper key={`b${i}`} x={196 + (i % 2) * 3} y={208 - i * 8} w={52} rot={i % 2 ? 2 : -1.5} />
      ))}
      <Desk x={60} y={216} w={250} />
      {/* the flat line: activity on the screen, nothing in the person */}
      <path d="M330,262 L372,262 L380,250 L388,262 L450,262" stroke={P.signal} strokeWidth={2} fill="none" opacity={0.6} />
    </>
  );
}

/* ─────────────────────────────────────────────── 02: silent presenteeism */
function Scene02() {
  return (
    <>
      {/* badge-in: green, counted, "present" */}
      <g transform="translate(58 54)">
        <rect width={74} height={50} rx={9} fill={P.bg2} stroke={P.calm} strokeWidth={2} />
        <circle cx={22} cy={25} r={11} fill={P.calm} opacity={0.25} />
        <path d="M16,25 l5,5 l9,-10" stroke={P.calmInk} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x={40} y={18} width={24} height={5} rx={2.5} fill={P.calmInk} opacity={0.6} />
        <rect x={40} y={28} width={16} height={5} rx={2.5} fill={P.calmInk} opacity={0.3} />
      </g>
      {/* empty battery over the head */}
      <g transform="translate(206 26)" className="scene__blink">
        <rect width={68} height={32} rx={7} fill="none" stroke={P.ink2} strokeWidth={3} />
        <rect x={68} y={10} width={6} height={12} rx={2} fill={P.ink2} />
        <rect x={5} y={5} width={9} height={22} rx={3} fill={P.signal} />
      </g>
      {/* the clock says "on time" */}
      <g transform="translate(372 78)">
        <circle r={28} fill={P.bg2} stroke={P.muted2} strokeWidth={3} />
        <path d="M0,0 L0,-17 M0,0 L12,6" stroke={P.ink2} strokeWidth={3} strokeLinecap="round" />
      </g>
      <Floor />
      {/* chair back */}
      <rect x={196} y={120} width={88} height={106} rx={16} fill={P.desk} opacity={0.7} />
      {/* the person: there, but hollow */}
      <Person x={240} y={222} s={1.12} pose="sit" arms="desk" tone={P.signalSoft} ghost />
      {/* the solid part: only the badge lanyard is really "here" */}
      <path d="M231,113 L240,142 L249,113" stroke={P.calm} strokeWidth={2.5} fill="none" />
      <rect x={233} y={140} width={14} height={18} rx={3} fill={P.calm} />
      <Desk x={120} y={222} w={240} />
      {/* monitor */}
      <rect x={292} y={168} width={58} height={42} rx={5} fill={P.muted} />
      <rect x={316} y={210} width={10} height={12} fill={P.muted} />
      {/* coffee */}
      <rect x={150} y={204} width={16} height={18} rx={3} fill={P.ink2} />
      <path d="M154,196 q3,-6 0,-12 M161,196 q3,-6 0,-12" stroke={P.ink2} strokeWidth={1.6} fill="none" opacity={0.5} />
    </>
  );
}

/* ─────────────────────────────────────────────── 03: the passion tax */
function Scene03() {
  return (
    <>
      <Floor rx={210} />
      {/* colleagues: hands free */}
      <Person x={92} y={282} s={0.86} tone={P.muted2} skin={P.skin2} />
      <Person x={394} y={282} s={0.86} tone={P.muted2} />
      <Box x={366} y={238} w={30} h={20} tone={P.muted} />
      {/* the passionate one */}
      <Person x={240} y={286} tone={P.signal} arms="up" skin={P.skin2} />
      {/* the tower they hold up */}
      <g className="scene__sway">
        <Box x={208} y={124} w={64} h={26} tone={P.amber} />
        <Box x={212} y={98} w={58} h={26} tone={P.gold} />
        <Box x={204} y={72} w={66} h={26} tone={P.amber} />
        <Box x={214} y={46} w={52} h={26} tone={P.signalSoft} />
        <Box x={208} y={20} w={60} h={26} tone={P.gold} />
        <Box x={218} y={-6} w={48} h={26} tone={P.amber} />
      </g>
      {/* strain marks */}
      <g stroke={P.signalSoft} strokeWidth={2.4} strokeLinecap="round">
        <path d="M188,160 l-12,-6 M186,176 l-14,0 M292,160 l12,-6 M294,176 l14,0" />
      </g>
    </>
  );
}

/* ─────────────────────────────────────────────── 04: AI & burnout — same tool, two outcomes */
function Scene04() {
  const pings = [
    [318, 58],
    [364, 96],
    [396, 150],
    [330, 128],
    [410, 70],
  ];
  return (
    <>
      {/* left: calm — the tool takes load off */}
      <rect x={0} y={0} width={240} height={320} fill={P.calm} opacity={0.06} />
      <rect x={240} y={0} width={240} height={320} fill={P.signal} opacity={0.07} />
      <line x1={240} y1={20} x2={240} y2={300} stroke={P.line} strokeWidth={2} strokeDasharray="4 6" />
      {/* calm side: tidy checklist */}
      <g transform="translate(64 60)">
        <rect width={96} height={104} rx={12} fill={P.bg2} stroke={P.calm} strokeWidth={2} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(14 ${20 + i * 28})`}>
            <circle cx={8} cy={6} r={8} fill={P.calm} opacity={0.3} />
            <path d="M4,6 l3,3 l6,-7" stroke={P.calmInk} strokeWidth={2.4} fill="none" strokeLinecap="round" />
            <rect x={22} y={3} width={46 - i * 8} height={6} rx={3} fill={P.calmInk} opacity={0.5} />
          </g>
        ))}
      </g>
      {/* the AI spark in the middle */}
      <g transform="translate(240 70)">
        <circle r={30} fill={P.bg2} stroke={P.info} strokeWidth={2.5} />
        <path d="M0,-17 C3,-4 4,-3 17,0 C4,3 3,4 0,17 C-3,4 -4,3 -17,0 C-4,-3 -3,-4 0,-17Z" fill={P.info} />
      </g>
      {/* signal side: notifications multiply */}
      {pings.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} className={`scene__pop scene__pop--${i}`}>
          <rect x={-22} y={-14} width={44} height={28} rx={9} fill={P.bg2} stroke={P.signal} strokeWidth={2} />
          <rect x={-12} y={-4} width={20} height={4} rx={2} fill={P.signalSoft} />
          <rect x={-12} y={3} width={12} height={4} rx={2} fill={P.signalSoft} opacity={0.5} />
          <circle cx={20} cy={-12} r={6} fill={P.signal} />
        </g>
      ))}
      <Floor />
      <Person x={240} y={232} pose="sit" arms="desk" tone={P.info} />
      <Desk x={130} y={232} w={220} />
      {/* laptop */}
      <path d="M212,232 L222,206 L258,206 L268,232Z" fill={P.muted2} />
    </>
  );
}

/* ─────────────────────────────────────────────── 05: role ambiguity — the fog */
function Scene05() {
  const arrows: [number, string][] = [
    [-35, P.signal],
    [200, P.amber],
    [130, P.info],
    [20, P.gold],
  ];
  return (
    <>
      <Floor />
      {/* conflicting orders pulling four ways */}
      {arrows.map(([deg, c], i) => (
        <g key={i} transform={`translate(240 170) rotate(${deg})`} className="scene__tug">
          <path d={`M44,0 L150,0`} stroke={c} strokeWidth={7} strokeLinecap="round" />
          <path d="M150,-14 L174,0 L150,14Z" fill={c} />
        </g>
      ))}
      <Person x={240} y={282} tone={P.muted2} arms="out" />
      {/* the question floating above */}
      <g transform="translate(240 56)" stroke={P.ink2} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85}>
        <path d="M-12,-8 Q-12,-24 0,-24 Q14,-24 14,-10 Q14,0 0,4 L0,12" />
        <circle cx={0} cy={24} r={1} strokeWidth={6} />
      </g>
      {/* fog bands drifting over everything */}
      <g className="scene__drift">
        <rect x={-40} y={150} width={560} height={70} rx={35} fill="url(#sc-fog-05)" />
        <ellipse cx={120} cy={210} rx={140} ry={30} fill="#9fb0d6" opacity={0.12} />
        <ellipse cx={360} cy={130} rx={150} ry={26} fill="#9fb0d6" opacity={0.1} />
        <ellipse cx={250} cy={250} rx={190} ry={28} fill="#9fb0d6" opacity={0.12} />
      </g>
    </>
  );
}

/* ─────────────────────────────────────────────── 06: mandatory RTO vs structured hybrid */
function Building({ x, w, h, tone }: { x: number; w: number; h: number; tone: string }) {
  const cols = Math.floor((w - 16) / 14);
  const rows = Math.floor((h - 20) / 16);
  return (
    <g>
      <rect x={x} y={250 - h} width={w} height={h} rx={4} fill={tone} />
      {Array.from({ length: rows * cols }, (_, k) => (
        <rect key={k} x={x + 10 + (k % cols) * 14} y={250 - h + 12 + Math.floor(k / cols) * 16} width={8} height={9} rx={1.5} fill={P.bg} opacity={0.55} />
      ))}
    </g>
  );
}
function House({ x, s = 1, tone }: { x: number; s?: number; tone: string }) {
  return (
    <g transform={`translate(${x} 250) scale(${s})`}>
      <path d="M-38,0 L-38,-50 L0,-80 L38,-50 L38,0Z" fill={tone} />
      <path d="M-46,-46 L0,-86 L46,-46" stroke={P.ink2} strokeWidth={6} fill="none" strokeLinejoin="round" opacity={0.6} />
      <rect x={-10} y={-30} width={20} height={30} rx={2} fill={P.bg} opacity={0.6} />
      <rect x={14} y={-44} width={14} height={12} rx={2} fill={P.amber} opacity={0.7} />
    </g>
  );
}
function Scene06() {
  return (
    <>
      <Floor y={262} rx={230} />
      {/* left: full office mandate — a tower, a figure walking out */}
      <g opacity={0.9}>
        <Building x={34} w={92} h={190} tone={P.muted} />
        <rect x={68} y={222} width={22} height={28} rx={2} fill={P.bg} />
        <Person x={120} y={258} s={0.5} tone={P.signalSoft} />
        <path d="M134,206 l14,0 m-6,-6 l6,6 l-6,6" stroke={P.signal} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      </g>
      {/* middle: structured hybrid — office + home joined by a rhythm */}
      <g>
        <rect x={168} y={36} width={144} height={234} rx={20} fill={P.calm} opacity={0.08} stroke={P.calm} strokeWidth={2} strokeDasharray="5 6" />
        <Building x={186} w={56} h={120} tone={P.info} />
        <House x={276} s={0.62} tone={P.calm} />
        {/* the week: a planned rhythm */}
        <g transform="translate(186 62)">
          {[0, 1, 2, 3, 4].map((d) => (
            <rect key={d} x={d * 22} y={0} width={18} height={18} rx={4} fill={d === 1 || d === 3 ? P.info : P.calm} opacity={d === 1 || d === 3 ? 1 : 0.7} />
          ))}
        </g>
        <Person x={250} y={258} s={0.55} tone={P.calmInk} skin={P.skin2} />
      </g>
      {/* right: home-only, scattered */}
      <g opacity={0.9}>
        <House x={400} tone={P.muted} />
        <g stroke={P.muted2} strokeWidth={2.4} fill="none" strokeLinecap="round">
          <path d="M352,120 l14,10 M440,110 l-10,14 M396,96 l0,14" />
        </g>
      </g>
    </>
  );
}

/* ─────────────────────────────────────────────── 07: middle-manager contagion */
function Scene07() {
  return (
    <>
      <Floor y={292} rx={220} />
      {/* stress waves */}
      <g fill="none" stroke={P.signal}>
        {[54, 92, 132, 176].map((r, i) => (
          <circle key={r} cx={240} cy={118} r={r} strokeWidth={3 - i * 0.6} opacity={0.55 - i * 0.12} className={`scene__wave scene__wave--${i}`} />
        ))}
      </g>
      {/* the manager — tense, crackling */}
      <Person x={240} y={186} s={0.9} tone={P.signal} />
      <g stroke={P.amber} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M196,52 l8,10 l-8,6 l10,10" />
        <path d="M284,52 l-8,10 l8,6 l-10,10" />
      </g>
      {/* the team: the newest joiner is hit first and hardest */}
      <Person x={150} y={290} s={0.62} tone={P.signalSoft} />
      <g transform="translate(150 196)">
        <circle r={9} fill={P.gold} />
        <path d="M0,-5 l1.5,3.4 l3.6,.3 l-2.7,2.4 l.8,3.6 l-3.2,-1.9 l-3.2,1.9 l.8,-3.6 l-2.7,-2.4 l3.6,-.3Z" fill={P.bg} />
      </g>
      <Person x={330} y={290} s={0.62} tone="#d9725a" skin={P.skin2} />
      <Person x={74} y={292} s={0.58} tone={P.muted2} skin={P.skin2} />
      <Person x={406} y={292} s={0.58} tone={P.muted2} />
    </>
  );
}

const SCENES: Record<VisualKind, { id: string; glow: string; draw: () => ReactNode }> = {
  flatline: { id: '01', glow: P.calm, draw: Scene01 },
  iceberg: { id: '02', glow: P.signal, draw: Scene02 },
  scale: { id: '03', glow: P.amber, draw: Scene03 },
  switchboard: { id: '04', glow: P.info, draw: Scene04 },
  funnel: { id: '05', glow: '#9fb0d6', draw: Scene05 },
  spectrum: { id: '06', glow: P.calm, draw: Scene06 },
  network: { id: '07', glow: P.signal, draw: Scene07 },
};

/** The editorial cover illustration for an issue. Decorative unless a label is given. */
export function IssueScene({ kind, className, label }: { kind: VisualKind; className?: string; label?: string }) {
  const s = SCENES[kind];
  return (
    <Stage id={s.id} glow={s.glow} label={label} className={className}>
      {s.draw()}
    </Stage>
  );
}

/* ─────────────────────────────────────────────── chapter spot illustrations */
export type SpotKind = 'blind' | 'evidence' | 'saudi' | 'decisions' | 'check' | 'visual';

function SpotSvg({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={`spot${className ? ` ${className}` : ''}`} aria-hidden="true">
      <circle cx={60} cy={60} r={56} fill={P.bg2} />
      {children}
    </svg>
  );
}

/** Small chapter illustrations: a two-faced dashboard, a lens over research, the Riyadh skyline… */
export function Spot({ kind, className }: { kind: SpotKind; className?: string }) {
  switch (kind) {
    case 'blind':
      return (
        <SpotSvg className={className}>
          <rect x={22} y={30} width={76} height={52} rx={7} fill={P.bg} stroke={P.muted2} strokeWidth={2} />
          {/* visible half: green bars */}
          <g fill={P.calm}>
            <rect x={30} y={58} width={7} height={16} rx={2} />
            <rect x={41} y={50} width={7} height={24} rx={2} />
            <rect x={52} y={42} width={7} height={32} rx={2} />
          </g>
          {/* hidden half */}
          <rect x={60} y={30} width={38} height={52} fill={P.signal} opacity={0.14} />
          <g fill="none" stroke={P.signal} strokeWidth={2} strokeDasharray="3 3">
            <rect x={65} y={46} width={7} height={28} rx={2} />
            <rect x={77} y={56} width={7} height={18} rx={2} />
          </g>
          <rect x={52} y={82} width={16} height={10} fill={P.muted2} />
          <rect x={42} y={92} width={36} height={5} rx={2.5} fill={P.muted2} />
        </SpotSvg>
      );
    case 'visual':
      return (
        <SpotSvg className={className}>
          <circle cx={60} cy={60} r={30} fill="none" stroke={P.signal} strokeWidth={3} />
          <circle cx={60} cy={60} r={16} fill={P.signal} opacity={0.3} />
          <circle cx={60} cy={60} r={6} fill={P.signal} />
          <path d="M20,60 Q60,22 100,60 Q60,98 20,60Z" fill="none" stroke={P.ink2} strokeWidth={2.4} />
        </SpotSvg>
      );
    case 'evidence':
      return (
        <SpotSvg className={className}>
          <rect x={26} y={26} width={48} height={62} rx={4} fill={P.paper2} transform="rotate(-8 50 57)" />
          <rect x={34} y={24} width={48} height={62} rx={4} fill={P.paper} />
          <g fill={P.muted2}>
            <rect x={40} y={34} width={30} height={4} rx={2} />
            <rect x={40} y={44} width={36} height={3} rx={1.5} opacity={0.6} />
            <rect x={40} y={52} width={32} height={3} rx={1.5} opacity={0.6} />
            <rect x={40} y={60} width={34} height={3} rx={1.5} opacity={0.6} />
          </g>
          <circle cx={74} cy={70} r={17} fill={P.info} opacity={0.18} stroke={P.ink} strokeWidth={4} />
          <path d="M86,82 L100,96" stroke={P.ink} strokeWidth={7} strokeLinecap="round" />
          <rect x={64} y={68} width={18} height={4} rx={2} fill={P.signal} />
        </SpotSvg>
      );
    case 'saudi':
      return (
        <SpotSvg className={className}>
          <circle cx={84} cy={36} r={9} fill={P.gold} opacity={0.85} />
          <g fill="none" stroke={P.gold} strokeWidth={2.2} strokeLinejoin="round">
            {/* Kingdom Centre — the tower with the arch */}
            <path d="M48,94 L48,40 Q48,26 56,20 Q64,26 64,40 L64,94" />
            <path d="M51,38 Q56,30 61,38" />
            {/* Al Faisaliah — tapered with the globe */}
            <path d="M74,94 L80,48 L86,94" />
            <circle cx={80} cy={56} r={3.4} />
            <path d="M80,48 L80,38" />
            {/* the rest of the skyline */}
            <path d="M22,94 L22,70 L32,70 L32,62 L40,62 L40,94" />
            <path d="M90,94 L90,66 L100,66 L100,94" />
            <path d="M14,94 L106,94" />
          </g>
        </SpotSvg>
      );
    case 'decisions':
      return (
        <SpotSvg className={className}>
          <path d="M20,94 L44,94 L44,76 L66,76 L66,58 L90,58 L90,94Z" fill={P.calm} opacity={0.25} />
          <path d="M20,94 L44,94 L44,76 L66,76 L66,58 L90,58" fill="none" stroke={P.calmInk} strokeWidth={3} strokeLinejoin="round" />
          <path d="M82,58 L82,22" stroke={P.ink} strokeWidth={3} strokeLinecap="round" />
          <path d="M82,22 L102,29 L82,36Z" fill={P.signal} />
          <circle cx={32} cy={84} r={5} fill={P.ink} />
        </SpotSvg>
      );
    case 'check':
      return (
        <SpotSvg className={className}>
          <rect x={34} y={18} width={52} height={78} rx={26} fill={P.bg} stroke={P.gold} strokeWidth={3} />
          <path d="M42,40 L56,26 M44,56 L68,32" stroke={P.ink} strokeWidth={2} opacity={0.25} strokeLinecap="round" />
          <circle cx={60} cy={56} r={9} fill={P.muted2} />
          <path d="M44,86 Q46,68 60,68 Q74,68 76,86Z" fill={P.muted2} />
          <rect x={52} y={96} width={16} height={10} fill={P.gold} />
        </SpotSvg>
      );
  }
}
