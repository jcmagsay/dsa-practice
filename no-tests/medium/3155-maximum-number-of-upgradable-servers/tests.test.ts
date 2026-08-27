import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3155,
  slug: "maximum-number-of-upgradable-servers",
  title: "Maximum Number of Upgradable Servers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-upgradable-servers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
