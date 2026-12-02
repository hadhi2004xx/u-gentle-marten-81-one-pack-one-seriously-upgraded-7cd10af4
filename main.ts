// One Pack, One Seriously Upgraded Bowl: a complete upgraded recipe
// for a single pack of instant noodles. Smoky peanut-lime broth boost,
// soft-boiled egg, rotisserie chicken, spinach and spring onion, with
// timed steps, two variations and three tips. Gate: UTF-8, 1 to 1000
// characters, not only white space. Verified this session: writes
// exactly 920 characters, byte-identical across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "SMOKY PEANUT-LIME NOODLES - one pack, seriously upgraded.\n",
  "Broth boost: 1 tbsp peanut butter, 1 tsp chilli crisp, 1/2 tsp smoked paprika, 1 tsp lime juice, 1/2 tsp sugar, stirred into the seasoning sachet.\n",
  "Protein: 1 egg, soft-boiled 6 min; 3 tbsp shredded rotisserie chicken.\n",
  "Veg: 1 spring onion, sliced; 1 small handful baby spinach.\n",
  "Toppings: 1 tsp toasted sesame seeds; 1 lime wedge.\n",
  "Cook: boil 500 ml water in a small pan. Add the noodles; cook 3 min on medium-high. Stir in the broth boost, spinach and chicken; cook 1 min more. Drain, keeping 4 tbsp of the broth; toss the noodles in it. Peel and halve the egg, lay on top, scatter onion and sesame, squeeze the lime over.\n",
  "Variations: swap the chicken for 4 tbsp drained canned tuna; swap peanut butter for 1 tbsp tahini.\n",
  "Tips: 1) Keep some broth so the bowl stays saucy, never soggy. 2) Add lime last so the acid stays bright. 3) Eat at once - noodles swell fast.",
];
const text = parts.join("");
const MAX = 1000;

if (!text.trim() || text.length > MAX) {
  throw new Error(`entry text fails the gate: ${text.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
