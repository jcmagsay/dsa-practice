import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 368,
  slug: "largest-divisible-subset",
  title: "Largest Divisible Subset",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-divisible-subset/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
