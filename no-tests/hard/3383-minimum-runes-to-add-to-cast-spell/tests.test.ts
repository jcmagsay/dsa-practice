import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3383,
  slug: "minimum-runes-to-add-to-cast-spell",
  title: "Minimum Runes to Add to Cast Spell",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
