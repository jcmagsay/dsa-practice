import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2147,
  slug: "number-of-ways-to-divide-a-long-corridor",
  title: "Number of Ways to Divide a Long Corridor",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-to-divide-a-long-corridor/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
