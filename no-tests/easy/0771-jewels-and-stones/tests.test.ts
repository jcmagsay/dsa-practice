import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 771,
  slug: "jewels-and-stones",
  title: "Jewels and Stones",
  difficulty: "easy",
  url: "https://leetcode.com/problems/jewels-and-stones/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
