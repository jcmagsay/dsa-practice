import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3189,
  slug: "minimum-moves-to-get-a-peaceful-board",
  title: "Minimum Moves to Get a Peaceful Board",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-moves-to-get-a-peaceful-board/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
