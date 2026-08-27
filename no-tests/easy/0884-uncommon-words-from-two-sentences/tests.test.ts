import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 884,
  slug: "uncommon-words-from-two-sentences",
  title: "Uncommon Words from Two Sentences",
  difficulty: "easy",
  url: "https://leetcode.com/problems/uncommon-words-from-two-sentences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
