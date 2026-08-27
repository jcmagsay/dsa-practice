import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1540,
  slug: "can-convert-string-in-k-moves",
  title: "Can Convert String in K Moves",
  difficulty: "medium",
  url: "https://leetcode.com/problems/can-convert-string-in-k-moves/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
