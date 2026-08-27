import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1548,
  slug: "the-most-similar-path-in-a-graph",
  title: "The Most Similar Path in a Graph",
  difficulty: "hard",
  url: "https://leetcode.com/problems/the-most-similar-path-in-a-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
