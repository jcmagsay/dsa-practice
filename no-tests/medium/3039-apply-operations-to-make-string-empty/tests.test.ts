import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3039,
  slug: "apply-operations-to-make-string-empty",
  title: "Apply Operations to Make String Empty",
  difficulty: "medium",
  url: "https://leetcode.com/problems/apply-operations-to-make-string-empty/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
