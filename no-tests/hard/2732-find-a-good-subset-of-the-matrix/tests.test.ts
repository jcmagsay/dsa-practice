import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2732,
  slug: "find-a-good-subset-of-the-matrix",
  title: "Find a Good Subset of the Matrix",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-a-good-subset-of-the-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
