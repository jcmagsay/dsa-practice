import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2548,
  slug: "maximum-price-to-fill-a-bag",
  title: "Maximum Price to Fill a Bag",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-price-to-fill-a-bag/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
