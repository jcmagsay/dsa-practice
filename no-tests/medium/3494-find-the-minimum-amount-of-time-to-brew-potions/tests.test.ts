import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3494,
  slug: "find-the-minimum-amount-of-time-to-brew-potions",
  title: "Find the Minimum Amount of Time to Brew Potions",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
