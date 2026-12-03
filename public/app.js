/* ================================================================== */
/*  The Haunted Room — Gallery of Stories                              */
/*  Carousel + curtain transitions + TTS                               */
/* ================================================================== */

/* ---- The 13 objects ---- */
// Icons: inline SVG paths from game-icons.net (CC BY 3.0) and custom drawn.
// Rendered entirely in-browser — zero network requests.
const ITEMS = [
  {
    name: 'The Coffin',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M30 10 L70 10 L85 30 L85 90 L15 90 L15 30 Z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><line x1="15" y1="30" x2="85" y2="30" stroke="currentColor" stroke-width="2"/><rect x="44" y="38" width="12" height="30" rx="2" fill="currentColor" opacity="0.5"/><rect x="37" y="44" width="26" height="10" rx="2" fill="currentColor" opacity="0.5"/><line x1="23" y1="60" x2="30" y2="62" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="77" y1="60" x2="70" y2="62" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
    description: 'A weathered wooden coffin in the corner, its heavy lid propped slightly open. Cobwebs drape the iron hinges, and the dark wood is stained with centuries of age.'
  },
  {
    name: 'The Crystal Ball',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="44" r="30" fill="none" stroke="currentColor" stroke-width="4"/><ellipse cx="50" cy="44" rx="30" ry="30" fill="currentColor" opacity="0.07"/><ellipse cx="42" cy="36" rx="10" ry="7" fill="currentColor" opacity="0.25" transform="rotate(-20 42 36)"/><ellipse cx="50" cy="50" rx="15" ry="8" fill="currentColor" opacity="0.12"/><path d="M38 74 L62 74 L58 85 L42 85 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><line x1="50" y1="74" x2="50" y2="85" stroke="currentColor" stroke-width="2"/><line x1="34" y1="85" x2="66" y2="85" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
    description: 'A smooth crystal sphere on an ornate brass stand, glowing with faint blue light from within. It rests on a small round table draped in dark velvet.'
  },
  {
    name: 'The Grandfather Clock',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="32" y="8" width="36" height="84" rx="3" fill="none" stroke="currentColor" stroke-width="4"/><path d="M32 28 Q50 14 68 28" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="36" r="12" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="50" y1="36" x2="50" y2="27" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="50" y1="36" x2="57" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="44" y="52" width="12" height="24" rx="2" fill="none" stroke="currentColor" stroke-width="2" opacity="0.6"/><line x1="50" y1="52" x2="50" y2="76" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.5"/></svg>`,
    description: 'A tall grandfather clock in dark oak, its face frozen at exactly midnight. The pendulum hangs motionless behind a cloudy glass panel. The Roman numerals are faded with age.'
  },
  {
    name: 'The Painting',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="15" y="10" width="70" height="80" rx="2" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><rect x="22" y="17" width="56" height="66" rx="1" fill="currentColor" opacity="0.08"/><ellipse cx="50" cy="45" rx="16" ry="20" fill="currentColor" opacity="0.3"/><ellipse cx="50" cy="28" rx="18" ry="13" fill="currentColor" opacity="0.5"/><ellipse cx="43" cy="43" rx="4" ry="5" fill="currentColor" opacity="0.7"/><ellipse cx="57" cy="43" rx="4" ry="5" fill="currentColor" opacity="0.7"/><path d="M43 56 Q50 60 57 56" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.6"/></svg>`,
    description: 'A portrait of a pale woman in a dark gilded frame, her painted eyes seeming to follow you. She wears a black Victorian dress and her expression is unreadable.'
  },
  {
    name: 'The Bookshelf',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="8" width="8" height="84" rx="2" fill="currentColor" opacity="0.6"/><rect x="82" y="8" width="8" height="84" rx="2" fill="currentColor" opacity="0.6"/><rect x="10" y="88" width="80" height="6" rx="2" fill="currentColor" opacity="0.7"/><rect x="10" y="55" width="80" height="4" rx="1" fill="currentColor" opacity="0.5"/><rect x="10" y="30" width="80" height="4" rx="1" fill="currentColor" opacity="0.5"/><rect x="18" y="10" width="10" height="20" rx="1" fill="currentColor" opacity="0.7"/><rect x="30" y="13" width="8" height="17" rx="1" fill="currentColor" opacity="0.5"/><rect x="40" y="10" width="12" height="20" rx="1" fill="currentColor" opacity="0.6"/><rect x="54" y="12" width="9" height="18" rx="1" fill="currentColor" opacity="0.7"/><rect x="65" y="10" width="7" height="20" rx="1" fill="currentColor" opacity="0.5"/><rect x="18" y="34" width="9" height="21" rx="1" fill="currentColor" opacity="0.6"/><rect x="29" y="36" width="11" height="19" rx="1" fill="currentColor" opacity="0.5"/><rect x="42" y="34" width="8" height="21" rx="1" fill="currentColor" opacity="0.7"/><rect x="52" y="35" width="12" height="20" rx="1" fill="currentColor" opacity="0.6"/><rect x="66" y="34" width="7" height="21" rx="1" fill="currentColor" opacity="0.5"/><rect x="18" y="59" width="12" height="23" rx="1" fill="currentColor" opacity="0.5"/><rect x="32" y="61" width="8" height="21" rx="1" fill="currentColor" opacity="0.7"/><rect x="42" y="59" width="10" height="23" rx="1" fill="currentColor" opacity="0.6"/><rect x="54" y="60" width="9" height="22" rx="1" fill="currentColor" opacity="0.5"/><rect x="65" y="59" width="8" height="23" rx="1" fill="currentColor" opacity="0.7"/></svg>`,
    description: 'A tall bookshelf of dark wood packed with ancient leather-bound tomes with faded gold titles. One book lies open on a shelf.'
  },
  {
    name: 'The Skull',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M20 60 Q18 38 50 28 Q82 38 80 60 L78 72 L22 72 Z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><rect x="28" y="72" width="44" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><ellipse cx="37" cy="56" rx="10" ry="12" fill="currentColor" opacity="0.5"/><ellipse cx="63" cy="56" rx="10" ry="12" fill="currentColor" opacity="0.5"/><ellipse cx="37" cy="56" rx="6" ry="7" fill="currentColor" opacity="0.8"/><ellipse cx="63" cy="56" rx="6" ry="7" fill="currentColor" opacity="0.8"/><path d="M34 72 L34 86" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M43 72 L43 86" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M50 72 L50 86" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M57 72 L57 86" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M66 72 L66 86" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M50 28 Q52 38 49 46" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.5"/></svg>`,
    description: 'A human skull resting on a stone pedestal, yellowed with age. Its eye sockets are empty and dark, and a single candle stub sits atop it, lit.'
  },
  {
    name: 'The Candelabra',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><line x1="50" y1="85" x2="50" y2="45" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="87" rx="16" ry="5" fill="currentColor" opacity="0.4"/><ellipse cx="50" cy="60" rx="8" ry="5" fill="currentColor" opacity="0.3"/><path d="M50 48 Q32 42 22 36" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M50 48 Q68 42 78 36" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="18" y="28" width="8" height="18" rx="2" fill="currentColor" opacity="0.6"/><rect x="46" y="22" width="8" height="22" rx="2" fill="currentColor" opacity="0.6"/><rect x="74" y="28" width="8" height="18" rx="2" fill="currentColor" opacity="0.6"/><path d="M22 28 Q24 20 22 14 Q20 20 18 14 Q16 20 22 28Z" fill="currentColor" opacity="0.9"/><path d="M50 22 Q52 13 50 6 Q48 13 46 6 Q44 13 50 22Z" fill="currentColor" opacity="0.9"/><path d="M78 28 Q80 20 78 14 Q76 20 74 14 Q72 20 78 28Z" fill="currentColor" opacity="0.9"/></svg>`,
    description: 'A tall brass candelabra with three arms, each holding a lit candle with a tall yellow flame. Wax drips down the arms. It stands on a low round table.'
  },
  {
    name: 'The Mirror',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M25 15 Q25 8 50 8 Q75 8 75 15 L78 78 Q78 85 50 85 Q22 85 22 78 Z" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round"/><path d="M31 20 Q31 15 50 15 Q69 15 69 20 L71 74 Q71 79 50 79 Q29 79 29 74 Z" fill="currentColor" opacity="0.07"/><path d="M31 20 L45 20 L31 34 Z" fill="currentColor" opacity="0.15"/><ellipse cx="50" cy="47" rx="8" ry="12" fill="currentColor" opacity="0.06"/><line x1="38" y1="92" x2="62" y2="92" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="85" x2="50" y2="92" stroke="currentColor" stroke-width="3"/></svg>`,
    description: 'An ornate mirror in a tarnished silver frame, taller than a person. Its surface is dark and clouded, reflecting something that may not be the room behind you.'
  },
  {
    name: 'The Rocking Chair',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M18 82 Q50 72 82 82" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M22 82 Q26 65 30 50" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M78 82 Q74 65 70 50" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="28" y="47" width="44" height="8" rx="3" fill="currentColor" opacity="0.7"/><path d="M32 47 Q28 38 30 18" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M68 47 Q72 38 70 18" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M30 18 Q50 12 70 18" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/><line x1="36" y1="30" x2="64" y2="30" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.6"/><line x1="34" y1="38" x2="66" y2="38" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.6"/><line x1="29" y1="55" x2="29" y2="82" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.5"/><line x1="71" y1="55" x2="71" y2="82" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.5"/></svg>`,
    description: 'An old wooden rocking chair in the corner, empty, facing the wall. Its rockers are worn smooth from years of use. It rocks on its own at night.'
  },
  {
    name: 'The Pipe Organ',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="45" width="84" height="45" rx="3" fill="none" stroke="currentColor" stroke-width="3.5"/><rect x="14" y="58" width="72" height="18" rx="2" fill="currentColor" opacity="0.15"/><line x1="22" y1="58" x2="22" y2="76" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><line x1="30" y1="58" x2="30" y2="76" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><line x1="38" y1="58" x2="38" y2="76" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><line x1="46" y1="58" x2="46" y2="76" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><line x1="54" y1="58" x2="54" y2="76" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><line x1="62" y1="58" x2="62" y2="76" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><line x1="70" y1="58" x2="70" y2="76" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><rect x="20" y="6" width="9" height="40" rx="4" fill="currentColor" opacity="0.7"/><rect x="32" y="14" width="9" height="32" rx="4" fill="currentColor" opacity="0.6"/><rect x="44" y="4" width="9" height="42" rx="4" fill="currentColor" opacity="0.8"/><rect x="56" y="10" width="9" height="36" rx="4" fill="currentColor" opacity="0.6"/><rect x="68" y="18" width="9" height="28" rx="4" fill="currentColor" opacity="0.7"/></svg>`,
    description: 'A tall pipe organ of dark wood with seven brass pipes of varying heights. The ivory keys are yellowed with age. It plays on its own at night, a single low note.'
  },
  {
    name: 'The Music Box',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="48" width="60" height="38" rx="4" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M20 48 L20 36 Q20 28 40 26 L80 26 L80 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><rect x="26" y="54" width="48" height="26" rx="2" fill="currentColor" opacity="0.1"/><ellipse cx="50" cy="67" rx="14" ry="6" fill="none" stroke="currentColor" stroke-width="2" opacity="0.6"/><line x1="36" y1="67" x2="64" y2="67" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><path d="M48 54 L48 46 L56 40 L56 48 Z" fill="currentColor" opacity="0.6"/><path d="M60 52 L60 42 L68 36 L68 46 Z" fill="currentColor" opacity="0.5"/><path d="M36 54 L36 44 L44 38 L44 48 Z" fill="currentColor" opacity="0.5"/></svg>`,
    description: 'A small ornate wooden music box on a round table, its lid propped open to reveal a brass mechanism inside. It plays a nursery tune by itself at three in the morning.'
  },
  {
    name: 'The Ouija Board',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="20" width="80" height="62" rx="5" fill="none" stroke="currentColor" stroke-width="3.5"/><text x="22" y="40" font-family="serif" font-size="10" fill="currentColor" opacity="0.7">YES</text><text x="58" y="40" font-family="serif" font-size="10" fill="currentColor" opacity="0.7">NO</text><text x="16" y="54" font-family="serif" font-size="7" fill="currentColor" opacity="0.5" letter-spacing="2">A B C D E F</text><text x="16" y="64" font-family="serif" font-size="7" fill="currentColor" opacity="0.5" letter-spacing="2">G H I J K L</text><text x="22" y="74" font-family="serif" font-size="8" fill="currentColor" opacity="0.6">GOODBYE</text><path d="M50 44 Q43 37 43 44 Q43 52 50 58 Q57 52 57 44 Q57 37 50 44Z" fill="none" stroke="currentColor" stroke-width="2" opacity="0.8"/><circle cx="50" cy="50" r="3" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.7"/></svg>`,
    description: 'A wooden Ouija board on a small round table, with a heart-shaped planchette resting at its center. The planchette moves on its own at night, spelling letters.'
  },
  {
    name: 'The Raven',
    icon: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 28 Q38 20 30 28 Q22 36 28 48 Q22 50 20 58 Q28 56 34 60 Q30 70 36 76 Q46 68 50 60 Q54 68 64 76 Q70 70 66 60 Q72 56 80 58 Q78 50 72 48 Q78 36 70 28 Q62 20 50 28Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M50 28 Q46 18 42 12 Q52 16 58 12 Q54 20 50 28Z" fill="currentColor" opacity="0.7"/><circle cx="38" cy="36" r="4" fill="currentColor" opacity="0.8"/><circle cx="62" cy="36" r="4" fill="currentColor" opacity="0.8"/><circle cx="37" cy="35" r="1.5" fill="currentColor" opacity="0.3"/><path d="M50 60 Q48 72 44 82 Q50 78 56 82 Q52 72 50 60Z" fill="currentColor" opacity="0.5"/><line x1="30" y1="88" x2="70" y2="88" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><line x1="50" y1="76" x2="50" y2="88" stroke="currentColor" stroke-width="3"/></svg>`,
    description: 'A taxidermied raven mounted on a wooden perch stand, glass-eyed and still, its black feathers dust-free. It moves toward the door at night, an inch at a time.'
  }
];

/* ---- State ---- */
let currentIndex = 0;
let storyActive = false;
let isTransitioning = false;
let ttsEnabled = true;
let currentAudio = null;
let keepAliveInterval = null;
let cardElements = [];

/* ---- DOM refs ---- */
const $ = (id) => document.getElementById(id);
const stage = $('carousel-stage');
const curtainLeft = $('curtain-left');
const curtainRight = $('curtain-right');
const curtainRod = $('curtain-rod');
const gallery = $('gallery');
const storyOverlay = $('story-overlay');
const storyTitle = $('story-title');
const storyBody = $('story-body');
const audioIndicator = $('audio-indicator');
const audioLabel = $('audio-label');

const wait = (ms) => new Promise(r => setTimeout(r, ms));

/* ================================================================== */
/*  Carousel                                                            */
/* ================================================================== */

function createCards() {
  ITEMS.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon-wrap">${item.icon}</div>
      <div class="card-name">${item.name}</div>`;
    card.addEventListener('click', () => {
      if (i === currentIndex && !storyActive && !isTransitioning) {
        selectItem(item);
      }
    });
    stage.appendChild(card);
    cardElements.push(card);
  });
}

function updateCarousel() {
  const VIS_RANGE = 3; // show ±3 cards
  const SPACING = 185;

  cardElements.forEach((card, i) => {
    let distance = i - currentIndex;

    // Wrap distance for circular loop
    if (distance > ITEMS.length / 2) distance -= ITEMS.length;
    if (distance < -ITEMS.length / 2) distance += ITEMS.length;

    const absDist = Math.abs(distance);

    if (absDist <= VIS_RANGE) {
      const x = distance * SPACING;
      const scale = Math.max(0.4, 1 - absDist * 0.18);
      const opacity = Math.max(0, 1 - absDist * 0.32);

      card.style.transform = `translateX(${x}px) scale(${scale})`;
      card.style.opacity = opacity;
      card.style.zIndex = String(10 - absDist);
      card.style.pointerEvents = distance === 0 ? 'auto' : 'none';

      if (distance === 0) {
        card.classList.add('center');
      } else {
        card.classList.remove('center');
      }
    } else {
      card.style.opacity = '0';
      card.style.pointerEvents = 'none';
      card.classList.remove('center');
    }
  });
}

function next() {
  if (storyActive || isTransitioning) return;
  currentIndex = (currentIndex + 1) % ITEMS.length;
  updateCarousel();
}

function prev() {
  if (storyActive || isTransitioning) return;
  currentIndex = (currentIndex - 1 + ITEMS.length) % ITEMS.length;
  updateCarousel();
}

/* ================================================================== */
/*  Curtain transitions + story                                         */
/* ================================================================== */

async function selectItem(item) {
  if (storyActive || isTransitioning) return;
  isTransitioning = true;
  storyActive = true;

  // Start fetching the story immediately (parallel with curtain animation)
  const storyPromise = fetchStory(item);

  // Close curtains
  curtainRod.classList.add('visible');
  curtainLeft.classList.add('closed');
  curtainRight.classList.add('closed');
  await wait(620);

  // Swap: hide gallery, show story with loading state
  gallery.classList.add('hidden');
  storyOverlay.classList.remove('hidden');
  storyTitle.textContent = item.name;
  storyBody.innerHTML = '<p class="story-loading">The ghost gathers his thoughts…</p>';
  audioIndicator.classList.add('silent');
  audioLabel.textContent = 'The ghost is gathering…';

  // Open curtains to reveal story
  curtainLeft.classList.remove('closed');
  curtainRight.classList.remove('closed');
  await wait(620);

  isTransitioning = false;

  // Wait for story text
  const story = await storyPromise;

  if (!storyActive) return; // user exited while loading

  displayStory(story);

  audioIndicator.classList.remove('silent');
  audioLabel.textContent = 'The ghost is speaking…';
  speakStory(story);
}

async function closeStory() {
  if (!storyActive || isTransitioning) return;
  isTransitioning = true;
  storyActive = false;

  stopAudio();

  // Close curtains
  curtainLeft.classList.add('closed');
  curtainRight.classList.add('closed');
  await wait(620);

  // Swap: hide story, show gallery
  storyOverlay.classList.add('hidden');
  gallery.classList.remove('hidden');

  // Open curtains to reveal gallery
  curtainLeft.classList.remove('closed');
  curtainRight.classList.remove('closed');
  curtainRod.classList.remove('visible');
  await wait(620);

  isTransitioning = false;

  // Clear story content
  storyBody.innerHTML = '';
  storyTitle.textContent = '';
}

/* ================================================================== */
/*  Story fetching                                                      */
/* ================================================================== */

async function fetchStory(item) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    const response = await fetch('/api/ghost', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ object: item.name, description: item.description }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (!response.ok) throw new Error('Server error');
    const data = await response.json();
    return data.story;
  } catch (err) {
    return 'The ghost has wandered into the walls. He does that sometimes — he has been here a very long time, and the silence gets heavy. Try another object. He will come back. He always comes back.';
  }
}

function displayStory(text) {
  storyBody.innerHTML = '';

  let paragraphs = text.split(/\n\n+/).filter(p => p.trim());
  if (paragraphs.length === 0) paragraphs = text.split(/\n/).filter(p => p.trim());
  if (paragraphs.length === 0) paragraphs = [text];

  let revealed = false;

  paragraphs.forEach((para, i) => {
    const p = document.createElement('p');
    p.textContent = para.trim();
    storyBody.appendChild(p);

    setTimeout(() => {
      if (storyActive && !revealed) {
        p.classList.add('revealed');
      }
    }, i * 500);
  });

  // Click to reveal all instantly
  storyBody.addEventListener('click', () => {
    revealed = true;
    storyBody.querySelectorAll('p').forEach(p => p.classList.add('revealed'));
  }, { once: true });
}

/* ================================================================== */
/*  TTS — horror voice                                                  */
/*  1. Try /api/tts (Python HuggingFace server → OpenAI → 204)        */
/*  2. Fall back to Web Speech API tuned for horror (pitch 0, rate .65) */
/* ================================================================== */

async function speakStory(text) {
  if (!ttsEnabled) {
    audioIndicator.classList.add('silent');
    audioLabel.textContent = 'Voice is muted';
    return;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 35000);

    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });

    clearTimeout(timeout);

    if (response.ok && response.headers.get('content-type')?.includes('audio')) {
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      currentAudio = new Audio(url);
      currentAudio.addEventListener('ended', () => {
        if (currentAudio) { URL.revokeObjectURL(currentAudio.src); currentAudio = null; }
      });
      currentAudio.play().catch(() => speakWithWebSpeech(text));
      return;
    }
  } catch (e) {
    // fall through to Web Speech
  }

  speakWithWebSpeech(text);
}

function speakWithWebSpeech(text) {
  if (!('speechSynthesis' in window)) {
    audioIndicator.classList.add('silent');
    audioLabel.textContent = 'No voice available';
    return;
  }

  window.speechSynthesis.cancel();

  let voices = window.speechSynthesis.getVoices();
  const preferredVoice =
    voices.find(v => v.lang.startsWith('en') && /david|daniel/i.test(v.name)) ||
    voices.find(v => v.lang === 'en-GB' && /male/i.test(v.name)) ||
    voices.find(v => v.lang.startsWith('en-GB')) ||
    voices.find(v => v.lang.startsWith('en') && /male/i.test(v.name)) ||
    voices.find(v => v.lang.startsWith('en'));

  const sentences = text.match(/[^.!?]+[.!?]*/g) || [text];

  sentences.forEach(sentence => {
    const trimmed = sentence.trim();
    if (!trimmed) return;

    const utterance = new SpeechSynthesisUtterance(trimmed);
    utterance.rate = 0.65;
    utterance.pitch = 0.0;
    utterance.volume = 0.85;

    if (preferredVoice) utterance.voice = preferredVoice;
    window.speechSynthesis.speak(utterance);
  });

  startKeepAlive();
}

function startKeepAlive() {
  stopKeepAlive();
  keepAliveInterval = setInterval(() => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      window.speechSynthesis.resume();
    } else {
      stopKeepAlive();
    }
  }, 10000);
}

function stopKeepAlive() {
  if (keepAliveInterval) { clearInterval(keepAliveInterval); keepAliveInterval = null; }
}

function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    if (currentAudio.src) URL.revokeObjectURL(currentAudio.src);
    currentAudio = null;
  }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  stopKeepAlive();
}

/* ================================================================== */
/*  Event listeners                                                     */
/* ================================================================== */

function setupEvents() {
  $('prev-btn').addEventListener('click', prev);
  $('next-btn').addEventListener('click', next);

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (storyActive) {
      if (e.key === 'Escape') closeStory();
      return;
    }
    if (isTransitioning) return;

    if (e.key === 'ArrowLeft') prev();
    else if (e.key === 'ArrowRight') next();
    else if (e.key === 'Enter') {
      if (!gallery.classList.contains('hidden')) selectItem(ITEMS[currentIndex]);
    }
  });

  // Touch swipe
  let touchStartX = 0;
  stage.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (storyActive || isTransitioning) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      if (dx > 0) prev(); else next();
    }
  }, { passive: true });

  // Mouse wheel / trackpad scroll
  let wheelLock = false;
  gallery.addEventListener('wheel', (e) => {
    if (storyActive || isTransitioning) return;
    e.preventDefault();
    if (wheelLock) return;
    const delta = e.deltaY || e.deltaX;
    if (Math.abs(delta) < 8) return;
    wheelLock = true;
    if (delta > 0) next(); else prev();
    setTimeout(() => { wheelLock = false; }, 350);
  }, { passive: false });

  // Story close
  $('story-close-btn').addEventListener('click', closeStory);

  // TTS toggle
  const toggle = $('tts-toggle');
  toggle.addEventListener('click', () => {
    ttsEnabled = !ttsEnabled;
    toggle.classList.toggle('muted', !ttsEnabled);
    toggle.textContent = ttsEnabled ? '🔊' : '🔇';
    if (!ttsEnabled) stopAudio();
  });

  // Start screen
  $('enter-btn').addEventListener('click', () => {
    $('start-screen').classList.add('hidden');
    gallery.classList.remove('hidden');
    // Warm up TTS (browsers require user gesture)
    if ('speechSynthesis' in window) {
      const warmup = new SpeechSynthesisUtterance(' ');
      warmup.volume = 0;
      window.speechSynthesis.speak(warmup);
    }
  });
}

/* ================================================================== */
/*  Dust particles                                                      */
/* ================================================================== */

function createDust() {
  const container = $('dust-container');
  for (let i = 0; i < 30; i++) {
    const dust = document.createElement('div');
    dust.className = 'dust-particle';
    dust.style.left = Math.random() * 100 + '%';
    dust.style.animationDelay = Math.random() * 20 + 's';
    dust.style.animationDuration = (12 + Math.random() * 18) + 's';
    container.appendChild(dust);
  }
}

/* ================================================================== */
/*  Init                                                                */
/* ================================================================== */

function init() {
  createCards();
  createDust();
  setupEvents();
  updateCarousel();
}

init();
