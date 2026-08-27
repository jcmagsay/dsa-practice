import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3078,
  slug: "match-alphanumerical-pattern-in-matrix-i",
  title: "Match Alphanumerical Pattern in Matrix I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/match-alphanumerical-pattern-in-matrix-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
