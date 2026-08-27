import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1411,
  slug: "number-of-ways-to-paint-n-3-grid",
  title: "Number of Ways to Paint N × 3 Grid",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-to-paint-n-3-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
