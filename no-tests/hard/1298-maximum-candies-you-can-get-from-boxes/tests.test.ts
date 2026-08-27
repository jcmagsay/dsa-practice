import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1298,
  slug: "maximum-candies-you-can-get-from-boxes",
  title: "Maximum Candies You Can Get from Boxes",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
