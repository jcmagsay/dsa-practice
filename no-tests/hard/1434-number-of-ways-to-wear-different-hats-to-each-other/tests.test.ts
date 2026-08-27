import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1434,
  slug: "number-of-ways-to-wear-different-hats-to-each-other",
  title: "Number of Ways to Wear Different Hats to Each Other",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
