import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 357,
  slug: "count-numbers-with-unique-digits",
  title: "Count Numbers with Unique Digits",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-numbers-with-unique-digits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
