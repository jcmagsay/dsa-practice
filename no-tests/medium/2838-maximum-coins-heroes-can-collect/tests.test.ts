import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2838,
  slug: "maximum-coins-heroes-can-collect",
  title: "Maximum Coins Heroes Can Collect",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-coins-heroes-can-collect/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
