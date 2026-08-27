import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2567,
  slug: "minimum-score-by-changing-two-elements",
  title: "Minimum Score by Changing Two Elements",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-score-by-changing-two-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
