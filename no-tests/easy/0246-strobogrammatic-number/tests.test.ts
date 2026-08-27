import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 246,
  slug: "strobogrammatic-number",
  title: "Strobogrammatic Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/strobogrammatic-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
