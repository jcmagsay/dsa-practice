import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2106,
  slug: "maximum-fruits-harvested-after-at-most-k-steps",
  title: "Maximum Fruits Harvested After at Most K Steps",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-fruits-harvested-after-at-most-k-steps/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
