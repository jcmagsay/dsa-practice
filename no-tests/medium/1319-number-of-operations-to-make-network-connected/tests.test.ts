import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1319,
  slug: "number-of-operations-to-make-network-connected",
  title: "Number of Operations to Make Network Connected",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-operations-to-make-network-connected/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
