import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1824,
  slug: "minimum-sideway-jumps",
  title: "Minimum Sideway Jumps",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-sideway-jumps/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
