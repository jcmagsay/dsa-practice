import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2240,
  slug: "number-of-ways-to-buy-pens-and-pencils",
  title: "Number of Ways to Buy Pens and Pencils",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-ways-to-buy-pens-and-pencils/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
