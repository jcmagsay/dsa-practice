import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1688,
  slug: "count-of-matches-in-tournament",
  title: "Count of Matches in Tournament",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-of-matches-in-tournament/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
