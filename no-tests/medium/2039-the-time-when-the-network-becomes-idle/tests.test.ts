import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2039,
  slug: "the-time-when-the-network-becomes-idle",
  title: "The Time When the Network Becomes Idle",
  difficulty: "medium",
  url: "https://leetcode.com/problems/the-time-when-the-network-becomes-idle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
