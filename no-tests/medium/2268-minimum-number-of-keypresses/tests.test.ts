import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2268,
  slug: "minimum-number-of-keypresses",
  title: "Minimum Number of Keypresses",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-keypresses/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
