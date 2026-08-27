import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2392,
  slug: "build-a-matrix-with-conditions",
  title: "Build a Matrix With Conditions",
  difficulty: "hard",
  url: "https://leetcode.com/problems/build-a-matrix-with-conditions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
