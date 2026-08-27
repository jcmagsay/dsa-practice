import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1974,
  slug: "minimum-time-to-type-word-using-special-typewriter",
  title: "Minimum Time to Type Word Using Special Typewriter",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
