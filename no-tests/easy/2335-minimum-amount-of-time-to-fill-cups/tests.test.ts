import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2335,
  slug: "minimum-amount-of-time-to-fill-cups",
  title: "Minimum Amount of Time to Fill Cups",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
