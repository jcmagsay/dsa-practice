import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2914,
  slug: "minimum-number-of-changes-to-make-binary-string-beautiful",
  title: "Minimum Number of Changes to Make Binary String Beautiful",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
