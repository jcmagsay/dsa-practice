import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 779,
  slug: "k-th-symbol-in-grammar",
  title: "K-th Symbol in Grammar",
  difficulty: "medium",
  url: "https://leetcode.com/problems/k-th-symbol-in-grammar/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
