import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2065,
  slug: "maximum-path-quality-of-a-graph",
  title: "Maximum Path Quality of a Graph",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-path-quality-of-a-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
