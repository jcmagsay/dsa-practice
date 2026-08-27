import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2146,
  slug: "k-highest-ranked-items-within-a-price-range",
  title: "K Highest Ranked Items Within a Price Range",
  difficulty: "medium",
  url: "https://leetcode.com/problems/k-highest-ranked-items-within-a-price-range/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
