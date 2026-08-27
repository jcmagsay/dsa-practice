import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2355,
  slug: "maximum-number-of-books-you-can-take",
  title: "Maximum Number of Books You Can Take",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-books-you-can-take/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
