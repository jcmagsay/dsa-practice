import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3173,
  slug: "bitwise-or-of-adjacent-elements",
  title: "Bitwise OR of Adjacent Elements",
  difficulty: "easy",
  url: "https://leetcode.com/problems/bitwise-or-of-adjacent-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
