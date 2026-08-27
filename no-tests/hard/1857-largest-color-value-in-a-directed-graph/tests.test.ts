import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1857,
  slug: "largest-color-value-in-a-directed-graph",
  title: "Largest Color Value in a Directed Graph",
  difficulty: "hard",
  url: "https://leetcode.com/problems/largest-color-value-in-a-directed-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
