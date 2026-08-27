import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 948,
  slug: "bag-of-tokens",
  title: "Bag of Tokens",
  difficulty: "medium",
  url: "https://leetcode.com/problems/bag-of-tokens/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
