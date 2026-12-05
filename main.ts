import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `The cursor blinked at 2 a.m., a small white heartbeat
on a screen gone dark around the edges.
I typed your name, and then the words I meant —
I'm sorry. I miss you. Please come back —
and watched them glow, too bright, too honest to send.

My thumb hovered over the blue arrow
the way a hand hovers over a door it will not knock on.
I read it once, twice, a third time,
until the sentence sounded like a stranger's voice.
The drafts folder kept it anyway, patient as a locked drawer.

Then I pressed delete, letter by letter,
and let the words fall back into the dark
where everything I never said keeps living —
unread, unsent, still yours, still mine,
a message that will never arrive
and never quite lets go.
`;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");
