import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3223,
  slug: "minimum-length-of-string-after-operations",
  title: "Minimum Length of String After Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-length-of-string-after-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
