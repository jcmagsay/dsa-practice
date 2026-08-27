import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 954,
  slug: "array-of-doubled-pairs",
  title: "Array of Doubled Pairs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/array-of-doubled-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
