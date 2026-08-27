import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 315,
  slug: "count-of-smaller-numbers-after-self",
  title: "Count of Smaller Numbers After Self",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-of-smaller-numbers-after-self/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
