import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 84,
  slug: "largest-rectangle-in-histogram",
  title: "Largest Rectangle in Histogram",
  difficulty: "hard",
  url: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
