import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3014,
  slug: "minimum-number-of-pushes-to-type-word-i",
  title: "Minimum Number of Pushes to Type Word I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
