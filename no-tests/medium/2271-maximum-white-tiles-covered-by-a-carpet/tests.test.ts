import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2271,
  slug: "maximum-white-tiles-covered-by-a-carpet",
  title: "Maximum White Tiles Covered by a Carpet",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
