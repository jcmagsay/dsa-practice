import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1397,
  slug: "find-all-good-strings",
  title: "Find All Good Strings",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-all-good-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
