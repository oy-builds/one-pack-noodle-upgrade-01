import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One pack of plain instant noodles, seriously upgraded: the seasoning is
// bloomed in oil with garlic and ginger, peanut butter and rice vinegar
// build the broth, and a 6 min 30 sec egg keeps its jammy yolk.
const ENTRY = `PEANUT-CHILI NOODLES, ONE PACK UPGRADED
Base: 1 pack plain instant noodles + seasoning, 500ml water.
Broth boost: 1 tbsp oil, 2 garlic cloves minced, 1 tsp ginger, 1 tbsp peanut butter, 1 tsp rice vinegar, 1 tsp sugar.
Protein: 80g frozen edamame. Veg: 60g spinach, 50g corn, 2 spring onions. Egg: 1. Toppings: 1 tbsp chili crisp, 1 tsp sesame.
1. Boil egg 6 min 30 sec, ice bath 1 min, peel: jammy yolk.
2. Medium: fry garlic, ginger, seasoning in oil 45 sec, fragrant not brown.
3. Add water, peanut butter, vinegar, sugar; whisk to a simmer.
4. Add noodles, corn, edamame; medium-high, 3 min, stir once.
5. Off heat, stir spinach 30 sec to wilt. Top with halved egg, chili crisp, sesame, onion greens.
Variations: A) Swap peanut butter for 1 tbsp miso, corn for 50g mushrooms. B) Add 50ml coconut milk + lime, laksa-style.
Tips: 1) Frying seasoning blooms it; raw tastes flat. 2) Stop at 3 min: noodles cook on in broth, stay springy. 3) Vinegar off the boil: acid bright, broth rich not harsh.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outputDir, "entry.txt")}`);
