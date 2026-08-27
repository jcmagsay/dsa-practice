import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 830,
  slug: "positions-of-large-groups",
  title: "Positions of Large Groups",
  difficulty: "easy",
  url: "https://leetcode.com/problems/positions-of-large-groups/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
