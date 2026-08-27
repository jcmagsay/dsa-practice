import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3032,
  slug: "count-numbers-with-unique-digits-ii",
  title: "Count Numbers With Unique Digits II",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-numbers-with-unique-digits-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
