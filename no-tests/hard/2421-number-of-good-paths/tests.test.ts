import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2421,
  slug: "number-of-good-paths",
  title: "Number of Good Paths",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-good-paths/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
