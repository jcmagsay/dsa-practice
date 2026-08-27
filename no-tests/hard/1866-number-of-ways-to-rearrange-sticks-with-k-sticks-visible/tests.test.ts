import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1866,
  slug: "number-of-ways-to-rearrange-sticks-with-k-sticks-visible",
  title: "Number of Ways to Rearrange Sticks With K Sticks Visible",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
