import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 251,
  slug: "flatten-2d-vector",
  title: "Flatten 2D Vector",
  difficulty: "medium",
  url: "https://leetcode.com/problems/flatten-2d-vector/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
