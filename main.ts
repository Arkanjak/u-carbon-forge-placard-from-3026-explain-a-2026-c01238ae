// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists
// Writes the museum wall card text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const placard =
  "Bag of Bags, 2026: a large plastic shopping bag stuffed with every other plastic shopping bag the household had ever brought home, kept under the kitchen sink against a future need that no excavated household shows ever arising.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", placard, "utf8");
console.log(placard);
