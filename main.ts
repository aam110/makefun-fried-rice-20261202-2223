import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Tamarind Caramel Fried Rice

Sauce: 2 tbsp soy sauce, 1 tbsp tamarind paste, 1 tbsp honey, 1 tsp fish sauce, 1 tsp sesame oil. Protein: 150 g chicken thigh. Vegetables: 1 carrot (80 g) and 80 g peas, diced, plus 3 sliced spring onions. Egg: 2 eggs. Aromatics: 3 garlic cloves and 1 tbsp ginger, chopped.

Heat 1 tbsp oil in a wok on high 1 minute until smoking. Fry the chicken 3 minutes, push aside, scramble the eggs 30 seconds, set both aside. Add another tbsp of oil, fry garlic and ginger 20 seconds, then the carrot 1 minute. Add 400 g day-old rice, press flat, 90 seconds to crisp the bottom. Pour the sauce around the edges, toss hard 1 minute, return chicken, eggs and peas, cook 1 minute more.

Variations: 150 g prawns for chicken (fry 2 minutes), or 150 g smoked tofu plus 100 g mushrooms.
Tips: 1) Chill rice overnight so grains stay separate. 2) Smoking-hot wok, rice in one thin layer, for smoky wok hei. 3) Sauce in last, 30 seconds only, so rice fries, never steams soggy.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
