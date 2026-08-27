import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2466,
  slug: "count-ways-to-build-good-strings",
  title: "Count Ways To Build Good Strings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-ways-to-build-good-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
