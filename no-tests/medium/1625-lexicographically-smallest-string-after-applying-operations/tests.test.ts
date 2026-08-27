import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1625,
  slug: "lexicographically-smallest-string-after-applying-operations",
  title: "Lexicographically Smallest String After Applying Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
