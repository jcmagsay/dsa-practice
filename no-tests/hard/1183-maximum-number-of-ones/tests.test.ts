import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1183,
  slug: "maximum-number-of-ones",
  title: "Maximum Number of Ones",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-ones/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
