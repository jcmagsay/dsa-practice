import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2779,
  slug: "maximum-beauty-of-an-array-after-applying-operation",
  title: "Maximum Beauty of an Array After Applying Operation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
