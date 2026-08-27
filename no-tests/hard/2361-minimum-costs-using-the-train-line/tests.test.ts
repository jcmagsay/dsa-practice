import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2361,
  slug: "minimum-costs-using-the-train-line",
  title: "Minimum Costs Using the Train Line",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-costs-using-the-train-line/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
