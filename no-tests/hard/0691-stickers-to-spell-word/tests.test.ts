import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 691,
  slug: "stickers-to-spell-word",
  title: "Stickers to Spell Word",
  difficulty: "hard",
  url: "https://leetcode.com/problems/stickers-to-spell-word/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
