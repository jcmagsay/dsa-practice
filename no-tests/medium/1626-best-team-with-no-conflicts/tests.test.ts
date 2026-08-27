import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1626,
  slug: "best-team-with-no-conflicts",
  title: "Best Team With No Conflicts",
  difficulty: "medium",
  url: "https://leetcode.com/problems/best-team-with-no-conflicts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
