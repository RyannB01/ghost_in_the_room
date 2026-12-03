/**
 * Generates 13 dark atmospheric SVG card images for the Haunted Room.
 * Each is a hand-crafted painterly illustration with deep shadows,
 * moody lighting, and a horror photography aesthetic.
 * Run once: node generate-images.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, 'public', 'images');
fs.mkdirSync(OUT, { recursive: true });

// Shared defs used across all SVGs
const DEFS = `
  <defs>
    <radialGradient id="vign" cx="50%" cy="50%" r="70%">
      <stop offset="0%" stop-color="transparent"/>
      <stop offset="100%" stop-color="rgba(0,0,0,0.88)"/>
    </radialGradient>
    <radialGradient id="vign2" cx="50%" cy="50%" r="60%">
      <stop offset="0%" stop-color="transparent"/>
      <stop offset="100%" stop-color="rgba(0,0,0,0.95)"/>
    </radialGradient>
    <filter id="blur1"><feGaussianBlur stdDeviation="1"/></filter>
    <filter id="blur3"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="blur5"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="glow">
      <feGaussianBlur stdDeviation="6" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feBlend in="SourceGraphic" mode="multiply" result="blend"/>
      <feComposite in="blend" in2="SourceGraphic" operator="in"/>
    </filter>
  </defs>`;

function wrap(w, h, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${DEFS}${content}</svg>`;
}

// ── 1. COFFIN ──────────────────────────────────────────────────────────────
const coffin = wrap(400, 500, `
  <rect width="400" height="500" fill="#0a0608"/>
  <!-- stone floor -->
  <rect x="0" y="380" width="400" height="120" fill="#111010"/>
  <line x1="0" y1="395" x2="400" y2="395" stroke="#0d0c0c" stroke-width="1.5"/>
  <line x1="0" y1="430" x2="400" y2="430" stroke="#0d0c0c" stroke-width="1"/>
  <!-- coffin body — hexagonal -->
  <polygon points="130,80 270,80 310,140 310,420 90,420 90,140" fill="#1a0e08"/>
  <polygon points="130,80 270,80 310,140 310,160 90,160 90,140" fill="#120a05"/>
  <!-- lid edge -->
  <polygon points="135,76 265,76 308,138 92,138" fill="#0d0608" stroke="#2a1810" stroke-width="1"/>
  <!-- wood grain lines -->
  <line x1="150" y1="80" x2="135" y2="420" stroke="#120c07" stroke-width="1" opacity="0.6"/>
  <line x1="200" y1="78" x2="200" y2="420" stroke="#120c07" stroke-width="1.2" opacity="0.5"/>
  <line x1="250" y1="80" x2="265" y2="420" stroke="#120c07" stroke-width="1" opacity="0.6"/>
  <!-- iron handles left -->
  <rect x="100" y="230" width="18" height="6" rx="3" fill="#2a2010" stroke="#1a1208" stroke-width="1"/>
  <rect x="100" y="290" width="18" height="6" rx="3" fill="#2a2010" stroke="#1a1208" stroke-width="1"/>
  <!-- iron handles right -->
  <rect x="282" y="230" width="18" height="6" rx="3" fill="#2a2010" stroke="#1a1208" stroke-width="1"/>
  <rect x="282" y="290" width="18" height="6" rx="3" fill="#2a2010" stroke="#1a1208" stroke-width="1"/>
  <!-- cross inlay -->
  <rect x="192" y="180" width="16" height="60" rx="2" fill="#150e08"/>
  <rect x="175" y="197" width="50" height="14" rx="2" fill="#150e08"/>
  <!-- lid crack slightly open — dark interior -->
  <polygon points="135,76 265,76 265,98 135,98" fill="#050305" opacity="0.8"/>
  <!-- darkness beneath lid -->
  <rect x="92" y="155" width="216" height="8" fill="#000" opacity="0.9"/>
  <!-- cobwebs -->
  <line x1="90" y1="140" x2="140" y2="180" stroke="#2a2825" stroke-width="0.5" opacity="0.4"/>
  <line x1="92" y1="145" x2="120" y2="195" stroke="#2a2825" stroke-width="0.5" opacity="0.4"/>
  <line x1="90" y1="150" x2="130" y2="145" stroke="#2a2825" stroke-width="0.5" opacity="0.3"/>
  <!-- vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
  <rect x="0" y="0" width="400" height="80" fill="rgba(0,0,0,0.7)"/>
  <rect x="0" y="420" width="400" height="80" fill="rgba(0,0,0,0.6)"/>
`);

// ── 2. CRYSTAL BALL ────────────────────────────────────────────────────────
const crystalBall = wrap(400, 500, `
  <rect width="400" height="500" fill="#05060f"/>
  <!-- velvet table cloth -->
  <ellipse cx="200" cy="420" rx="160" ry="40" fill="#0d0818"/>
  <rect x="40" y="380" width="320" height="100" fill="#0d0818"/>
  <!-- table edge drape -->
  <path d="M40,380 Q200,370 360,380 L360,500 L40,500 Z" fill="#0a0614"/>
  <!-- brass stand base -->
  <ellipse cx="200" cy="390" rx="55" ry="10" fill="#1a1408"/>
  <rect x="190" y="340" width="20" height="55" rx="4" fill="#1a1408"/>
  <ellipse cx="200" cy="340" rx="30" ry="8" fill="#1e1a0a"/>
  <!-- ball glow halo -->
  <circle cx="200" cy="270" r="100" fill="rgba(20,30,100,0.12)" filter="url(#blur5)"/>
  <circle cx="200" cy="270" r="80" fill="rgba(30,45,140,0.1)" filter="url(#blur3)"/>
  <!-- crystal ball -->
  <circle cx="200" cy="270" r="78" fill="url(#ballGrad)"/>
  <defs>
    <radialGradient id="ballGrad" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#2a3880"/>
      <stop offset="45%" stop-color="#101840"/>
      <stop offset="100%" stop-color="#020510"/>
    </radialGradient>
    <radialGradient id="sheen" cx="30%" cy="28%" r="35%">
      <stop offset="0%" stop-color="rgba(100,120,200,0.35)"/>
      <stop offset="100%" stop-color="transparent"/>
    </radialGradient>
  </defs>
  <!-- inner swirl -->
  <ellipse cx="200" cy="285" rx="40" ry="20" fill="rgba(15,20,80,0.6)" filter="url(#blur3)"/>
  <ellipse cx="195" cy="260" rx="25" ry="12" fill="rgba(20,30,90,0.5)" filter="url(#blur1)"/>
  <!-- highlight sheen -->
  <circle cx="200" cy="270" r="78" fill="url(#sheen)"/>
  <!-- rim -->
  <circle cx="200" cy="270" r="78" fill="none" stroke="rgba(40,55,130,0.4)" stroke-width="2"/>
  <!-- vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
  <rect x="0" y="0" width="400" height="60" fill="rgba(0,0,0,0.75)"/>
`);

// ── 3. GRANDFATHER CLOCK ───────────────────────────────────────────────────
const clock = wrap(400, 500, `
  <rect width="400" height="500" fill="#060508"/>
  <!-- wall shadow -->
  <rect x="0" y="0" width="400" height="500" fill="#080608" opacity="0.5"/>
  <!-- clock body -->
  <rect x="145" y="30" width="110" height="460" rx="4" fill="#100b06"/>
  <!-- top hood — arch -->
  <rect x="138" y="30" width="124" height="90" rx="6" fill="#120e07"/>
  <path d="M138,75 Q200,20 262,75" fill="#0e0b06" stroke="#1a1408" stroke-width="1"/>
  <!-- finials -->
  <ellipse cx="145" cy="30" rx="6" ry="12" fill="#1a1408"/>
  <ellipse cx="255" cy="30" rx="6" ry="12" fill="#1a1408"/>
  <ellipse cx="200" cy="22" rx="6" ry="14" fill="#1a1408"/>
  <!-- clock face surround -->
  <circle cx="200" cy="140" r="42" fill="#0a0806" stroke="#1e1a0d" stroke-width="2"/>
  <!-- clock face -->
  <circle cx="200" cy="140" r="38" fill="#c8bfaa"/>
  <!-- hour markers -->
  ${[...Array(12)].map((_, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const r1 = 30, r2 = i % 3 === 0 ? 23 : 26;
    return `<line x1="${200 + Math.cos(a)*r1}" y1="${140 + Math.sin(a)*r1}" 
                  x2="${200 + Math.cos(a)*r2}" y2="${140 + Math.sin(a)*r2}" 
                  stroke="#2a2010" stroke-width="${i % 3 === 0 ? 2.5 : 1.5}"/>`;
  }).join('')}
  <!-- hands at 12:00 -->
  <line x1="200" y1="140" x2="200" y2="118" stroke="#1a1408" stroke-width="3" stroke-linecap="round"/>
  <line x1="200" y1="140" x2="200" y2="112" stroke="#1a1408" stroke-width="2" stroke-linecap="round"/>
  <circle cx="200" cy="140" r="3.5" fill="#1a1408"/>
  <!-- pendulum window -->
  <rect x="170" y="210" width="60" height="120" rx="3" fill="#05040a" stroke="#1a1508" stroke-width="1.5"/>
  <!-- pendulum -->
  <line x1="200" y1="210" x2="200" y2="300" stroke="#1a1408" stroke-width="2"/>
  <ellipse cx="200" cy="308" rx="18" ry="8" fill="#1e1a0d"/>
  <!-- waist section -->
  <rect x="155" y="340" width="90" height="140" rx="2" fill="#0e0b06"/>
  <!-- moldings -->
  <rect x="145" y="118" width="110" height="6" fill="#150f08"/>
  <rect x="145" y="200" width="110" height="6" fill="#150f08"/>
  <rect x="145" y="340" width="110" height="6" fill="#150f08"/>
  <!-- vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
  <rect x="0" y="460" width="400" height="40" fill="rgba(0,0,0,0.7)"/>
`);

// ── 4. PAINTING ────────────────────────────────────────────────────────────
const painting = wrap(400, 500, `
  <rect width="400" height="500" fill="#060408"/>
  <!-- wall texture -->
  <rect x="0" y="0" width="400" height="500" fill="#070508"/>
  <!-- outer frame gold -->
  <rect x="60" y="40" width="280" height="380" rx="4" fill="#2a2010"/>
  <!-- inner frame shadow -->
  <rect x="72" y="52" width="256" height="356" rx="2" fill="#1a1408"/>
  <!-- canvas -->
  <rect x="80" y="60" width="240" height="340" fill="#12080e"/>
  <!-- dark background wash -->
  <rect x="80" y="60" width="240" height="340" fill="#0e0810"/>
  <!-- figure: pale face -->
  <ellipse cx="200" cy="200" rx="52" ry="68" fill="#b8b0bc"/>
  <!-- hair — dark mass top and sides -->
  <ellipse cx="200" cy="150" rx="58" ry="45" fill="#0c0810"/>
  <ellipse cx="162" cy="195" rx="20" ry="55" fill="#0c0810"/>
  <ellipse cx="238" cy="195" rx="20" ry="55" fill="#0c0810"/>
  <!-- neck -->
  <rect x="186" y="260" width="28" height="40" fill="#a8a0b0"/>
  <!-- collar — dark -->
  <path d="M155,295 Q200,315 245,295 L250,340 Q200,330 150,340 Z" fill="#0a0612"/>
  <!-- dress bodice -->
  <rect x="100" y="330" width="200" height="90" fill="#0a0612"/>
  <!-- facial features -->
  <!-- eyes — dark, slightly red iris -->
  <ellipse cx="183" cy="195" rx="10" ry="13" fill="#0e0810"/>
  <ellipse cx="217" cy="195" rx="10" ry="13" fill="#0e0810"/>
  <ellipse cx="183" cy="196" rx="4" ry="5" fill="#6a1020"/>
  <ellipse cx="217" cy="196" rx="4" ry="5" fill="#6a1020"/>
  <ellipse cx="182" cy="194" rx="1.5" ry="2" fill="rgba(255,255,255,0.08)"/>
  <ellipse cx="216" cy="194" rx="1.5" ry="2" fill="rgba(255,255,255,0.08)"/>
  <!-- nose bridge -->
  <path d="M198,208 Q196,220 192,228" stroke="#8a8090" stroke-width="1" fill="none" opacity="0.5"/>
  <!-- thin unsettling smile -->
  <path d="M182,242 Q200,250 218,242" stroke="#6a4858" stroke-width="1.5" fill="none"/>
  <!-- frame corner ornaments -->
  <circle cx="72" cy="52" r="8" fill="#2a2010"/>
  <circle cx="328" cy="52" r="8" fill="#2a2010"/>
  <circle cx="72" cy="408" r="8" fill="#2a2010"/>
  <circle cx="328" cy="408" r="8" fill="#2a2010"/>
  <!-- vignette on canvas -->
  <rect x="80" y="60" width="240" height="340" fill="url(#vign2)" opacity="0.6"/>
  <!-- overall vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
`);

// ── 5. BOOKSHELF ───────────────────────────────────────────────────────────
const bookColors = [
  '#3a1810','#182535','#2a2808','#281028','#201408',
  '#102028','#2a1808','#282220','#141c20','#1e0a0a',
  '#0a1830','#181a08','#200c18'
];
function books(y) {
  let x = 48;
  let result = '';
  while (x < 352) {
    const w = 20 + Math.floor(Math.sin(x * 1.3) * 7) + 7;
    const h = 60 + Math.floor(Math.cos(x * 0.9) * 15) + 10;
    const c = bookColors[(x + y) % bookColors.length];
    result += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="1" fill="${c}"/>`;
    result += `<rect x="${x}" y="${y - h}" width="${w}" height="4" rx="1" fill="rgba(255,255,255,0.03)"/>`;
    result += `<line x1="${x + 2}" y1="${y - h + 6}" x2="${x + 2}" y2="${y - 2}" stroke="rgba(0,0,0,0.3)" stroke-width="1"/>`;
    x += w + 2;
  }
  return result;
}
const bookshelf = wrap(400, 500, `
  <rect width="400" height="500" fill="#060405"/>
  <!-- back wall dark wood -->
  <rect x="30" y="20" width="340" height="460" fill="#0a0806"/>
  <!-- shelf boards and books — 5 rows -->
  ${[135, 215, 295, 375, 460].map(y => `
    ${books(y)}
    <rect x="30" y="${y}" width="340" height="10" fill="#0d0908"/>
  `).join('')}
  <!-- side panels -->
  <rect x="30" y="20" width="18" height="460" fill="#0d0a06"/>
  <rect x="352" y="20" width="18" height="460" fill="#0d0a06"/>
  <!-- top rail -->
  <rect x="30" y="20" width="340" height="12" fill="#0d0a06"/>
  <!-- one book open — on third shelf -->
  <rect x="175" y="246" width="50" height="38" fill="#c8c0a8" transform="rotate(-2,200,265)"/>
  <line x1="200" y1="246" x2="200" y2="284" stroke="#888070" stroke-width="1" transform="rotate(-2,200,265)"/>
  <line x1="176" y1="258" x2="224" y2="258" stroke="#888070" stroke-width="0.5" transform="rotate(-2,200,265)"/>
  <line x1="176" y1="264" x2="224" y2="264" stroke="#888070" stroke-width="0.5" transform="rotate(-2,200,265)"/>
  <line x1="176" y1="270" x2="224" y2="270" stroke="#888070" stroke-width="0.5" transform="rotate(-2,200,265)"/>
  <line x1="176" y1="276" x2="224" y2="276" stroke="#888070" stroke-width="0.5" transform="rotate(-2,200,265)"/>
  <!-- vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
`);

// ── 6. SKULL ───────────────────────────────────────────────────────────────
const skull = wrap(400, 500, `
  <rect width="400" height="500" fill="#060405"/>
  <!-- stone pedestal -->
  <rect x="145" y="380" width="110" height="100" fill="#0e0c0a"/>
  <rect x="135" y="375" width="130" height="12" rx="2" fill="#121008"/>
  <rect x="140" y="460" width="120" height="12" rx="2" fill="#121008"/>
  <!-- pedestal texture lines -->
  <line x1="145" y1="395" x2="255" y2="395" stroke="#0c0a08" stroke-width="1"/>
  <line x1="145" y1="415" x2="255" y2="415" stroke="#0c0a08" stroke-width="1"/>
  <line x1="145" y1="435" x2="255" y2="435" stroke="#0c0a08" stroke-width="1"/>
  <!-- candle stub -->
  <rect x="192" y="315" width="16" height="65" rx="2" fill="#d4c89a"/>
  <!-- flame glow behind -->
  <ellipse cx="200" cy="308" rx="22" ry="28" fill="rgba(255,160,30,0.12)" filter="url(#blur5)"/>
  <ellipse cx="200" cy="308" rx="12" ry="18" fill="rgba(255,180,50,0.15)" filter="url(#blur3)"/>
  <!-- flame -->
  <path d="M200,295 Q207,308 203,320 Q200,312 197,320 Q193,308 200,295Z" fill="#ffb030"/>
  <path d="M200,298 Q205,310 202,319 Q200,314 198,319 Q195,310 200,298Z" fill="#fff060" opacity="0.7"/>
  <!-- skull cranium -->
  <ellipse cx="200" cy="240" rx="85" ry="90" fill="#c8c0a0"/>
  <!-- skull base / jaw -->
  <rect x="148" y="300" width="104" height="45" rx="8" fill="#beb898"/>
  <!-- cheekbones -->
  <ellipse cx="148" cy="285" rx="22" ry="18" fill="#c0b898"/>
  <ellipse cx="252" cy="285" rx="22" ry="18" fill="#c0b898"/>
  <!-- eye sockets — large, dark -->
  <ellipse cx="175" cy="245" rx="28" ry="30" fill="#050308"/>
  <ellipse cx="225" cy="245" rx="28" ry="30" fill="#050308"/>
  <!-- inner eye shadow -->
  <ellipse cx="175" cy="248" rx="20" ry="22" fill="#020205"/>
  <ellipse cx="225" cy="248" rx="20" ry="22" fill="#020205"/>
  <!-- nose cavity -->
  <path d="M193,282 Q200,275 207,282 Q204,295 200,298 Q196,295 193,282Z" fill="#050308"/>
  <!-- teeth -->
  ${[0,1,2,3,4,5].map(i => `<rect x="${163 + i*14}" y="318" width="11" height="20" rx="2" fill="#c8c0a0" stroke="#a8a080" stroke-width="0.5"/>`).join('')}
  <!-- skull crack -->
  <path d="M200,170 Q205,195 198,215 Q202,235 196,250" stroke="#a8a080" stroke-width="1.5" fill="none"/>
  <!-- candle wax drip -->
  <path d="M192,320 Q190,340 188,355" stroke="#d4c89a" stroke-width="4" stroke-linecap="round" fill="none"/>
  <!-- ambient glow from candle on skull -->
  <ellipse cx="200" cy="200" rx="90" ry="100" fill="rgba(255,140,20,0.04)" filter="url(#blur5)"/>
  <!-- vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
`);

// ── 7. CANDELABRA ──────────────────────────────────────────────────────────
const candelabra = wrap(400, 500, `
  <rect width="400" height="500" fill="#05040a"/>
  <!-- table surface -->
  <ellipse cx="200" cy="430" rx="130" ry="25" fill="#0a0808"/>
  <rect x="70" y="420" width="260" height="80" fill="#0a0808"/>
  <!-- table cloth drape -->
  <path d="M70,430 Q200,415 330,430 L340,500 L60,500 Z" fill="#08060c"/>
  <!-- stem base -->
  <ellipse cx="200" cy="430" rx="45" ry="10" fill="#1a1408"/>
  <!-- main stem -->
  <rect x="195" y="230" width="10" height="200" fill="#1a1408"/>
  <!-- stem detail orb -->
  <ellipse cx="200" cy="310" rx="14" ry="10" fill="#1e1a0a"/>
  <ellipse cx="200" cy="350" rx="10" ry="7" fill="#1e1a0a"/>
  <!-- three arms -->
  <path d="M200,230 Q160,210 140,195" stroke="#1e1a0a" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M200,230 Q200,208 200,190" stroke="#1e1a0a" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M200,230 Q240,210 260,195" stroke="#1e1a0a" stroke-width="8" fill="none" stroke-linecap="round"/>
  <!-- cup sockets -->
  <ellipse cx="140" cy="195" rx="10" ry="5" fill="#1a1408"/>
  <ellipse cx="200" cy="190" rx="10" ry="5" fill="#1a1408"/>
  <ellipse cx="260" cy="195" rx="10" ry="5" fill="#1a1408"/>
  <!-- candles -->
  <rect x="134" y="140" width="12" height="58" rx="2" fill="#d8cc9e"/>
  <rect x="194" y="135" width="12" height="58" rx="2" fill="#d8cc9e"/>
  <rect x="254" y="140" width="12" height="58" rx="2" fill="#d8cc9e"/>
  <!-- wax drips -->
  <path d="M134,165 Q131,175 130,185" stroke="#d8cc9e" stroke-width="3" fill="none"/>
  <path d="M146,170 Q148,180 147,190" stroke="#d8cc9e" stroke-width="2" fill="none"/>
  <!-- flame glow halos -->
  <ellipse cx="140" cy="135" rx="30" ry="30" fill="rgba(255,150,30,0.1)" filter="url(#blur5)"/>
  <ellipse cx="200" cy="130" rx="35" ry="35" fill="rgba(255,150,30,0.12)" filter="url(#blur5)"/>
  <ellipse cx="260" cy="135" rx="30" ry="30" fill="rgba(255,150,30,0.1)" filter="url(#blur5)"/>
  <!-- flames -->
  <path d="M140,128 Q146,138 142,150 Q139,142 136,150 Q132,138 140,128Z" fill="#ffb030"/>
  <path d="M200,122 Q207,134 202,148 Q199,139 196,148 Q192,134 200,122Z" fill="#ffb030"/>
  <path d="M260,128 Q266,138 262,150 Q259,142 256,150 Q252,138 260,128Z" fill="#ffb030"/>
  <!-- bright inner flame -->
  <path d="M140,132 Q144,140 141,148 Q139,142 137,148 Q134,140 140,132Z" fill="#fff080" opacity="0.8"/>
  <path d="M200,126 Q204,136 201,146 Q199,140 197,146 Q194,136 200,126Z" fill="#fff080" opacity="0.8"/>
  <path d="M260,132 Q264,140 261,148 Q259,142 257,148 Q254,140 260,132Z" fill="#fff080" opacity="0.8"/>
  <!-- vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
`);

// ── 8. MIRROR ──────────────────────────────────────────────────────────────
const mirror = wrap(400, 500, `
  <rect width="400" height="500" fill="#060508"/>
  <!-- wall -->
  <rect x="0" y="0" width="400" height="500" fill="#070608"/>
  <!-- outer frame ornate -->
  <rect x="80" y="20" width="240" height="440" rx="8" fill="#2a2818"/>
  <!-- frame inner bevel -->
  <rect x="92" y="32" width="216" height="416" rx="6" fill="#1e1c10"/>
  <!-- glass surface - very dark, slight blue-grey -->
  <rect x="102" y="42" width="196" height="396" rx="4" fill="#08090e"/>
  <!-- reflection: a dark shadowed room, slightly different -->
  <rect x="102" y="42" width="196" height="396" rx="4" fill="#05060c"/>
  <!-- ghostly outline in reflection — just barely visible -->
  <ellipse cx="200" cy="200" rx="30" ry="40" fill="rgba(140,150,170,0.04)" filter="url(#blur5)"/>
  <!-- glass sheen diagonal -->
  <path d="M102,42 L180,42 L102,120 Z" fill="rgba(255,255,255,0.025)"/>
  <!-- glass bottom reflection of candle — tiny warm smear -->
  <ellipse cx="200" cy="390" rx="20" ry="8" fill="rgba(140,100,30,0.08)" filter="url(#blur3)"/>
  <!-- frame ornament corners -->
  <circle cx="92" cy="32" r="10" fill="#2a2818"/>
  <circle cx="308" cy="32" r="10" fill="#2a2818"/>
  <circle cx="92" cy="448" r="10" fill="#2a2818"/>
  <circle cx="308" cy="448" r="10" fill="#2a2818"/>
  <!-- top arch ornament -->
  <path d="M120,32 Q200,8 280,32" fill="none" stroke="#2a2818" stroke-width="8"/>
  <ellipse cx="200" cy="22" rx="12" ry="10" fill="#2a2818"/>
  <!-- tarnish streaks on frame -->
  <line x1="90" y1="80" x2="92" y2="150" stroke="rgba(0,0,0,0.3)" stroke-width="4"/>
  <line x1="308" y1="200" x2="308" y2="280" stroke="rgba(0,0,0,0.3)" stroke-width="4"/>
  <!-- vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
`);

// ── 9. ROCKING CHAIR ───────────────────────────────────────────────────────
const rockingChair = wrap(400, 500, `
  <rect width="400" height="500" fill="#060405"/>
  <!-- floor boards -->
  <rect x="0" y="380" width="400" height="120" fill="#080606"/>
  <line x1="0" y1="395" x2="400" y2="395" stroke="#060404" stroke-width="1.5"/>
  <line x1="0" y1="420" x2="400" y2="420" stroke="#060404" stroke-width="1"/>
  <line x1="0" y1="445" x2="400" y2="445" stroke="#060404" stroke-width="1"/>
  <!-- wallpaper hint -->
  <rect x="0" y="0" width="400" height="380" fill="#07050a"/>
  <!-- chair shadow on floor -->
  <ellipse cx="200" cy="390" rx="90" ry="12" fill="rgba(0,0,0,0.5)" filter="url(#blur3)"/>
  <!-- rockers -->
  <path d="M120,378 Q200,350 280,378" fill="none" stroke="#2a1e14" stroke-width="10" stroke-linecap="round"/>
  <!-- rear legs -->
  <line x1="150" y1="370" x2="168" y2="260" stroke="#2a1e14" stroke-width="8" stroke-linecap="round"/>
  <line x1="250" y1="370" x2="232" y2="260" stroke="#2a1e14" stroke-width="8" stroke-linecap="round"/>
  <!-- front legs -->
  <line x1="145" y1="372" x2="155" y2="310" stroke="#2a1e14" stroke-width="7" stroke-linecap="round"/>
  <line x1="255" y1="372" x2="245" y2="310" stroke="#2a1e14" stroke-width="7" stroke-linecap="round"/>
  <!-- seat -->
  <rect x="148" y="258" width="104" height="20" rx="4" fill="#2a1e14"/>
  <!-- armrests -->
  <path d="M155,260 Q148,240 152,220" stroke="#2a1e14" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M245,260 Q252,240 248,220" stroke="#2a1e14" stroke-width="7" fill="none" stroke-linecap="round"/>
  <rect x="145" y="218" width="18" height="6" rx="3" fill="#2a1e14"/>
  <rect x="237" y="218" width="18" height="6" rx="3" fill="#2a1e14"/>
  <!-- backrest upright -->
  <line x1="162" y1="260" x2="158" y2="130" stroke="#2a1e14" stroke-width="8" stroke-linecap="round"/>
  <line x1="238" y1="260" x2="242" y2="130" stroke="#2a1e14" stroke-width="8" stroke-linecap="round"/>
  <!-- backrest slats -->
  ${[150,170,190,210,230].map(y => `<line x1="160" y1="${y}" x2="240" y2="${y}" stroke="#281c12" stroke-width="5" stroke-linecap="round"/>`).join('')}
  <!-- top rail -->
  <path d="M155,130 Q200,118 245,130" stroke="#2a1e14" stroke-width="9" fill="none" stroke-linecap="round"/>
  <!-- vignette — extra dark -->
  <rect width="400" height="500" fill="url(#vign2)" opacity="0.7"/>
  <rect width="400" height="500" fill="url(#vign)"/>
`);

// ── 10. PIPE ORGAN ─────────────────────────────────────────────────────────
const organ = wrap(400, 500, `
  <rect width="400" height="500" fill="#05040a"/>
  <!-- stone arch background -->
  <path d="M0,0 L400,0 L400,500 L0,500 Z" fill="#060509"/>
  <!-- main case body -->
  <rect x="60" y="120" width="280" height="360" rx="4" fill="#100c06"/>
  <!-- top decorative arch row -->
  <rect x="55" y="100" width="290" height="30" rx="3" fill="#130e07"/>
  <path d="M55,100 Q200,60 345,100" fill="#120e06" stroke="#1a1408" stroke-width="1"/>
  <!-- pipes — varying heights, brass colored -->
  ${[
    {x:72, h:200, w:28},
    {x:104, h:240, w:28},
    {x:136, h:190, w:28},
    {x:168, h:260, w:28},
    {x:200, h:280, w:28},
    {x:232, h:260, w:28},
    {x:264, h:240, w:28},
    {x:296, h:200, w:28},
    {x:328, h:170, w:28},
  ].map(p => `
    <rect x="${p.x}" y="${120 - p.h + 20}" width="${p.w}" height="${p.h}" rx="3"
          fill="#1c1608" stroke="#2a2010" stroke-width="1"/>
    <rect x="${p.x}" y="${120 - p.h + 20}" width="${p.w}" height="6" rx="3" fill="#252010"/>
    <ellipse cx="${p.x + p.w/2}" cy="${120 - p.h + 20}" rx="${p.w/2 - 2}" ry="5" fill="#201a08"/>
  `).join('')}
  <!-- keyboard / console -->
  <rect x="80" y="310" width="240" height="60" rx="4" fill="#0d0d0a"/>
  <!-- keys — white -->
  ${[...Array(14)].map((_,i) => `<rect x="${83+i*17}" y="316" width="14" height="48" rx="2" fill="#c8c8b8" stroke="#888878" stroke-width="0.5"/>`).join('')}
  <!-- keys — black -->
  ${[0,1,3,4,5,7,8,10,11,12].map(i => `<rect x="${93+i*17}" y="316" width="10" height="30" rx="1" fill="#101010"/>`).join('')}
  <!-- bench -->
  <rect x="100" y="395" width="200" height="14" rx="3" fill="#100c06"/>
  <line x1="130" y1="409" x2="130" y2="440" stroke="#100c06" stroke-width="8"/>
  <line x1="270" y1="409" x2="270" y2="440" stroke="#100c06" stroke-width="8"/>
  <rect x="118" y="438" width="30" height="6" rx="2" fill="#100c06"/>
  <rect x="252" y="438" width="30" height="6" rx="2" fill="#100c06"/>
  <!-- vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
`);

// ── 11. MUSIC BOX ──────────────────────────────────────────────────────────
const musicBox = wrap(400, 500, `
  <rect width="400" height="500" fill="#060408"/>
  <!-- table -->
  <rect x="80" y="380" width="240" height="100" rx="4" fill="#0d0a06"/>
  <rect x="70" y="372" width="260" height="14" rx="3" fill="#100c07"/>
  <!-- table cloth drape -->
  <path d="M70,380 Q200,368 330,380 L340,500 L60,500 Z" fill="#0a0812"/>
  <!-- box base -->
  <rect x="130" y="285" width="140" height="90" rx="5" fill="#3a2810"/>
  <!-- box interior velvet -->
  <rect x="136" y="291" width="128" height="78" rx="3" fill="#180a18"/>
  <!-- brass mechanism cylinder -->
  <ellipse cx="200" cy="330" rx="30" ry="10" fill="#2a2008"/>
  <rect x="170" y="295" width="60" height="35" rx="2" fill="#1e1808"/>
  <!-- cylinder pins — tiny lines -->
  ${[...Array(12)].map((_, i) => `<line x1="${174 + i*4}" y1="300" x2="${174 + i*4}" y2="328" stroke="#2a2410" stroke-width="1" opacity="0.6"/>`).join('')}
  <!-- tines comb -->
  ${[...Array(16)].map((_, i) => `<rect x="${175 + i*3}" y="318" width="2" height="${14 + (i%3)*3}" rx="1" fill="#252010"/>`).join('')}
  <!-- box lid propped -->
  <rect x="130" y="230" width="140" height="20" rx="3" fill="#2a1e0c" transform="rotate(-28 200 285)"/>
  <!-- lid interior -->
  <rect x="130" y="230" width="140" height="20" rx="3" fill="#180e08" transform="rotate(-28 200 285)"/>
  <!-- lid prop rod -->
  <line x1="200" y1="286" x2="230" y2="232" stroke="#2a2010" stroke-width="3"/>
  <!-- top of open lid shows decorative inlay -->
  <ellipse cx="200" cy="265" rx="20" ry="8" fill="#1a1208" transform="rotate(-28 200 285)" opacity="0.6"/>
  <!-- box exterior trim brass -->
  <rect x="130" y="285" width="140" height="6" rx="2" fill="#2a2010"/>
  <rect x="130" y="365" width="140" height="6" rx="2" fill="#2a2010"/>
  <!-- tiny dancing ballerina silhouette (just a shape) -->
  <ellipse cx="200" cy="308" rx="6" ry="10" fill="rgba(100,80,60,0.3)"/>
  <!-- vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
`);

// ── 12. OUIJA BOARD ────────────────────────────────────────────────────────
const ouija = wrap(400, 500, `
  <rect width="400" height="500" fill="#05040a"/>
  <!-- table surface -->
  <rect x="0" y="380" width="400" height="120" fill="#08060a"/>
  <ellipse cx="200" cy="382" rx="200" ry="20" fill="#06040a"/>
  <!-- candle ambience glow (off-screen candles implied) -->
  <ellipse cx="80" cy="380" rx="60" ry="40" fill="rgba(140,90,20,0.08)" filter="url(#blur5)"/>
  <ellipse cx="320" cy="380" rx="60" ry="40" fill="rgba(140,90,20,0.08)" filter="url(#blur5)"/>
  <!-- board itself -->
  <rect x="60" y="120" width="280" height="240" rx="8" fill="#3a2810"/>
  <!-- board surface darkened -->
  <rect x="68" y="128" width="264" height="224" rx="6" fill="#2a1e0c"/>
  <!-- YES / NO -->
  <text x="110" y="175" font-family="serif" font-size="22" fill="#c8b878" opacity="0.7" font-style="italic">YES</text>
  <text x="258" y="175" font-family="serif" font-size="22" fill="#c8b878" opacity="0.7" font-style="italic">NO</text>
  <!-- letters arc top row -->
  <text x="85" y="215" font-family="serif" font-size="13" fill="#a89060" opacity="0.55" letter-spacing="3">A B C D E F G H I</text>
  <text x="92" y="238" font-family="serif" font-size="13" fill="#a89060" opacity="0.55" letter-spacing="3">J K L M N O P Q</text>
  <!-- numbers row -->
  <text x="98" y="262" font-family="serif" font-size="13" fill="#a89060" opacity="0.55" letter-spacing="4">1 2 3 4 5 6 7 8</text>
  <!-- GOODBYE -->
  <text x="136" y="310" font-family="serif" font-size="18" fill="#c8b878" opacity="0.6" font-style="italic">GOODBYE</text>
  <!-- sun & moon ornaments -->
  <circle cx="95" cy="145" r="14" fill="none" stroke="#8a7030" stroke-width="1" opacity="0.5"/>
  <circle cx="95" cy="145" r="8" fill="#8a7030" opacity="0.3"/>
  <path d="M305,131 Q320,145 305,159" fill="#8a7030" opacity="0.4" stroke="none"/>
  <!-- planchette — heart shaped wooden -->
  <path d="M200,220 Q185,206 185,218 Q185,230 200,245 Q215,230 215,218 Q215,206 200,220Z"
        fill="#3a2c18" stroke="#4a3a20" stroke-width="1.5"/>
  <!-- planchette viewing hole -->
  <circle cx="200" cy="230" r="6" fill="rgba(0,0,0,0.5)" stroke="#4a3a20" stroke-width="1"/>
  <!-- board brass corner rivets -->
  <circle cx="72" cy="132" r="4" fill="#2a2010"/>
  <circle cx="328" cy="132" r="4" fill="#2a2010"/>
  <circle cx="72" cy="348" r="4" fill="#2a2010"/>
  <circle cx="328" cy="348" r="4" fill="#2a2010"/>
  <!-- vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
`);

// ── 13. RAVEN ──────────────────────────────────────────────────────────────
const raven = wrap(400, 500, `
  <rect width="400" height="500" fill="#04040a"/>
  <!-- misty background gradient -->
  <radialGradient id="mistBg" cx="50%" cy="60%" r="70%">
    <stop offset="0%" stop-color="#09080e"/>
    <stop offset="100%" stop-color="#020208"/>
  </radialGradient>
  <rect width="400" height="500" fill="url(#mistBg)"/>
  <!-- perch stand base -->
  <ellipse cx="200" cy="468" rx="55" ry="10" fill="#100c08"/>
  <!-- perch stand pole -->
  <rect x="195" y="300" width="10" height="170" rx="3" fill="#100c08"/>
  <!-- perch bar -->
  <rect x="145" y="298" width="110" height="8" rx="4" fill="#120e08"/>
  <!-- perch end caps -->
  <circle cx="145" cy="302" r="6" fill="#180e08"/>
  <circle cx="255" cy="302" r="6" fill="#180e08"/>
  <!-- raven body — dark mass -->
  <ellipse cx="200" cy="255" rx="52" ry="38" fill="#080808"/>
  <!-- wing details -->
  <path d="M155,260 Q138,275 142,310 Q165,295 178,275 Z" fill="#0a0a0a"/>
  <path d="M245,260 Q262,275 258,310 Q235,295 222,275 Z" fill="#0a0a0a"/>
  <!-- tail feathers -->
  <path d="M172,285 Q168,320 175,340 L200,290 L225,340 Q232,320 228,285 Z" fill="#080808"/>
  <!-- head -->
  <ellipse cx="200" cy="225" rx="34" ry="32" fill="#080808"/>
  <!-- beak — sharp, downward curved -->
  <path d="M218,228 Q240,232 234,242 Q224,238 218,228Z" fill="#0d0d0d"/>
  <path d="M218,228 Q236,235 234,242" stroke="#060606" stroke-width="1" fill="none"/>
  <!-- glass eyes — slightly purple sheen -->
  <circle cx="210" cy="220" r="8" fill="#06040a"/>
  <circle cx="210" cy="220" r="6" fill="#120a18"/>
  <circle cx="208" cy="218" r="2" fill="rgba(100,60,120,0.5)"/>
  <circle cx="207" cy="217" r="1" fill="rgba(255,255,255,0.08)"/>
  <!-- feather texture lines on body -->
  <path d="M165,250 Q180,255 190,265" stroke="#0c0c0c" stroke-width="1.5" fill="none"/>
  <path d="M160,265 Q175,268 185,278" stroke="#0c0c0c" stroke-width="1.5" fill="none"/>
  <path d="M235,250 Q220,255 210,265" stroke="#0c0c0c" stroke-width="1.5" fill="none"/>
  <!-- feet gripping perch -->
  <path d="M182,297 Q178,305 170,308 M182,297 Q180,310 175,318 M182,297 Q184,310 178,320" 
        stroke="#0d0908" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M218,297 Q222,305 230,308 M218,297 Q220,310 225,318 M218,297 Q216,310 222,320"
        stroke="#0d0908" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <!-- iridescent sheen on wing — very subtle blue-green -->
  <path d="M155,260 Q175,245 200,255 Q180,260 165,275 Z" fill="rgba(20,30,50,0.25)"/>
  <!-- vignette -->
  <rect width="400" height="500" fill="url(#vign)"/>
`);

const IMAGES = {
  'coffin.svg': coffin,
  'crystal-ball.svg': crystalBall,
  'clock.svg': clock,
  'painting.svg': painting,
  'bookshelf.svg': bookshelf,
  'skull.svg': skull,
  'candelabra.svg': candelabra,
  'mirror.svg': mirror,
  'rocking-chair.svg': rockingChair,
  'organ.svg': organ,
  'music-box.svg': musicBox,
  'ouija.svg': ouija,
  'raven.svg': raven
};

for (const [filename, svg] of Object.entries(IMAGES)) {
  fs.writeFileSync(path.join(OUT, filename), svg);
  console.log(`  ✓ ${filename}`);
}

console.log('\n  Done. 13 atmospheric SVG images saved to public/images/\n');
