import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3027,
  slug: "find-the-number-of-ways-to-place-people-ii",
  title: "Find the Number of Ways to Place People II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-number-of-ways-to-place-people-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
