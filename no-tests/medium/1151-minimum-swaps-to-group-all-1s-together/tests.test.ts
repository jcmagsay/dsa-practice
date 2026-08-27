import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1151,
  slug: "minimum-swaps-to-group-all-1s-together",
  title: "Minimum Swaps to Group All 1's Together",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
