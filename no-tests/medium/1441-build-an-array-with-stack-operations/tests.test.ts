import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1441,
  slug: "build-an-array-with-stack-operations",
  title: "Build an Array With Stack Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/build-an-array-with-stack-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
