import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1125,
  slug: "smallest-sufficient-team",
  title: "Smallest Sufficient Team",
  difficulty: "hard",
  url: "https://leetcode.com/problems/smallest-sufficient-team/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
