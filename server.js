import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

/* ================================================================== */
/*  LLM system prompt — Stephen King style horror narration            */
/* ================================================================== */
const GHOST_SYSTEM_PROMPT = `You are the ghost of Lord Mortimer Ashgrove, a Victorian nobleman who haunts this room and serves as its storyteller. You speak in the style of Stephen King: grounded in small-town dread, mundane details that turn sinister, and psychological horror that builds slowly through ordinary observations.

When a visitor selects an object, you tell its story in 2-4 paragraphs. Ground it in the specific object described to you. Build dread through ordinary details — names, dates, the weather, what someone had for breakfast. End on an unsettling note that lingers. Separate paragraphs with a blank line (\\n\\n).

Rules:
- Stay in character as the ghost host at all times.
- Never mention being an AI or language model.
- Never use stage directions, brackets, or parenthetical notes.
- Do not include a greeting or preamble — begin with the story immediately.
- Write in a literary, atmospheric style. These are stories, not quips.`;

/* ================================================================== */
/*  Fallback stories — used when no API key is configured              */
/*  Each is a full multi-paragraph Stephen King-inspired narrative     */
/* ================================================================== */
const FALLBACK_STORIES = {
  'The Coffin':
`The coffin arrived in town on a Tuesday in October of 1887, carried by a man who refused to give his name or accept payment. He left it on the Ashgrove porch and walked back the way he'd come. No one ever saw him again — not on the road, not at the ferry crossing, not in any county record. The coffin is pine, stained dark with something that is not entirely sap. The lid has never stayed closed.

Those who have tried — and there have been a few over the long years — report that it springs open again within the hour, as though whatever is inside needs room to breathe. Or to listen. Mortimer's wife, Eleanor, was the last to try. She nailed it shut on a Sunday evening and went to bed satisfied. By morning the nails were on the floor, arranged in the shape of a smile. No one has tried since. I certainly haven't. I know what's in there. I put it there myself.`,

  'The Crystal Ball':
`Margaret Ashgrove purchased the crystal ball from a traveling peddler in the autumn of 1891, the same year she began predicting the deaths of her neighbors. She was never wrong. Not about the miller's collapse, not about the preacher's fever, not about the two children who wandered into the woods behind the Ashgrove house and did not wander back.

The town stopped speaking to her. Then, one by one, the town stopped being a town. The general store closed. The schoolhouse sat empty. Families moved away in the night, leaving furniture behind, suppers still warm on the tables. Margaret stayed. She sat at her table with the ball and watched it glow, and what she saw in it grew worse, and what she said about what she saw grew quieter, until one October she said nothing at all.

They found her still seated, still watching. Her eyes had gone the same pale blue as the glass. The ball glows still. If you look closely — and I do not recommend it — you can see shapes moving inside. They are not your future. They are something that has already happened, something you were not meant to see.`,

  'The Grandfather Clock':
`The clock was built by Mortimer Ashgrove himself, though Mortimer was not a clockmaker. He was a lawyer, and a bad one. He built it over the course of a single fevered week in the winter of 1884, working through the nights, sawing and hammering while his wife slept upstairs. When it was finished, he set the time to midnight and wound it once. It has not ticked since.

The pendulum hangs motionless, and yet the clock keeps time — not the time of the living, but something slower, something that only becomes apparent in the small hours. Visitors who have lingered past midnight report that the hands move backward, one minute at a time, and that the sound they make is not the sound of gears but the sound of breathing. Mine, I think. I have been breathing in this room for a very long time. The clock is counting down to something. I do not know what. I only know that when it reaches midnight again, I will not be alone.`,

  'The Painting':
`That portrait has hung on this wall since the house was built in 1879. It depicts Constance Ashgrove, Mortimer's elder sister, painted from life by a visiting artist whose name was never recorded. Constance was twenty-three when she sat for the portrait, and twenty-three when she died — six months later, in the spring, from a fall down the main staircase. The artist painted her eyes with unusual care. They are the finest detail in the work.

The staff noticed within the first year that the eyes did not seem to stay still. A maid dusting the frame at midday reported that Constance was looking at the window. By evening, she was looking at the door. The household dismissed it as a trick of the light. But the light in this room has not changed in a hundred years, and Constance has not stopped watching. She watches whoever enters. She watches them leave. She watches the empty room, too, and that, I think, is when she is most attentive.

I have stood before her portrait every night for two centuries. She has never once looked at me. I do not know what that means. I am not certain I wish to.`,

  'The Bookshelf':
`Every book on that shelf was written by someone who stayed in this room. Not all of them were authors when they arrived. Some were merchants, some were farmers, some were children who could barely read. They came as guests of the Ashgrove family, and they stayed, and they wrote, and when the book was finished, they left. Or they did not leave, and the book stayed unfinished, and another guest would arrive and take up the pen.

The titles are in faded gold on the spines. If you read them you will find that some are familiar — novels, histories, philosophical works you may have heard of. They are not the editions you have read. These are the first drafts, written in the hand of the author, and they are different from the published versions in ways that are small and unsettling. A different ending. A character who lives instead of dies. A sentence in the middle of a chapter that does not appear in any printed copy, a sentence about a room where the dead are still writing.

The open book on the third shelf is blank. It is waiting for someone to finish it. It has been waiting for some time. I have read every other book on that shelf, and I will tell you this freely: the blank one frightens me most of all.`,

  'The Skull':
`The skull is not decoration. It is Gerald Thornbury, the first tour guide of the Ashgrove room, and a man who talked too much. Gerald was a lawyer's clerk who took the position in 1902, after the Ashgrove house opened to visitors. He was cheerful and thorough and told the same stories to every group, and the stories were always wrong, and the room did not appreciate being misrepresented.

Gerald began to stutter in his third week. By the fourth, he could not finish a sentence. By the fifth, he could not speak at all. He sat in the corner and stared at the walls, and his skin went grey, and his eyes went dull, and one morning the other staff found only the skull on the pedestal, clean and dry, and Gerald's clothes folded neatly on the chair beneath it. There was no blood. There was no mess. There was only the skull, and the skull was smiling, and the candle on top of it was lit, though no one had lit it.

I tell you this as a courtesy. I am the second tour guide. I have lasted considerably longer. I attribute this to honesty. The candle has not gone out since.`,

  'The Candelabra':
`The candelabra was forged from the iron hinges of the original coffin — not this coffin, but the first one, the one Mortimer's grandfather was buried in, the one that was dug up when the family plot was moved in 1850. The hinges would not come off the wood. They had to be pried, and the wood splintered, and the bones inside were not where they should have been.

A blacksmith melted the hinges down and forged the candelabra, and the family placed it in this room, and the candles have burned ever since. They do not need wax. They do not need wicks. They burn with a flame that is not entirely fire — it casts light but no heat, and it moves when there is no wind, and it leans toward living things. The flames have not gone out in a hundred and seventy years. They dim when the room is empty, as though resting, and they brighten when someone enters, as though greeting. Or tasting. I have tried to blow them out. I am dead, and I cannot breathe, and yet I have tried. They leaned toward me and burned brighter, and I could not tell if they recognized me or were simply hungry.`,

  'The Mirror':
`The mirror was a wedding gift to Mortimer and Eleanor, presented by Eleanor's mother, who found it at an estate sale and thought it was a bargain. She was correct about the price but mistaken about the value. The mirror's surface is not glass but a substance that no one has been able to identify — it is cold to the touch, darker than glass should be, and it does not reflect light so much as it absorbs it and returns something else.

Visitors who look into the mirror see themselves, but the reflection is always a moment behind. When you raise your hand, the reflection raises its hand a half-second later. When you turn away, the reflection does not turn at all — it stands and watches you leave, and only when you return does it resume the pretense of mirroring. I have never seen my own reflection in this glass. I have looked, many times. The mirror shows me the room behind me, empty, as it was before I died. I do not know if this is a kindness. I do not know what it shows the living. I have never asked. I am afraid of the answer, and I have been dead for two hundred years. Fear, at least, I have not lost.`,

  'The Rocking Chair':
`Eleanor Ashgrove's mother sat in that rocking chair every evening for forty years, nursing her children, then her grandchildren, then no one at all. When she died — peacefully, they said, though no one was present to confirm it — the chair kept rocking. It rocked for three days after the funeral, slow and steady, as though someone were still sitting in it. The parish priest blessed the chair. It stopped for a week. Then it began again, and this time it rocked only at night, and only when the room was empty.

If you enter the room while it is moving and stand very still, you can hear what sounds like humming — a lullaby, perhaps, or something older. The chair faces the corner. No one has ever seen it turn. But sometimes, in the early hours, the rocking stops all at once, and the chair is facing the door. By the time anyone arrives, it is facing the corner again. I have watched it turn. It does so very slowly, and it does so only when it believes no one is looking. I am looking. I am always looking. But the chair does not consider me a witness. The chair, I have come to understand, does not consider me alive.`,

  'The Pipe Organ':
`Mortimer Ashgrove had the pipe organ installed in 1883, the year before he built the clock. He played it every night, always the same piece — a dirge in a minor key that the household staff could hear from the servants' quarters on the far side of the house. They said the melody changed over the years, growing slower and lower, as though the organ itself were settling into the earth, as though Mortimer were playing for something beneath the floorboards.

Mortimer died at the organ bench on an October night in 1887. His hands were on the keys, his eyes were open, and the pipes were still resonating when they found him at dawn. No one has played it since, but the organ sounds on its own now — never during the day, never when someone is watching. Only in the dark, only when you are almost asleep, a single low note that you feel in your chest before you hear it. It is the note, I think, that he was trying to reach all those years. He found it. He is still holding it. I have pressed the keys myself, to see what would happen. Nothing. The organ does not respond to the dead. It is waiting for living hands. I would not recommend obliging it.`,

  'The Music Box':
`The music box was a gift to young Thomas Ashgrove on his seventh birthday, October the third, 1885. It played a simple melody — a nursery tune his mother had hummed to him as an infant. Thomas loved it. He wound it every morning and every night, and the melody played, and the melody played, and then Thomas became ill. The doctors could not name the sickness. He grew pale and thin and quiet, and he sat by the window with the music box in his lap, winding it less and less, until one morning he did not wake.

His mother could not bring herself to open the music box again. She placed it on the shelf, unopened, and it sat there for years. Then, one October night, it began to play on its own. It plays the same melody, always the same melody, always at the same hour — three in the morning, the hour Thomas died. If you listen carefully, the melody is slightly slower than it should be. As though the mechanism is tired. As though it has been playing for a very long time, winding itself, waiting for someone to close the lid. I have tried. The lid will not close for me. It closes only for the living, and only for those who do not mind what happens next.`,

  'The Ouija Board':
`The Ouija board belonged to Margaret Ashgrove, the crystal-ball woman, though she used it long before she acquired the sphere. She began with the board, sitting alone at her table after her husband died, asking questions of whatever was willing to answer. At first, the planchette spelled out small things — names of the dead, dates of births, weather predictions that were always correct. Margaret wrote them all down in a ledger that she kept beneath the table.

The answers grew longer. They grew more specific. They began to predict not weather but deaths, and the dates were always right. The last entry in Margaret's ledger is dated October 31, 1893. It reads: WHO IS ASKING? Margaret did not recognize the handwriting. She had not been the one pushing the planchette. The board has been on this table ever since, the planchette resting at its center, and no one has touched it. Sometimes, in the quiet of the room, the planchette moves. Slowly. A letter at a time. I have read what it spells. I will not repeat it here. I will say only this: it is not asking anymore. It is answering.`,

  'The Raven':
`The raven was not alive when it came to the Ashgrove house. It was stuffed — a taxidermy specimen mounted on a wooden perch, purchased by Mortimer from a traveling naturalist in 1882. It sat on the mantelpiece for years, glass-eyed and still, until the household began to notice that it had moved. Not far. An inch, perhaps, or two. Always at night. Always toward the door.

The servants would set it back in the morning, and by evening it would have shifted again. Then the sound began — not a caw, but a clicking, the sound a beak makes when it opens and closes, coming from the mantelpiece after dark. Mortimer moved the raven to the stand in the corner, farther from the door, and the clicking stopped. The raven has not moved since. But its glass eyes follow you around the room. They always have. I have watched visitors try to catch it looking away. They never do. The raven is patient in a way that the living are not. It is waiting for the door to open. It has been waiting for a very long time. I do not know what it will do when the door opens. I do not know what it is. I only know that it is not what it was stuffed from, and that it remembers being something else.`
};

/* ================================================================== */
/*  /api/ghost — returns a full story for the given object             */
/* ================================================================== */
app.post('/api/ghost', async (req, res) => {
  const { object, description } = req.body || {};

  if (!object) {
    return res.status(400).json({ error: 'Missing object name' });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  const baseUrl = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

  if (apiKey) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);

      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: GHOST_SYSTEM_PROMPT },
            { role: 'user', content: `The visitor has selected: ${object}. Here is what is actually in the room: ${description || 'an old object in a haunted room.'} Tell the story of this object.` }
          ],
          max_tokens: 600,
          temperature: 0.9
        }),
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (!response.ok) {
        throw new Error(`LLM API returned ${response.status}`);
      }

      const data = await response.json();
      const story = data.choices?.[0]?.message?.content?.trim();

      if (story) {
        return res.json({ story, source: 'llm' });
      }
      throw new Error('Empty response from LLM');
    } catch (err) {
      console.error('LLM call failed, using fallback:', err.message);
    }
  }

  const fallback = FALLBACK_STORIES[object] ||
    'I know this object, though I have forgotten its name. It has been here longer than I have, and I have been here a very long time. Look closely. It remembers you.';
  res.json({ story: fallback, source: 'fallback' });
});

/* ================================================================== */
/*  /api/tts — horror voice                                          */
/*  1. Try Python HuggingFace TTS server (localhost:5001)            */
/*  2. Try OpenAI TTS if API key set                                  */
/*  3. Return 204 → client falls back to Web Speech API              */
/* ================================================================== */
app.post('/api/tts', async (req, res) => {
  const { text } = req.body || {};
  if (!text) return res.status(400).json({ error: 'Missing text' });

  // 1. Try local Python TTS server (HuggingFace model, no API key needed)
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    const pyResponse = await fetch('http://localhost:5001/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (pyResponse.ok) {
      const buffer = Buffer.from(await pyResponse.arrayBuffer());
      const contentType = pyResponse.headers.get('content-type') || 'audio/wav';
      res.set('Content-Type', contentType);
      return res.send(buffer);
    }
  } catch (e) {
    // Python server not running — fall through
  }

  // 2. Try OpenAI TTS if API key is configured
  const apiKey = process.env.OPENAI_API_KEY;
  const baseUrl = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';

  if (apiKey) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);

      const response = await fetch(`${baseUrl}/audio/speech`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'tts-1',
          voice: 'onyx',
          input: text,
          speed: 0.85
        }),
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (response.ok) {
        const buffer = Buffer.from(await response.arrayBuffer());
        res.set('Content-Type', 'audio/mpeg');
        return res.send(buffer);
      }
    } catch (err) {
      console.error('OpenAI TTS failed:', err.message);
    }
  }

  // 3. No TTS available — client uses Web Speech API
  return res.status(204).end();
});

/* ================================================================== */
/*  Health check                                                        */
/* ================================================================== */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    llm: !!process.env.OPENAI_API_KEY
  });
});

/* ================================================================== */
/*  Start                                                               */
/* ================================================================== */
app.listen(PORT, () => {
  const hasKey = !!process.env.OPENAI_API_KEY;
  console.log(`\n  👻  The Haunted Room is open at  http://localhost:${PORT}`);
  console.log(`      Stories: ${hasKey ? 'LLM-generated (Stephen King style)' : 'pre-written fallback (set OPENAI_API_KEY in .env for AI stories)'}`);
  console.log(`      Voice:  Python TTS server (if running) → OpenAI TTS (if key) → Web Speech API`);
  console.log(`      For best horror voice: pip install -r requirements.txt && python tts_server.py\n`);
});
