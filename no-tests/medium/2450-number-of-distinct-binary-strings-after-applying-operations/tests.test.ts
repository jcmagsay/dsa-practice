import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2450,
  slug: "number-of-distinct-binary-strings-after-applying-operations",
  title: "Number of Distinct Binary Strings After Applying Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
