import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 341,
  slug: "flatten-nested-list-iterator",
  title: "Flatten Nested List Iterator",
  difficulty: "medium",
  url: "https://leetcode.com/problems/flatten-nested-list-iterator/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
