import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2226,
  slug: "maximum-candies-allocated-to-k-children",
  title: "Maximum Candies Allocated to K Children",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-candies-allocated-to-k-children/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
