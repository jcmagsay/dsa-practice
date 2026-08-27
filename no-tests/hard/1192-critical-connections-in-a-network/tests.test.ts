import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1192,
  slug: "critical-connections-in-a-network",
  title: "Critical Connections in a Network",
  difficulty: "hard",
  url: "https://leetcode.com/problems/critical-connections-in-a-network/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
