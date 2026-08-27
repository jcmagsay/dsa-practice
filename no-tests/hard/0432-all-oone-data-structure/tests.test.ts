import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 432,
  slug: "all-oone-data-structure",
  title: "All O`one Data Structure",
  difficulty: "hard",
  url: "https://leetcode.com/problems/all-oone-data-structure/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
