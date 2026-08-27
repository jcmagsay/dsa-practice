import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2757,
  slug: "generate-circular-array-values",
  title: "Generate Circular Array Values",
  difficulty: "medium",
  url: "https://leetcode.com/problems/generate-circular-array-values/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
