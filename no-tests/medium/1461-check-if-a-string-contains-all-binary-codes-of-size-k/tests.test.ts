import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1461,
  slug: "check-if-a-string-contains-all-binary-codes-of-size-k",
  title: "Check If a String Contains All Binary Codes of Size K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-a-string-contains-all-binary-codes-of-size-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
