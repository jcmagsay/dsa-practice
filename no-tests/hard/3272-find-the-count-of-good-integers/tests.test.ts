import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3272,
  slug: "find-the-count-of-good-integers",
  title: "Find the Count of Good Integers",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-count-of-good-integers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
