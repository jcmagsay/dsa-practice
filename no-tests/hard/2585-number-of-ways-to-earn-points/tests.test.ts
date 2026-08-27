import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2585,
  slug: "number-of-ways-to-earn-points",
  title: "Number of Ways to Earn Points",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-to-earn-points/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
