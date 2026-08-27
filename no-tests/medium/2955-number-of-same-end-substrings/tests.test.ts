import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2955,
  slug: "number-of-same-end-substrings",
  title: "Number of Same-End Substrings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-same-end-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
