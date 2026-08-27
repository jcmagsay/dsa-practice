import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 813,
  slug: "largest-sum-of-averages",
  title: "Largest Sum of Averages",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-sum-of-averages/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
