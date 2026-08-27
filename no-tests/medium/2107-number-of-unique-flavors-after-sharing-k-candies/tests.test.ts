import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2107,
  slug: "number-of-unique-flavors-after-sharing-k-candies",
  title: "Number of Unique Flavors After Sharing K Candies",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-unique-flavors-after-sharing-k-candies/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
