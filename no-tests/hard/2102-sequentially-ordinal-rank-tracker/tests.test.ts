import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2102,
  slug: "sequentially-ordinal-rank-tracker",
  title: "Sequentially Ordinal Rank Tracker",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sequentially-ordinal-rank-tracker/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
