import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2704,
  slug: "to-be-or-not-to-be",
  title: "To Be Or Not To Be",
  difficulty: "easy",
  url: "https://leetcode.com/problems/to-be-or-not-to-be/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
