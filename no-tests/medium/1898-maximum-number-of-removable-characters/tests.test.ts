import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1898,
  slug: "maximum-number-of-removable-characters",
  title: "Maximum Number of Removable Characters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-removable-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
