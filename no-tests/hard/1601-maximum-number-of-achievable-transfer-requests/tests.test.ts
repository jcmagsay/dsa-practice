import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1601,
  slug: "maximum-number-of-achievable-transfer-requests",
  title: "Maximum Number of Achievable Transfer Requests",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
