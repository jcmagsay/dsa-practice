import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1366,
  slug: "rank-teams-by-votes",
  title: "Rank Teams by Votes",
  difficulty: "medium",
  url: "https://leetcode.com/problems/rank-teams-by-votes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
