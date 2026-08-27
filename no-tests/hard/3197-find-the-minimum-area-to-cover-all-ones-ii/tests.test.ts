import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3197,
  slug: "find-the-minimum-area-to-cover-all-ones-ii",
  title: "Find the Minimum Area to Cover All Ones II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-minimum-area-to-cover-all-ones-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
