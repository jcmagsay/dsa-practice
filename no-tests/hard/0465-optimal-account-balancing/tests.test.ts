import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 465,
  slug: "optimal-account-balancing",
  title: "Optimal Account Balancing",
  difficulty: "hard",
  url: "https://leetcode.com/problems/optimal-account-balancing/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
