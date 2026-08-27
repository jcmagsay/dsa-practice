import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2353,
  slug: "design-a-food-rating-system",
  title: "Design a Food Rating System",
  difficulty: "medium",
  url: "https://leetcode.com/problems/design-a-food-rating-system/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
