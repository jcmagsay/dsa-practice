import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1121,
  slug: "divide-array-into-increasing-sequences",
  title: "Divide Array Into Increasing Sequences",
  difficulty: "hard",
  url: "https://leetcode.com/problems/divide-array-into-increasing-sequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
