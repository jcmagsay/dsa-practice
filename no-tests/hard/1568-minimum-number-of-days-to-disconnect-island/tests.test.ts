import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1568,
  slug: "minimum-number-of-days-to-disconnect-island",
  title: "Minimum Number of Days to Disconnect Island",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
