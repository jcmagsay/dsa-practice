import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3016,
  slug: "minimum-number-of-pushes-to-type-word-ii",
  title: "Minimum Number of Pushes to Type Word II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
